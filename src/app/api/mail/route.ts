import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const mailTypes = ['contact', 'product', 'newsletter'] as const

type MailType = (typeof mailTypes)[number]

type MailPayload = {
  type: MailType
  data: Record<string, string>
}

const isMailType = (value: unknown): value is MailType => mailTypes.some((type) => type === value)

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)

const isStringRecord = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every((field) => typeof field === 'string')

const isMailPayload = (value: unknown): value is MailPayload =>
  isRecord(value) && isMailType(value.type) && isStringRecord(value.data)

const isEmail = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_SUBMISSIONS = 5
const MAX_REQUEST_SIZE = 32 * 1024
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

const fieldLengthLimits: Record<string, number> = {
  name: 120,
  email: 254,
  mobile: 32,
  phone: 32,
  businessType: 120,
  businessLocation: 200,
  productsInterested: 200,
  productName: 200,
  company: 200,
  selectedVariant: 200,
  message: 5000,
  website: 200,
}

const getRateLimitRetryAfter = (key: string, now = Date.now()) => {
  for (const [entryKey, entry] of rateLimitStore) {
    if (entry.resetAt <= now) rateLimitStore.delete(entryKey)
  }

  if (rateLimitStore.size > 10000) {
    const oldestKey = rateLimitStore.keys().next().value
    if (oldestKey) rateLimitStore.delete(oldestKey)
  }

  const entry = rateLimitStore.get(key)
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return 0
  }

  if (entry.count >= RATE_LIMIT_MAX_SUBMISSIONS) {
    return Math.ceil((entry.resetAt - now) / 1000)
  }

  entry.count += 1
  return 0
}

export async function POST(request: NextRequest) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
  }

  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_REQUEST_SIZE) {
    return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 })
  }

  let rawBody: string
  try {
    rawBody = await request.text()
  } catch {
    return NextResponse.json({ error: 'Unable to read the submission.' }, { status: 400 })
  }

  if (rawBody.length > MAX_REQUEST_SIZE) {
    return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 })
  }

  let payload: unknown
  try {
    payload = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  if (!isMailPayload(payload)) {
    return NextResponse.json({ error: 'Invalid mail payload.' }, { status: 400 })
  }

  const { type } = payload
  const data = Object.fromEntries(
    Object.entries(payload.data).map(([key, value]) => [
      key,
      value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(),
    ]),
  )

  if (Object.keys(data).some((key) => !/^[a-zA-Z][a-zA-Z0-9_-]{0,49}$/.test(key))) {
    return NextResponse.json({ error: 'Invalid form field name.' }, { status: 400 })
  }

  for (const [key, value] of Object.entries(data)) {
    if (value.length > (fieldLengthLimits[key] ?? 2000)) {
      return NextResponse.json({ error: `The ${key} field is too long.` }, { status: 400 })
    }
  }

  if (data.website) {
    return NextResponse.json({ success: true })
  }
  delete data.website

  const requiredFields: Record<MailType, string[]> = {
    contact: ['name', 'mobile', 'businessType', 'businessLocation', 'productsInterested'],
    product: ['name', 'phone', 'email', 'productName'],
    newsletter: ['email'],
  }

  for (const field of requiredFields[type]) {
    if (!String(data[field] ?? '').trim()) {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
    }
  }

  const phone = data.mobile || data.phone
  if (phone && (!/^[+()\d\s.-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) {
    return NextResponse.json({ error: 'A valid phone number is required.' }, { status: 400 })
  }

  const email = data.email
  if (email !== undefined && email !== '' && !isEmail(email)) {
    return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 })
  }

  const ipAddress =
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  const retryAfter = getRateLimitRetryAfter(ipAddress)
  if (retryAfter > 0) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } },
    )
  }

  const smtpHost = process.env.SMTP_HOST?.trim()
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || '465')
  const smtpSecureValue = process.env.SMTP_SECURE?.trim().toLowerCase()
  const smtpUser = process.env.SMTP_USER?.trim()
  const smtpPass = process.env.SMTP_PASS
  const mailTo = process.env.MAIL_TO?.trim()
  const configurationIssues = [
    ...[
      ['SMTP_HOST', smtpHost],
      ['SMTP_USER', smtpUser],
      ['SMTP_PASS', smtpPass?.trim()],
      ['MAIL_TO', mailTo],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => `${name} is missing`),
    ...(!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535
      ? ['SMTP_PORT must be a number between 1 and 65535']
      : []),
    ...(smtpSecureValue && !['true', 'false'].includes(smtpSecureValue)
      ? ['SMTP_SECURE must be either true or false']
      : []),
    ...(smtpUser && !isEmail(smtpUser) ? ['SMTP_USER must be a valid email address'] : []),
    ...(mailTo && !isEmail(mailTo) ? ['MAIL_TO must be a valid email address'] : []),
  ]

  if (configurationIssues.length) {
    console.error('SMTP configuration is incomplete or invalid.', configurationIssues)
    return NextResponse.json(
      { error: 'Email service is not configured correctly.', details: configurationIssues },
      { status: 503 },
    )
  }

  const subjectMap: Record<MailType, string> = {
    contact: 'New contact enquiry',
    product: 'New product enquiry',
    newsletter: 'New newsletter subscription',
  }

  const rows = Object.entries(data)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #eee;font-weight:bold;color:#3c2219;vertical-align:top">${escapeHtml(key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' '))}</td><td style="padding:10px 12px;border-bottom:1px solid #eee;color:#46352d;white-space:pre-wrap;word-break:break-word">${escapeHtml(value || '—')}</td></tr>`,
    )
    .join('')

  const secure = smtpSecureValue ? smtpSecureValue === 'true' : smtpPort === 465
  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure,
      requireTLS: !secure,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 7000,
      greetingTimeout: 7000,
      socketTimeout: 9000,
    })

    await transporter.sendMail({
      from: `"Goodfine Website" <${smtpUser}>`,
      to: mailTo,
      bcc: process.env.MAIL_BCC?.trim() || undefined,
      replyTo: isEmail(email) ? email : undefined,
      subject: subjectMap[type],
      text: Object.entries(data)
        .map(([key, value]) => `${key.replace(/([a-z])([A-Z])/g, '$1 $2')}: ${value || '—'}`)
        .join('\n'),
      html: `<div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;color:#3c2219"><h2 style="margin:0 0 8px;color:#3c2219">${escapeHtml(subjectMap[type])}</h2><p style="margin:0 0 20px;color:#6f564b">A new submission was received from the Goodfine website.</p><table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #eee"><tbody>${rows}</tbody></table><p style="margin:18px 0 0;color:#8a756b;font-size:12px">This message was sent from the Goodfine website enquiry form.</p></div>`,
    })
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string'
        ? error.code
        : 'UNKNOWN'
    const responseCode =
      typeof error === 'object' && error !== null && 'responseCode' in error && typeof error.responseCode === 'number'
        ? error.responseCode
        : undefined
    console.error('SMTP email send failed.', { code, responseCode })
    return NextResponse.json({ error: 'Unable to send email.' }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
