import { NextRequest, NextResponse } from 'next/server'
import { hasFieldErrors, validateInquiry } from '@/lib/validation'
import type { InquiryPayload } from '@/types/travel'

export async function POST(request: NextRequest) {
  let body: Partial<InquiryPayload>
  try {
    body = (await request.json()) as Partial<InquiryPayload>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  const fieldErrors = validateInquiry(body, {
    requireMessage: true,
    minMessageLength: 10,
  })

  if (hasFieldErrors(fieldErrors)) {
    const firstError =
      Object.values(fieldErrors).find(Boolean) ?? 'Please check the highlighted fields.'
    return NextResponse.json(
      { error: firstError, fieldErrors },
      { status: 400 }
    )
  }

  const name = body.name!.trim()

  // Mock persistence — swap with Resend/DB insert in production
  const inquiryId = `IK-${Date.now().toString(36).toUpperCase()}`

  return NextResponse.json(
    {
      id: inquiryId,
      status: 'received',
      message: `Thank you, ${name}. Our Jaipur team has received your inquiry (${inquiryId}) and will reply within 24 hours.`,
    },
    { status: 201 }
  )
}
