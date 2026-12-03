'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { createSubmission } from '@/lib/firestore-submissions'

export default function CareerApplicationModal({
  isOpen,
  onClose,
  jobTitle,
  jobSlug,
  domain,
}: {
  isOpen: boolean
  onClose: () => void
  jobTitle: string
  jobSlug: string
  domain?: string
}) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    resumeUrl: '',
    message: '',
  })

  const update = (name: keyof typeof formData, value: string) =>
    setFormData((current) => ({ ...current, [name]: value }))

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')

    try {
      await createSubmission('career_applications', 'applicationId', {
        submissionType: 'Career',
        jobTitle,
        jobSlug,
        pageUrl: '/careers',
        formData: {
          ...formData,
          domain: domain ?? '',
        },
      })
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', experience: '', resumeUrl: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-[#111] p-6 text-white sm:p-8"
          >
            <button onClick={onClose} className="absolute right-5 top-5 text-white/60 hover:text-white" aria-label="Close">
              <X size={22} />
            </button>

            {status === 'success' ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-[#f5d082] text-black">
                  <Check size={30} />
                </div>
                <h2 className="text-2xl font-black uppercase">Application submitted</h2>
                <p className="mt-3 text-neutral-400">Your application was saved successfully.</p>
              </div>
            ) : (
              <>
                <p className="text-xs font-mono uppercase tracking-widest text-[#f5d082]">Apply for</p>
                <h2 className="mt-2 pr-10 text-2xl font-black uppercase">{jobTitle}</h2>
                {domain && <p className="mt-2 text-sm text-neutral-400">{domain}</p>}

                <form onSubmit={handleSubmit} className="mt-7 grid gap-5">
                  {([
                    ['name', 'Full name', 'text'],
                    ['email', 'Email address', 'email'],
                    ['phone', 'Phone number', 'tel'],
                    ['experience', 'Years of experience', 'text'],
                    ['resumeUrl', 'Resume or portfolio URL', 'url'],
                  ] as const).map(([field, label, type]) => (
                    <label key={field} className="grid gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                      {label}
                      <input
                        type={type}
                        required={field !== 'resumeUrl'}
                        value={formData[field]}
                        onChange={(event) => update(field, event.target.value)}
                        className="h-12 rounded-xl border border-white/15 bg-black/40 px-4 text-sm text-white outline-none focus:border-[#f5d082]"
                      />
                    </label>
                  ))}
                  <label className="grid gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                    Message
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(event) => update('message', event.target.value)}
                      className="resize-y rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-[#f5d082]"
                    />
                  </label>
                  {status === 'error' && <p role="alert" className="text-sm text-red-300">The application could not be saved. Please try again.</p>}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="h-13 rounded-full bg-[#f5d082] px-6 font-bold uppercase tracking-widest text-black disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit application'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
