
import type { Metadata } from 'next'
import Image from 'next/image'
import {
  BarChart3,
  CreditCard,
  Download,
  ExternalLink,
  Globe,
  QrCode,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import GymPulseGallery from '@/components/gympulse-gallery'

export const metadata: Metadata = {
  title: 'GymPulse | Gym Management by TechGajana',
  description:
    'GymPulse helps owners and front-desk teams manage memberships, payments, attendance, and everyday gym operations. Cloud sync keeps connected devices up to date, and web QR check-in gives members a simple way to check in.',
}

const GYMPULSE_WEBSITE_URL = 'https://gympulse-three.vercel.app/'

const GYMPULSE_APK_URL = '/gympluse/GymPulse.apk'

const features = [
  {
    title: 'Memberships',
    description:
      'Manage member profiles, membership plans, renewals, active status, and membership history.',
    icon: Users,
  },
  {
    title: 'Payments',
    description:
      'Record full or partial payments, track outstanding dues, and create PDF invoices.',
    icon: CreditCard,
  },
  {
    title: 'Attendance',
    description:
      'Track member check-ins with QR or manual entry and keep staff attendance records in one place.',
    icon: QrCode,
  },
  {
    title: 'Equipment management',
    description:
      'Keep an inventory of gym equipment, its condition, and maintenance status.',
    icon: Wrench,
  },
  {
    title: 'Insights and reminders',
    description:
      'Review dashboard KPIs and monthly revenue charts, with configurable local reminders for upcoming fees.',
    icon: BarChart3,
  },
]

const steps = [
  {
    title: 'Manage gym operations',
    description:
      'Owners and front-desk staff can manage members, plans, payments, and attendance in the app.',
  },
  {
    title: 'Continue offline',
    description:
      'GymPulse is designed to keep core operations available offline and sync records when connectivity returns.',
  },
  {
    title: 'Offer web QR check-in',
    description:
      'Members can use the gym’s wall QR code to submit check-in or check-out requests through the web portal.',
  },
]

export default function GymPulsePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0a0a0a] text-white">
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(245,208,130,0.12),transparent_48%)]" />

          <div className="mx-auto grid min-h-[90vh] max-w-6xl items-center gap-10 px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-40 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f5d082]">
                Offline-first gym management
              </p>

              <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                GymPulse
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                Manage memberships, payments, attendance, and everyday gym
                operations with an offline-first app built for owners and
                front-desk teams. Sync securely to the cloud when connected,
                and let members check in through a web-based QR flow.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#capabilities"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f5d082] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
                >
                  Explore capabilities
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#f5d082]/60 hover:bg-white/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
                >
                  How it works
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white p-3 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:p-5">
              <Image
                src="/gympulse-logo.png"
                alt="GymPulse dumbbell and pulse logo"
                width={486}
                height={328}
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1152px) 45vw, 520px"
                className="h-auto w-full rounded-[1.5rem] object-contain"
              />
            </div>
          </div>
        </section>

        {/* GYMPULSE WEBSITE AND APP ACCESS SECTION */}
        <section
          id="gympulse-access"
          className="relative isolate flex items-center overflow-hidden border-b border-white/10 py-[57px] sm:py-[65px] lg:py-[73px]"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(245,208,130,0.12),transparent_65%)]" />

          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-[2rem] border border-[#f5d082]/20 bg-gradient-to-br from-[#f5d082]/[0.10] via-white/[0.045] to-white/[0.015] px-6 py-7 text-center shadow-[0_25px_90px_rgba(0,0,0,0.25)] sm:px-12 sm:py-9 lg:px-20 lg:py-10">
              <div className="mx-auto flex size-14 items-center justify-center rounded-3xl border border-[#f5d082]/25 bg-[#f5d082]/10 text-[#f5d082]">
                <Smartphone aria-hidden="true" className="size-7" />
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#f5d082]">
                Experience GymPulse
              </p>

              <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Ready to explore GymPulse?
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                Open the live GymPulse website to explore the product, or check
                back here to download the mobile app when the verified release
                becomes available.
              </p>

              <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                {/* EXPLORE WEBSITE BUTTON */}
                <a
                  href={GYMPULSE_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#f5d082] px-8 py-4 text-base font-bold text-black shadow-[0_8px_30px_rgba(245,208,130,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_35px_rgba(245,208,130,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d082] sm:w-auto sm:min-w-[230px]"
                >
                  <Globe aria-hidden="true" className="size-5" />
                  Explore Web App
                  <ExternalLink
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </a>

                {/* INSTALL APP BUTTON */}
                <a
                  href={GYMPULSE_APK_URL}
                  download="GymPulse.apk"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-[#f5d082]/40 bg-white/[0.04] px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#f5d082] hover:bg-[#f5d082]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d082] sm:w-auto sm:min-w-[230px]"
                >
                  <Download aria-hidden="true" className="size-5 text-[#f5d082]" />
                  Install App
                </a>
              </div>

              <p className="mt-4 text-xs leading-6 text-white/40">
                The live web experience is available now. The app download
                will be enabled after the verified Android APK is published.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCT CAPABILITIES */}
        <section
          id="capabilities"
          className="border-b border-white/10 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f5d082]">
              Product capabilities
            </p>

            <div className="mt-4 max-w-3xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everyday gym operations, brought together
              </h2>

              <p className="mt-5 leading-8 text-white/65">
                Keep memberships, payments, attendance, equipment, and key
                gym updates in one place for a smoother daily workflow.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-6 transition-colors hover:border-[#f5d082]/30 sm:p-7"
                >
                  <span className="mb-6 inline-flex size-11 items-center justify-center rounded-2xl border border-[#f5d082]/20 bg-[#f5d082]/10 text-[#f5d082]">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>

                  <h3 className="text-lg font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GymPulseGallery />

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f5d082]">
                Designed around gym workflows
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                From daily admin to member check-in
              </h2>
            </div>

            <ol className="mt-9 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-7"
                >
                  <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-[#f5d082]/30 font-mono text-sm text-[#f5d082]">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-semibold">{step.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/65">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-[#f5d082]/15 bg-gradient-to-r from-[#f5d082]/[0.08] via-white/[0.025] to-transparent p-6 sm:flex-row sm:items-center sm:p-8">
              <Smartphone
                aria-hidden="true"
                className="size-8 shrink-0 text-[#f5d082]"
              />

              <p className="leading-7 text-white/70">
                GymPulse is documented for Android and iOS, alongside a
                mobile-friendly web experience for member QR check-in.
              </p>
            </div>

            <div className="mx-auto mt-8 w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center sm:p-6">
              <h3 className="text-xl font-semibold text-[#f5d082]">
                Scan to Explore GymPulse
              </h3>
              <div className="mx-auto mt-5 w-full max-w-[164px] rounded-2xl bg-white p-3">
                <Image
                  src="/gympluse/QR.jpeg"
                  alt="GymPulse QR code"
                  width={400}
                  height={400}
                  sizes="140px"
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-4 text-sm leading-6 text-white/70">
                Scan this QR code with your mobile camera to access GymPulse.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

