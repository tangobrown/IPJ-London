import { NextResponse } from 'next/server'
import { ServerClient } from 'postmark'
import { contactSchema, SUCCESS_MESSAGE } from '@/lib/contact'
import { SITE } from '@/lib/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function POST(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(json)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    // A filled honeypot ("website") is a bot — pretend success, send nothing.
    if (fieldErrors.website) {
      return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE })
    }
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 422 },
    )
  }

  const { name, email, phone, company, enquiry, website } = parsed.data

  // Belt-and-braces honeypot check.
  if (website) {
    return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE })
  }

  const token = process.env.POSTMARK_SERVER_TOKEN
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL ?? SITE.email

  if (!token || !from) {
    // Not configured yet — fail loudly server-side, friendly message client-side.
    console.error(
      'Contact form: missing POSTMARK_SERVER_TOKEN and/or CONTACT_FROM_EMAIL env vars.',
    )
    return NextResponse.json(
      {
        ok: false,
        error:
          'Sorry — the enquiry form isn’t available right now. Please email ' +
          SITE.email +
          ' directly.',
      },
      { status: 503 },
    )
  }

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    company ? `Company: ${company}` : null,
    '',
    'Enquiry:',
    enquiry || '(none provided)',
  ]
    .filter((l) => l !== null)
    .join('\n')

  const htmlBody = `
    <h2 style="font-family:sans-serif">New enquiry from ipjlondon.com</h2>
    <p style="font-family:sans-serif"><strong>Name:</strong> ${escapeHtml(name)}<br/>
    <strong>Email:</strong> ${escapeHtml(email)}<br/>
    <strong>Phone:</strong> ${escapeHtml(phone)}${
      company ? `<br/><strong>Company:</strong> ${escapeHtml(company)}` : ''
    }</p>
    <p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(
      enquiry || '(none provided)',
    )}</p>
  `

  try {
    const client = new ServerClient(token)
    await client.sendEmail({
      From: from,
      To: to,
      ReplyTo: `${name} <${email}>`,
      Subject: `New website enquiry — ${name}${company ? ` (${company})` : ''}`,
      TextBody: textBody,
      HtmlBody: htmlBody,
      MessageStream: process.env.POSTMARK_MESSAGE_STREAM ?? 'outbound',
    })
  } catch (err) {
    console.error('Postmark send failed:', err)
    return NextResponse.json(
      {
        ok: false,
        error: 'Sorry — something went wrong sending your message. Please try again shortly.',
      },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true, message: SUCCESS_MESSAGE })
}
