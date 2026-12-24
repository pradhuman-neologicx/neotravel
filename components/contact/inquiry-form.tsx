'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { CustomSelect } from '@/components/ui/custom-select'
import { submitInquiry } from '@/lib/api'
import {
  hasFieldErrors,
  PACE_OPTIONS,
  TRAVELER_OPTIONS,
  validateInquiry,
  type InquiryField,
  type InquiryFieldErrors,
} from '@/lib/validation'
import { cn } from '@/lib/utils'

interface InquiryFormProps {
  defaultDestination?: string
}

export function InquiryForm({ defaultDestination = '' }: InquiryFormProps) {
  const queryClient = useQueryClient()
  const formRef = useRef<HTMLFormElement>(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    destination: defaultDestination,
    travelWindow: '',
    travelers: '2 travellers',
    pace: 'Balanced',
    message: '',
  })
  const [errors, setErrors] = useState<InquiryFieldErrors>({})
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [submittedOnce, setSubmittedOnce] = useState(false)

  const mutation = useMutation({
    mutationFn: submitInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] })
    },
  })

  const updateField = <K extends InquiryField>(field: K, value: string) => {
    const nextForm = { ...form, [field]: value }
    setForm(nextForm)
    if (submittedOnce || touched[field]) {
      const nextErrors = validateInquiry(nextForm)
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
    }
  }

  const handleBlur = (field: InquiryField) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const nextErrors = validateInquiry(form)
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmittedOnce(true)
    const validationErrors = validateInquiry(form)
    setErrors(validationErrors)

    if (hasFieldErrors(validationErrors)) {
      const firstInvalid = Object.keys(validationErrors)[0]
      if (firstInvalid && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstInvalid}"], #inquiry-${firstInvalid}`
        )
        el?.focus()
      }
      return
    }

    mutation.mutate({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      destination: form.destination.trim(),
      travelWindow: form.travelWindow.trim(),
      message: form.message.trim(),
    })
  }

  if (mutation.isSuccess) {
    return (
      <div className="border border-brand-400/50 bg-surface p-8 sm:p-12">
        <CheckCircle2 className="size-9 text-brand-600" strokeWidth={1.5} />
        <h3 className="mt-5 font-serif text-3xl text-foreground">
          Thank you — we have your note.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
          {mutation.data.message}
        </p>
        <button
          type="button"
          onClick={() => {
            mutation.reset()
            setSubmittedOnce(false)
            setTouched({})
            setErrors({})
            setForm((prev) => ({ ...prev, message: '' }))
          }}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand-950 px-5 py-2.5 text-xs font-medium text-brand-950 transition hover:bg-brand-950 hover:text-brand-50"
        >
          Send another inquiry
        </button>
      </div>
    )
  }

  const inputClass = (field: InquiryField) =>
    cn(
      'border-b bg-transparent py-2.5 text-sm font-normal text-foreground placeholder:text-brand-800/40 focus:outline-none transition',
      errors[field]
        ? 'border-red-600 focus:border-red-600'
        : 'border-border focus:border-brand-600'
    )

  const renderError = (field: InquiryField) =>
    errors[field] ? (
      <span
        id={`inquiry-${field}-error`}
        role="alert"
        className="flex items-center gap-1.5 text-[11px] font-normal text-red-700"
      >
        <AlertCircle className="size-3 shrink-0" />
        {errors[field]}
      </span>
    ) : null

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 border border-border bg-card p-7 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-name" className="text-xs font-medium text-foreground">
            Full name *
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
            placeholder="Aarav Mehta"
            className={inputClass('name')}
          />
          {renderError('name')}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-email" className="text-xs font-medium text-foreground">
            Email address *
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
            placeholder="you@example.com"
            className={inputClass('email')}
          />
          {renderError('email')}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-phone" className="text-xs font-medium text-foreground">
            Phone / WhatsApp
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
            placeholder="+91 98290 00000"
            className={inputClass('phone')}
          />
          {renderError('phone')}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-destination" className="text-xs font-medium text-foreground">
            Preferred zone, state or city
          </label>
          <input
            id="inquiry-destination"
            name="destination"
            type="text"
            value={form.destination}
            onChange={(e) => updateField('destination', e.target.value)}
            onBlur={() => handleBlur('destination')}
            aria-invalid={errors.destination ? true : undefined}
            aria-describedby={errors.destination ? 'inquiry-destination-error' : undefined}
            placeholder="e.g. Rajasthan, Kerala, Kutch"
            className={inputClass('destination')}
          />
          {renderError('destination')}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-travelWindow" className="text-xs font-medium text-foreground">
            Travel window
          </label>
          <input
            id="inquiry-travelWindow"
            name="travelWindow"
            type="text"
            value={form.travelWindow}
            onChange={(e) => updateField('travelWindow', e.target.value)}
            onBlur={() => handleBlur('travelWindow')}
            aria-invalid={errors.travelWindow ? true : undefined}
            aria-describedby={errors.travelWindow ? 'inquiry-travelWindow-error' : undefined}
            placeholder="e.g. Nov 2026"
            className={inputClass('travelWindow')}
          />
          {renderError('travelWindow')}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-travelers" className="text-xs font-medium text-foreground">
            Travellers
          </label>
          <CustomSelect
            id="inquiry-travelers"
            name="travelers"
            value={form.travelers}
            onValueChange={(value) => updateField('travelers', value)}
            options={TRAVELER_OPTIONS}
            error={errors.travelers}
            ariaDescribedBy={errors.travelers ? 'inquiry-travelers-error' : undefined}
          />
          {renderError('travelers')}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-pace" className="text-xs font-medium text-foreground">
            Travel pace
          </label>
          <CustomSelect
            id="inquiry-pace"
            name="pace"
            value={form.pace}
            onValueChange={(value) => updateField('pace', value)}
            options={PACE_OPTIONS}
            error={errors.pace}
            ariaDescribedBy={errors.pace ? 'inquiry-pace-error' : undefined}
          />
          {renderError('pace')}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="inquiry-message" className="text-xs font-medium text-foreground">
            Tell us what excites you *
          </label>
          <span
            className={cn(
              'font-mono text-[10px]',
              form.message.length > 1200 ? 'text-red-700' : 'text-muted-foreground'
            )}
          >
            {form.message.length}/1200
          </span>
        </div>
        <textarea
          id="inquiry-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
          placeholder="Food, architecture, desert camps, quiet backwaters, mountain walks..."
          className={cn(
            'resize-none leading-6',
            inputClass('message')
          )}
        />
        {renderError('message')}
      </div>

      {mutation.isError && (
        <p
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
          role="alert"
        >
          <AlertCircle className="size-4 shrink-0" />
          {mutation.error.message}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="group inline-flex items-center gap-3 rounded-full bg-brand-950 px-7 py-4 text-xs font-medium tracking-wide text-brand-50 transition hover:bg-brand-800 disabled:opacity-60"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending note...
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </>
          )}
        </button>
        <p className="text-[11px] text-muted-foreground">
          Replies typically within 24 hours from Jaipur.
        </p>
      </div>
    </form>
  )
}
