import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

type MailPayload = {
  type: 'contact' | 'product' | 'newsletter'
  data: Record<string, unknown>
}

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

export async function POST(request: NextRequest) {
  try {
    const { type, data } = (await request.json()) as MailPayload

    if (!type || !data) {
      return NextResponse.json({ error: 'Invalid mail payload.' }, { status: 400 })
    }

    const requiredFields: Record<MailPayload['type'], string[]> = {
      contact: ['name', 'mobile', 'businessType', 'businessLocation', 'productsInterested'],
      product: ['name', 'phone', 'email', 'productName'],
      newsletter: ['email'],
    }

    if (!requiredFields[type]) {
      return NextResponse.json({ error: 'Unsupported mail type.' }, { status: 400 })
    }

    for (const field of requiredFields[type]) {
      if (!String(data[field] ?? '').trim()) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    const subjectMap: Record<MailPayload['type'], string> = {
      contact: `New contact enquiry from ${data.name}`,
      product: `Product enquiry: ${data.productName}`,
      newsletter: 'New newsletter subscription',
    }

    const rows = Object.entries(data)
      .filter(([, value]) => String(value ?? '').trim())
      .map(
        ([key, value]) =>
          `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:bold;color:#3c2219">${escapeHtml(key)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`,
      )
      .join('')

    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT || 465),
      secure: process.env.MAIL_SECURE !== 'false',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.MAIL_USER,
      to: process.env.MAIL_TO || process.env.MAIL_USER,
      bcc: process.env.MAIL_BCC,
      replyTo: data.email ? String(data.email) : data.mobile ? String(data.mobile) : undefined,
      subject: subjectMap[type],
      text: Object.entries(data)
        .map(([key, value]) => `${key}: ${String(value ?? '')}`)
        .join('\n'),
      html: `<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="color:#3c2219">${escapeHtml(subjectMap[type])}</h2><table style="width:100%;border-collapse:collapse">${rows}</table></div>`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Mail send failed:', error)
    return NextResponse.json({ error: 'Unable to send email.' }, { status: 500 })
  }
}
