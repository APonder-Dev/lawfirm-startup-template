'use client'

import { useState, FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const inputClass =
  'w-full px-4 py-3 border border-[#d9d9d9] rounded-xl bg-white text-[#1f2933] focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition'

const labelClass = 'block text-navy font-extrabold text-sm mb-1.5'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      caseType: (form.elements.namedItem('caseType') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error((await res.json()).error ?? 'Request failed')
      setStatus('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-xl bg-green-50 border border-green-200 p-5 text-center text-green-800"
      >
        <p className="font-bold text-lg mb-1">Request received!</p>
        <p className="text-sm">We&apos;ll be in touch within one business day. Call us if you need immediate assistance.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5">
      <div>
        <label htmlFor="cf-name" className={labelClass}>Full Name</label>
        <input id="cf-name" name="name" type="text" placeholder="Jane Doe" autoComplete="name" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="cf-email" className={labelClass}>Email Address</label>
        <input id="cf-email" name="email" type="email" placeholder="jane@example.com" autoComplete="email" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="cf-phone" className={labelClass}>Phone Number</label>
        <input id="cf-phone" name="phone" type="tel" placeholder="(555) 555-5555" autoComplete="tel" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="cf-caseType" className={labelClass}>Case Type</label>
        <select id="cf-caseType" name="caseType" required className={inputClass}>
          <option value="">Select an option</option>
          <option value="Personal Injury">Personal Injury</option>
          <option value="Car Accident">Car Accident</option>
          <option value="Criminal Defense">Criminal Defense</option>
          <option value="DUI / DWI">DUI / DWI</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>Message (optional)</label>
        <textarea
          id="cf-message"
          name="message"
          placeholder="Briefly describe your situation..."
          rows={3}
          className={`${inputClass} resize-y`}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-red-600 text-sm">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full min-h-[48px] rounded-full bg-gold text-gray-900 font-extrabold hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Sending…' : 'Submit Request'}
      </button>
    </form>
  )
}
