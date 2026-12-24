'use client'

import { useMutation } from '@tanstack/react-query'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { WhatsAppIcon } from '@/components/shared/whatsapp-icon'
import { CustomSelect } from '@/components/ui/custom-select'
import { IndianCitySelect } from '@/components/ui/indian-city-select'
import { submitInquiry } from '@/lib/api'
import { SITE } from '@/lib/site'
import {
  EMAIL_REGEX,
  NAME_REGEX,
  validatePhone,
} from '@/lib/validation'
import { cn } from '@/lib/utils'

const TRIP_TYPE_OPTIONS = [
  {
    value: 'Multi-day private tour',
    label: 'Multi-day private tour',
    description: 'Golden Triangle, Rajasthan, Kerala or custom loop',
  },
  {
    value: 'Airport / station transfer',
    label: 'Airport / station transfer',
    description: 'Direct pickup & drop with flight tracking',
  },
  {
    value: 'One-way intercity drop',
    label: 'One-way intercity drop',
    description: 'Single-leg transfer between two cities',
  },
  {
    value: 'Round-trip / same-day',
    label: 'Round-trip / same-day',
    description: 'Day excursions & outstation returns',
  },
  {
    value: 'Wedding / corporate fleet',
    label: 'Wedding / corporate fleet',
    description: 'Multiple cars, tempo travellers or coaches',
  },
] as const

interface CarFormState {
  name: string
  email: string
  phone: string
  tripType: string
  pickupCity: string
  pickupDate: string
  durationDays: string
  passengers: string
  routeNotes: string
}

type CarField = keyof CarFormState
type CarFieldErrors = Partial<Record<CarField, string>>

function validateCarForm(form: CarFormState): CarFieldErrors {
  const errors: CarFieldErrors = {}

  const name = form.name.trim()
  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.'
  else if (!NAME_REGEX.test(name)) errors.name = 'Please use letters and spaces only.'

  const email = form.email.trim()
  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Enter a valid email address.'

  const phoneErr = validatePhone(form.phone)
  if (phoneErr) errors.phone = phoneErr

  if (!form.pickupDate.trim()) {
    errors.pickupDate = 'Please select or enter your pickup date.'
  }

  const passengersNum = form.passengers.trim()
  if (passengersNum) {
    const parsed = Number(passengersNum)
    if (!Number.isFinite(parsed) || parsed < 1 || parsed > 60) {
      errors.passengers = 'Enter between 1 and 60 guests.'
    }
  }

  const duration = form.durationDays.trim()
  if (duration && duration.length > 40) {
    errors.durationDays = 'Keep duration under 40 characters.'
  }

  if (form.routeNotes.trim().length > 1000) {
    errors.routeNotes = 'Please keep route notes under 1,000 characters.'
  }

  return errors
}

interface CarRentalEnquiryCardProps {
  vehicleName: string
  modelHint: string
}

export function CarRentalEnquiryCard({
  vehicleName,
  modelHint,
}: CarRentalEnquiryCardProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [form, setForm] = useState<CarFormState>({
    name: '',
    email: '',
    phone: '',
    tripType: 'Multi-day private tour',
    pickupCity: 'Jaipur, Rajasthan',
    pickupDate: '',
    durationDays: '',
    passengers: '2',
    routeNotes: '',
  })
  const [errors, setErrors] = useState<CarFieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<CarField, boolean>>>({})
  const [submittedOnce, setSubmittedOnce] = useState(false)

  const mutation = useMutation({
    mutationFn: () => {
      const summary = [
        `Car Rental Requirement: ${vehicleName} (${modelHint})`,
        `Trip type: ${form.tripType}`,
        `Pickup city: ${form.pickupCity}`,
        `Pickup date: ${form.pickupDate.trim()}`,
        form.durationDays.trim() ? `Duration / Return: ${form.durationDays.trim()}` : null,
        form.passengers.trim() ? `Passengers: ${form.passengers.trim()}` : null,
        form.routeNotes.trim() ? `Route / notes: ${form.routeNotes.trim()}` : null,
      ]
        .filter(Boolean)
        .join(' | ')

      return submitInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        destination: `Car Rental: ${vehicleName} from ${form.pickupCity}`,
        travelWindow: form.pickupDate.trim(),
        message: summary,
      })
    },
  })

  const updateField = <K extends CarField>(field: K, value: string) => {
    const next = { ...form, [field]: value }
    setForm(next)
    if (submittedOnce || touched[field]) {
      const nextErrors = validateCarForm(next)
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
    }
  }

  const handleBlur = (field: CarField) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const nextErrors = validateCarForm(form)
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmittedOnce(true)
    const nextErrors = validateCarForm(form)
    setErrors(nextErrors)

    const firstInvalid = (Object.keys(nextErrors) as CarField[]).find(
      (k) => Boolean(nextErrors[k])
    )
    if (firstInvalid && formRef.current) {
      formRef.current
        .querySelector<HTMLElement>(`[name="${firstInvalid}"], #car-${firstInvalid}`)
        ?.focus()
      return
    }

    mutation.mutate()
  }

  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(
    `Hi India Karni, I'd like a quote for renting "${vehicleName}" (${form.tripType}) starting from ${form.pickupCity}${form.pickupDate ? ` on ${form.pickupDate}` : ''}.`
  )}`

  const inputClass = (field: CarField) =>
    cn(
      'w-full border-b bg-transparent py-2.5 text-xs text-white placeholder:text-white/45 transition focus:outline-none sm:text-sm',
      errors[field]
        ? 'border-red-300 focus:border-red-300'
        : 'border-white/25 focus:border-accent'
    )

  const renderError = (field: CarField) =>
    errors[field] ? (
      <span
        id={`car-${field}-error`}
        role="alert"
        className="flex items-center gap-1 text-[11px] text-red-200"
      >
        <AlertCircle className="size-3 shrink-0" />
        {errors[field]}
      </span>
    ) : null

  return (
    <div id="rent-form" className="scroll-mt-32 bg-brand-950 p-6 text-white sm:p-7">
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
        Send your requirement
      </p>
      <h3 className="mt-2 font-serif text-3xl leading-[1.1] text-white">
        Request a car rental quote.
      </h3>
      <p className="mt-2 text-xs leading-6 text-white/70">
        All-inclusive private quotes with fuel, tolls, parking, and chauffeur
        allowance clearly outlined.
      </p>

      {mutation.isSuccess ? (
        <div className="mt-6 border border-white/15 bg-white/5 p-5">
          <CheckCircle2 className="size-7 text-accent" strokeWidth={1.6} />
          <p className="mt-3 font-serif text-2xl text-white">Requirement received.</p>
          <p className="mt-2 text-xs leading-6 text-white/75">
            {mutation.data.message}
          </p>
          <button
            type="button"
            onClick={() => {
              mutation.reset()
              setSubmittedOnce(false)
              setTouched({})
              setErrors({})
              setForm((prev) => ({ ...prev, routeNotes: '' }))
            }}
            className="mt-4 text-[11px] font-medium text-accent underline underline-offset-4"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <input
              id="car-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              aria-invalid={errors.name ? true : undefined}
              placeholder="Your name *"
              className={inputClass('name')}
            />
            {renderError('name')}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <input
                id="car-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                aria-invalid={errors.email ? true : undefined}
                placeholder="Email *"
                className={inputClass('email')}
              />
              {renderError('email')}
            </div>
            <div className="flex flex-col gap-1.5">
              <input
                id="car-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                aria-invalid={errors.phone ? true : undefined}
                placeholder="Phone / WhatsApp"
                className={inputClass('phone')}
              />
              {renderError('phone')}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="car-tripType"
              className="text-[10px] uppercase tracking-[0.14em] text-white/55"
            >
              Trip type
            </label>
            <CustomSelect
              id="car-tripType"
              name="tripType"
              variant="dark"
              value={form.tripType}
              onValueChange={(value) => updateField('tripType', value)}
              options={TRIP_TYPE_OPTIONS}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="car-pickupCity"
                className="text-[10px] uppercase tracking-[0.14em] text-white/55"
              >
                Pickup city
              </label>
              <IndianCitySelect
                id="car-pickupCity"
                name="pickupCity"
                variant="dark"
                value={form.pickupCity}
                onValueChange={(value) => updateField('pickupCity', value)}
                error={errors.pickupCity}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="car-pickupDate"
                className="text-[10px] uppercase tracking-[0.14em] text-white/55"
              >
                Pickup date *
              </label>
              <input
                id="car-pickupDate"
                name="pickupDate"
                type="date"
                value={form.pickupDate}
                onChange={(e) => updateField('pickupDate', e.target.value)}
                onBlur={() => handleBlur('pickupDate')}
                aria-invalid={errors.pickupDate ? true : undefined}
                className={cn(
                  inputClass('pickupDate'),
                  '[color-scheme:dark]'
                )}
              />
              {renderError('pickupDate')}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <input
                id="car-durationDays"
                name="durationDays"
                type="text"
                value={form.durationDays}
                onChange={(e) => updateField('durationDays', e.target.value)}
                onBlur={() => handleBlur('durationDays')}
                placeholder="Days (e.g. 8 days)"
                className={inputClass('durationDays')}
              />
              {renderError('durationDays')}
            </div>
            <div className="flex flex-col gap-1.5">
              <input
                id="car-passengers"
                name="passengers"
                type="number"
                min={1}
                max={60}
                value={form.passengers}
                onChange={(e) => updateField('passengers', e.target.value)}
                onBlur={() => handleBlur('passengers')}
                placeholder="Guests (e.g. 4)"
                className={inputClass('passengers')}
              />
              {renderError('passengers')}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <textarea
              id="car-routeNotes"
              name="routeNotes"
              rows={2}
              value={form.routeNotes}
              onChange={(e) => updateField('routeNotes', e.target.value)}
              onBlur={() => handleBlur('routeNotes')}
              placeholder="Drop city, route stops, luggage or child-seat notes..."
              className={cn('resize-none leading-5', inputClass('routeNotes'))}
            />
            {renderError('routeNotes')}
          </div>

          {mutation.isError && (
            <p
              className="flex items-center gap-1.5 rounded-lg border border-red-300/40 bg-red-950/50 px-3 py-2 text-xs text-red-200"
              role="alert"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              {mutation.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="mt-2 inline-flex w-full items-center justify-between gap-3 rounded-full bg-accent px-5 py-3.5 text-xs font-medium text-brand-950 transition hover:bg-brand-200 disabled:opacity-60"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send car requirement
                <ArrowUpRight className="size-4" />
              </>
            )}
          </button>
        </form>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-medium text-white transition hover:border-white hover:bg-white/10"
      >
        <WhatsAppIcon className="size-4 text-[#25D366]" />
        Quick quote on WhatsApp
      </a>
    </div>
  )
}
