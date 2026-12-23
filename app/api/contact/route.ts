import { NextRequest, NextResponse } from 'next/server'
import { mailSettings, sendEnquiry } from '@/lib/contact-mail'
import { validateEnquiry } from '@/lib/enquiry'

export async function POST(request: NextRequest) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return NextResponse.json({ error: 'Expected a JSON enquiry.' }, { status: 415 })
  }
  if (Number(request.headers.get('content-length')) > 32_768) {
    return NextResponse.json({ error: 'Message too large.' }, { status: 413 })
  }
  const { values, errors } = validateEnquiry(await request.json().catch(() => null))
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 400 })
  }

  const settings = mailSettings(process.env)
  if (!settings || !(await sendEnquiry(settings, values))) {
    return NextResponse.json(
      { error: 'We could not confirm delivery. Please email Donna directly.' },
      { status: 503 }
    )
  }
  return NextResponse.json({ sent: true })
}
