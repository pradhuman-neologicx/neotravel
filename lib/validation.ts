import type { InquiryPayload } from '@/types/travel'

export const TRAVELER_OPTIONS = [
  {
    value: 'Solo traveller',
    label: 'Solo traveller',
    description: '1 guest · private car & local hosts',
  },
  {
    value: '2 travellers',
    label: '2 travellers',
    description: 'Couples or friends travelling together',
  },
  {
    value: '3–4 travellers',
    label: '3–4 travellers',
    description: 'Small family or close group',
  },
  {
    value: 'Family / group (5+)',
    label: 'Family / group (5+)',
    description: 'Larger SUV or tempo traveller setup',
  },
] as const

export const PACE_OPTIONS = [
  {
    value: 'Relaxed',
    label: 'Relaxed',
    description: 'Fewer moves, slower mornings, extra downtime',
  },
  {
    value: 'Balanced',
    label: 'Balanced',
    description: 'Iconic sights paired with breathing room',
  },
  {
    value: 'Active',
    label: 'Active',
    description: 'Full days covering richer multi-city routes',
  },
] as const

export const TRAVELER_VALUES = new Set<string>(TRAVELER_OPTIONS.map((o) => o.value))
export const PACE_VALUES = new Set<string>(PACE_OPTIONS.map((o) => o.value))

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ'’.\-\s]+$/
export const PHONE_REGEX = /^[+\d()\-\s]{7,20}$/

export type InquiryField =
  | 'name'
  | 'email'
  | 'phone'
  | 'destination'
  | 'travelWindow'
  | 'travelers'
  | 'pace'
  | 'message'

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>

export function validatePhone(raw: string): string | undefined {
  const value = raw.trim()
  if (!value) return undefined
  const digitCount = value.replace(/\D/g, '').length
  if (!PHONE_REGEX.test(value) || digitCount < 7 || digitCount > 15) {
    return 'Enter a valid phone or WhatsApp number (7–15 digits).'
  }
  return undefined
}

export function validateInquiry(
  input: Partial<InquiryPayload>,
  options?: { requireMessage?: boolean; minMessageLength?: number }
): InquiryFieldErrors {
  const requireMessage = options?.requireMessage ?? true
  const minMessageLength = options?.minMessageLength ?? 10
  const errors: InquiryFieldErrors = {}

  const name = input.name?.trim() ?? ''
  if (!name) {
    errors.name = 'Please enter your full name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  } else if (name.length > 80) {
    errors.name = 'Name must be under 80 characters.'
  } else if (!NAME_REGEX.test(name)) {
    errors.name = 'Please use letters and spaces only.'
  }

  const email = input.email?.trim() ?? ''
  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (email.length > 120 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).'
  }

  const phoneError = validatePhone(input.phone ?? '')
  if (phoneError) {
    errors.phone = phoneError
  }

  const destination = input.destination?.trim() ?? ''
  if (destination.length > 140) {
    errors.destination = 'Please keep destination details under 140 characters.'
  }

  const travelWindow = input.travelWindow?.trim() ?? ''
  if (travelWindow.length > 80) {
    errors.travelWindow = 'Please keep your travel window under 80 characters.'
  }

  if (input.travelers && !TRAVELER_VALUES.has(input.travelers)) {
    errors.travelers = 'Please select a valid traveller count.'
  }

  if (input.pace && !PACE_VALUES.has(input.pace)) {
    errors.pace = 'Please select a valid travel pace.'
  }

  const message = input.message?.trim() ?? ''
  if (requireMessage && !message) {
    errors.message = 'Please share a few details about the trip you have in mind.'
  } else if (message && message.length < minMessageLength) {
    errors.message = `Please write at least ${minMessageLength} characters.`
  } else if (message.length > 1200) {
    errors.message = 'Please keep your note under 1,200 characters.'
  }

  return errors
}

export function hasFieldErrors(errors: InquiryFieldErrors): boolean {
  return Object.values(errors).some(Boolean)
}
