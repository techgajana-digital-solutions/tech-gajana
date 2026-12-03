'use client'

import { useState } from 'react'
import { createSubmission, type SubmissionCollection } from '@/lib/firestore-submissions'
import { FirebaseConfigurationError } from '@/lib/firebase'

function getErrorCode(error: unknown) {
  if (typeof error !== 'object' || error === null || !('code' in error)) return undefined
  return typeof error.code === 'string' ? error.code : undefined
}

export default function OfferingEnquiryForm({
  interest,
  department,
  servicePageSlug,
  pageUrl,
  collectionName,
}: {
  interest: string
  department: 'Digital Transformation' | 'Live Mentorship & Course' | 'Research & Publishing'
  servicePageSlug: string
  pageUrl: string
  collectionName: SubmissionCollection
}) {
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    setSubmitting(true)
    setError('')
    setMessage('')
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const enquiryMessage = String(formData.get('message') ?? '').trim()
    const form = event.currentTarget

    try {
      await createSubmission(collectionName, 'enquiryId', {
        department,
        servicePageName: interest,
        servicePageSlug,
        pageUrl,
        customerName: name,
        email,
        phone,
        formData: {
          name,
          email,
          phone,
          interest,
          message: enquiryMessage,
        },
      })
      setMessage('Thank you. Your enquiry was submitted successfully.')
      form.reset()
    } catch (submissionError) {
      const errorCode = getErrorCode(submissionError)
      if (submissionError instanceof FirebaseConfigurationError) {
        setError('Submission is unavailable because Firebase configuration is missing from the deployed build.')
      } else if (errorCode === 'permission-denied') {
        setError('Firestore rejected this submission. The form security rules may not be deployed for this collection.')
      } else if (
        errorCode && ['unavailable', 'network-request-failed'].includes(errorCode)
      ) {
        setError('Could not reach Firestore. Check your connection and try again.')
      } else {
        setError('We could not submit your enquiry. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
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
        Your information will be submitted securely to TechGajana.
      </p>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-fit items-center justify-center rounded-full bg-[#f5d082] px-6 py-3 text-sm font-semibold text-black transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
      >
        {submitting ? 'Submitting...' : 'Submit enquiry'}
      </button>
      {error && (
        <p role="alert" className="text-sm leading-relaxed text-red-300">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="text-sm leading-relaxed text-[#f5d082]">
          {message}
        </p>
      )}
    </form>
  )
}
