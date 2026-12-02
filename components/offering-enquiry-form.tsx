'use client'

import { useState } from 'react'

export default function OfferingEnquiryForm({ interest }: { interest: string }) {
  const [message, setMessage] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const enquiryMessage = String(formData.get('message') ?? '').trim()
    const subject = `Enquiry: ${interest}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service / Course interest: ${interest}`,
      '',
      enquiryMessage,
    ].join('\n')
    const mailto = `mailto:info@techgajana.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setMessage(
      'Your email application should open with a prepared enquiry. It is not sent until you review and send the email. If it does not open, email info@techgajana.org.'
    )
    window.location.href = mailto
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-white/80">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-[#f5d082]"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-white/80">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-[#f5d082]"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-white/80">
          Phone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-[#f5d082]"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-white/80">
          Service / Course interest
          <input
            name="interest"
            value={interest}
            readOnly
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white/70 outline-none"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-white/80">
        Message
        <textarea
          name="message"
          rows={5}
          required
          className="resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none transition focus:border-[#f5d082]"
        />
      </label>
      <p className="text-sm leading-relaxed text-white/60">
        This form prepares an email in your default email application. No information is submitted to a website service; you must send the email to complete your enquiry.
      </p>
      <button
        type="submit"
        className="inline-flex w-fit items-center justify-center rounded-full bg-[#f5d082] px-6 py-3 text-sm font-semibold text-black transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
      >
        Prepare enquiry email
      </button>
      {message && (
        <p role="status" className="text-sm leading-relaxed text-[#f5d082]">
          {message}
        </p>
      )}
    </form>
  )
}
