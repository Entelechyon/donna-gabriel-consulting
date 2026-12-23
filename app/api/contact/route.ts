import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { contact } from '@/content/site'
import { enquiryEmail, parseEnquiry } from '@/lib/enquiry'

export const runtime = 'nodejs'

// Sends the enquiry to Donna. Set RESEND_API_KEY and ENQUIRY_FROM (an address
// on a domain verified in Resend), or the EMAIL_* SMTP settings. With neither
// set, the form tells the visitor to email or call instead.
export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'That message could not be read.' }, { status: 400 })
  }

  const parsed = parseEnquiry(body)
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

  const { enquiry } = parsed
  const { subject, plain, html } = enquiryEmail(enquiry)
  const to = process.env.ENQUIRY_TO || process.env.EMAIL_TO || contact.email

  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM,
          to: [to],
          reply_to: enquiry.email,
          subject,
          text: plain,
          html,
        }),
      })
      if (!response.ok) throw new Error(`Resend answered ${response.status}`)
      return NextResponse.json({ ok: true })
    }

    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: parseInt(process.env.EMAIL_PORT || '587', 10),
        secure: process.env.EMAIL_SECURE === 'true',
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      })
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
        to,
        replyTo: enquiry.email,
        subject,
        text: plain,
        html,
      })
      return NextResponse.json({ ok: true })
    }
  } catch (error) {
    console.error('Enquiry email failed:', error instanceof Error ? error.message : error)
    return NextResponse.json({ error: 'The message could not be sent.' }, { status: 502 })
  }

  return NextResponse.json({ error: 'Email sending is not set up yet.' }, { status: 503 })
}
