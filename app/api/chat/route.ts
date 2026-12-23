import { NextResponse } from 'next/server'
import { EMAIL } from '@/lib/site'

// Older tabs may still have the previous widget. Never send their messages
// to the retired chat service or imply that Donna received an enquiry.
export function POST() {
  return NextResponse.json(
    { error: `Chat is no longer available. Please email ${EMAIL}.` },
    { status: 410 },
  )
}
