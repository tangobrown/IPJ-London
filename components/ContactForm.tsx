'use client'

import { useId, useRef, useState } from 'react'
import { contactSchema } from '@/lib/contact'

type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'company' | 'enquiry', string[]>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const inputCls =
  'h-[45px] w-full border border-input-border px-3 text-[16px] text-ink outline-none transition-colors focus:border-green-500'
const labelCls = 'flex flex-col gap-1.5 text-[14px] text-label'

export function ContactForm() {
  const formId = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})
    setFormError(null)

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    // Client-side validation for instant feedback.
    const parsed = contactSchema.safeParse(data)
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors)
      setStatus('error')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      const body = await res.json().catch(() => ({}))
      if (res.ok && body.ok) {
        form.reset()
        setStatus('success')
        return
      }
      if (body.fieldErrors) setErrors(body.fieldErrors as FieldErrors)
      setFormError(body.error ?? 'Something went wrong. Please try again.')
      setStatus('error')
    } catch {
      setFormError('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  const err = (field: keyof FieldErrors) =>
    errors[field]?.[0] ? (
      <span id={`${formId}-${field}-error`} className="text-[13px] text-required">
        {errors[field]![0]}
      </span>
    ) : null

  const describedBy = (field: keyof FieldErrors) =>
    errors[field]?.[0] ? `${formId}-${field}-error` : undefined

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex min-h-[200px] flex-col items-start justify-center gap-4"
      >
        <h2 className="m-0 font-serif text-[clamp(1.6rem,3vw,2.125rem)] font-bold">
          Send enquiry
        </h2>
        <p className="m-0 text-[17px] text-green-600">Thanks — we’ll be in touch shortly.</p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <h2 className="m-0 mb-2 font-serif text-[clamp(1.6rem,3vw,2.125rem)] font-bold">
        Send enquiry
      </h2>

      {/* Honeypot — visually hidden, off-screen, not announced. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className={labelCls}>
        <span>
          Name <span className="text-required">*</span>
        </span>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={describedBy('name')}
          className={inputCls}
        />
        {err('name')}
      </label>

      <label className={labelCls}>
        <span>
          Email Address <span className="text-required">*</span>
        </span>
        <input
          type="email"
          name="email"
          required
          inputMode="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy('email')}
          className={inputCls}
        />
        {err('email')}
      </label>

      <label className={labelCls}>
        <span>
          Phone <span className="text-required">*</span>
        </span>
        <input
          type="tel"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy('phone')}
          className={inputCls}
        />
        {err('phone')}
      </label>

      <label className={labelCls}>
        <span>Company (optional)</span>
        <input
          type="text"
          name="company"
          autoComplete="organization"
          className={inputCls}
        />
      </label>

      <label className={labelCls}>
        <span>Your enquiry</span>
        <textarea
          name="enquiry"
          rows={6}
          className="min-h-[154px] w-full resize-y border border-input-border px-3 py-2.5 text-[16px] text-ink outline-none transition-colors focus:border-green-500"
        />
      </label>

      <div className="flex flex-wrap items-center gap-5 pt-3">
        <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'error' && formError && (
          <span role="alert" className="text-[15px] text-required">
            {formError}
          </span>
        )}
      </div>
    </form>
  )
}
