import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const mailTypes = ['contact', 'product', 'newsletter'] as const

type MailType = (typeof mailTypes)[number]

type MailPayload = {
  type: MailType
  data: Record<string, unknown>
}

const isMailType = (value: unknown): value is MailType => mailTypes.some((type) => type === value)

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)

const isMailPayload = (value: unknown): value is MailPayload =>
  isRecord(value) && isMailType(value.type) && isRecord(value.data)

const isEmail = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

export async function POST(request: NextRequest) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  if (!isMailPayload(payload)) {
    return NextResponse.json({ error: 'Invalid mail payload.' }, { status: 400 })
  }

  const { type, data } = payload
  if (Object.values(data).some((value) => typeof value !== 'string')) {
    return NextResponse.json({ error: 'Mail fields must be text.' }, { status: 400 })
  }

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

  const email = data.email
  if (email !== undefined && email !== '' && !isEmail(email)) {
    return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 })
  }

  const subjectMap: Record<MailType, string> = {
    contact: 'New contact enquiry',
    product: 'New product enquiry',
    newsletter: 'New newsletter subscription',
  }

  const rows = Object.entries(data)
    .filter(([, value]) => String(value ?? '').trim())
    .map(
      ([key, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:bold;color:#3c2219">${escapeHtml(key)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const provider = process.env.MAIL_PROVIDER?.trim().toLowerCase() || 'smtp'
  const host = process.env.MAIL_HOST?.trim()
  const user = process.env.MAIL_USER?.trim()
  const pass = process.env.MAIL_PASS
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  const portValue = process.env.MAIL_PORT?.trim() || '465'
  const port = Number(portValue)
  const secureValue = process.env.MAIL_SECURE?.trim().toLowerCase()
  const from = process.env.MAIL_FROM?.trim() || (provider === 'smtp' ? user : undefined)
  const to = process.env.MAIL_TO?.trim() || user
  const missingSettings =
    provider === 'resend'
      ? [
          ['RESEND_API_KEY', resendApiKey],
          ['MAIL_FROM', from],
          ['MAIL_TO or MAIL_USER', to],
        ]
          .filter(([, value]) => !value)
          .map(([name]) => name)
      : provider === 'smtp'
        ? [
            ['MAIL_HOST', host],
            ['MAIL_USER', user],
            ['MAIL_PASS', pass?.trim()],
            ['MAIL_FROM or MAIL_USER', from],
            ['MAIL_TO or MAIL_USER', to],
          ]
            .filter(([, value]) => !value)
            .map(([name]) => name)
        : []
  const invalidPort = !Number.isInteger(port) || port < 1 || port > 65535
  const invalidSecureSetting = provider === 'smtp' && Boolean(secureValue && !['true', 'false'].includes(secureValue))
  const configurationIssues = [
    ...(provider !== 'smtp' && provider !== 'resend' ? ['MAIL_PROVIDER must be smtp or resend'] : []),
    ...missingSettings.map((name) => `${name} is missing`),
    ...(provider === 'smtp' && invalidPort ? ['MAIL_PORT must be a number between 1 and 65535'] : []),
    ...(invalidSecureSetting ? ['MAIL_SECURE must be either true or false'] : []),
  ]

  if (configurationIssues.length) {
    console.error('Mail service configuration is incomplete or invalid.', configurationIssues)
    return NextResponse.json(
      { error: 'Email service is not configured correctly.', details: configurationIssues },
      { status: 503 },
    )
  }

  try {
    const replyTo = isEmail(email) ? email : undefined
    const bcc = process.env.MAIL_BCC?.trim() || undefined
    const subject = subjectMap[type]
    const text = Object.entries(data)
      .map(([key, value]) => `${key}: ${String(value ?? '')}`)
      .join('\n')
    const html = `<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="color:#3c2219">${escapeHtml(subject)}</h2><table style="width:100%;border-collapse:collapse">${rows}</table></div>`

    if (provider === 'resend') {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to,
          bcc,
          reply_to: replyTo,
          subject,
          text,
          html,
        }),
      })

      if (!response.ok) {
        console.error('Resend email request failed with status:', response.status)
        return NextResponse.json({ error: 'Unable to send email.' }, { status: 502 })
      }
    } else if (provider === 'smtp') {
      const secure = secureValue ? secureValue === 'true' : port === 465
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      })

      await transporter.sendMail({
        from,
        to,
        bcc,
        replyTo,
        subject,
        text,
        html,
      })
    }
  } catch (error) {
    console.error('Mail send failed:', error)
    return NextResponse.json({ error: 'Unable to send email.' }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
