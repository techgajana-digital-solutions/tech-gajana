import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, BookOpen, Code2, Lightbulb, Smartphone, Workflow } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import OfferingEnquiryForm from '@/components/offering-enquiry-form'
import { getOfferingBySlug, type Offering } from '@/lib/offerings'

function RelatedOfferings({ offering }: { offering: Offering }) {
  const related = offering.relatedSlugs
    .map(getOfferingBySlug)
    .filter((item): item is Offering => Boolean(item))

  return (
    <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Related services and topics</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="offering-card flex h-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5d082]"
              >
                {item.title}
                <ArrowUpRight aria-hidden="true" className="ml-3 size-4 shrink-0 text-[#f5d082]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceContent({ offering }: { offering: Extract<Offering, { kind: 'service' }> }) {
  const capabilityIcons = offering.slug === 'custom-software-development'
    ? [Code2, Workflow, Smartphone]
    : [Lightbulb, Workflow, BookOpen]

  return (
    <>
      <section className="offering-reveal grid gap-8 border-t border-white/10 py-14 sm:py-18 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Start with the problem</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">The business need</h2>
          <h3 className="mt-3 max-w-sm text-base font-medium leading-7 text-white/65">{offering.challengeSubtitle}</h3>
        </div>
        <p className="max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 text-base leading-8 text-white/75 sm:p-8">
          {offering.challenge}
        </p>
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">What we can explore</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Capabilities to discuss</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">The right scope depends on your users, requirements, and the problem you want to solve.</p>
        </div>
        <div className="offering-stagger mt-7 grid gap-4 md:grid-cols-3">
          {offering.capabilities.map((capability, index) => {
            const Icon = capabilityIcons[index]
            return (
              <article key={capability.title} className="offering-card rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-6 sm:p-7">
                <span className="mb-6 inline-flex size-11 items-center justify-center rounded-2xl border border-[#f5d082]/20 bg-[#f5d082]/10 text-[#f5d082]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="text-lg font-semibold leading-snug text-white">{capability.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{capability.description}</p>
              </article>
            )
          })}
        </div>
      </section>
      <section className="offering-reveal grid gap-5 border-t border-white/10 py-14 sm:py-18 md:grid-cols-2">
        {[
          { title: 'Relevant use cases', items: offering.uses, eyebrow: 'Where it may fit' },
          { title: 'Potential benefits', items: offering.benefits, eyebrow: 'What it can support' },
        ].map((panel) => (
          <div key={panel.title} className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">{panel.eyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{panel.title}</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-white/70">
              {panel.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f5d082]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">A practical starting point</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">How a conversation can start</h2>
        <ol className="offering-stagger mt-7 grid gap-4 md:grid-cols-3">
          {offering.approach.map((item, index) => (
            <li key={item} className="offering-card relative rounded-3xl border border-white/10 bg-white/[0.025] p-6 text-sm leading-7 text-white/70">
              <span className="mb-5 flex size-10 items-center justify-center rounded-full border border-[#f5d082]/30 font-mono text-sm font-semibold text-[#f5d082]">0{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <div className="rounded-[2rem] border border-[#f5d082]/15 bg-gradient-to-r from-[#f5d082]/[0.08] via-white/[0.025] to-transparent p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Our approach</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Why choose TechGajana</h2>
          <p className="mt-5 max-w-3xl leading-8 text-white/70">
            TechGajana describes its approach as learning, researching, building feasible solutions, and solving meaningful problems. A project conversation starts with your requirements so its scope and next steps can be considered rather than assumed.
          </p>
        </div>
      </section>
    </>
  )
}

function CourseContent({ offering }: { offering: Extract<Offering, { kind: 'course' }> }) {
  return (
    <>
      <section className="offering-reveal grid gap-8 border-t border-white/10 py-14 sm:py-18 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Learning path</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Course overview</h2>
          <h3 className="mt-3 max-w-sm text-base font-medium leading-7 text-white/65">{offering.overviewSubtitle}</h3>
        </div>
        <div className="max-w-3xl border-l-2 border-[#f5d082]/60 py-1 pl-6 sm:pl-8">
          <p className="text-base leading-8 text-white/75 sm:text-lg">{offering.overview}</p>
        </div>
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Explore the subject</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Topics and curriculum</h2>
        <ul className="offering-stagger mt-7 grid gap-3 sm:grid-cols-2">
          {offering.topics.map((topic, index) => (
            <li key={topic} className="offering-card flex min-h-20 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm font-medium leading-6 text-white/80">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f5d082]/10 font-mono text-xs text-[#f5d082]">0{index + 1}</span>
              {topic}
            </li>
          ))}
        </ul>
      </section>
      <section className="offering-reveal grid gap-5 border-t border-white/10 py-14 sm:py-18 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Put ideas into practice</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Practical learning approach</h2>
          <p className="mt-5 leading-8 text-white/70">{offering.practicalLearning}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Learning outcomes</p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Skills learners can develop</h2>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-white/70">
            {offering.skills.map((skill) => (
              <li key={skill} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f5d082]" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <div className="rounded-[2rem] border border-[#f5d082]/15 bg-gradient-to-r from-[#f5d082]/[0.08] via-white/[0.025] to-transparent p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Find your starting point</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Who can join</h2>
          <p className="mt-5 max-w-3xl leading-8 text-white/70">{offering.audience}</p>
        </div>
      </section>
    </>
  )
}

function ResearchContent({ offering }: { offering: Extract<Offering, { kind: 'research' }> }) {
  return (
    <>
      <section className="offering-reveal grid gap-8 border-t border-white/10 py-14 sm:py-18 md:grid-cols-[0.8fr_1.2fr]">
        <div className={offering.slug === 'rd' ? 'translate-y-5' : ''}>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {offering.slug === 'rise-lab' ? 'Purpose and activities' : offering.slug === 'publishing' ? 'Publication support' : 'Research and development'}
          </h2>
          {offering.purposeSubtitle && (
            <h3 className="mt-8 max-w-sm text-base font-medium leading-7 text-white/65">{offering.purposeSubtitle}</h3>
          )}
        </div>
        <p className="max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 text-base leading-8 text-white/70 sm:p-8">{offering.purpose}</p>
      </section>
      <section className="offering-reveal border-t border-white/10 py-14 sm:py-18">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5d082]">Areas to explore</p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {offering.slug === 'publishing' ? 'Publication topics to discuss' : 'Areas of interest'}
        </h2>
        <ul className="offering-stagger mt-7 grid gap-3 sm:grid-cols-2">
          {offering.focusAreas.map((area) => (
            <li key={area} className="offering-card flex min-h-16 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-6 text-white/80">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#f5d082]" />
              {area}
            </li>
          ))}
        </ul>
      </section>
      <section className="offering-reveal grid gap-5 border-t border-white/10 py-14 sm:py-18 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {offering.slug === 'publishing' ? 'Enquiry process' : 'Innovation and development approach'}
          </h2>
          <ol className="mt-6 space-y-4 text-sm leading-7 text-white/70">
            {offering.approach.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#f5d082]/30 font-mono text-xs text-[#f5d082]">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {offering.slug === 'publishing' ? 'Ways to enquire' : 'Research and learning opportunities'}
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-white/70">
            {offering.opportunities.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f5d082]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default function OfferingPage({ offering }: { offering: Offering }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0a0a0a] text-white">
        <section className="relative isolate min-h-[70vh] overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(245,208,130,0.12),transparent_48%)]" />
          <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-5 pb-14 pt-36 sm:px-8 sm:pb-18 sm:pt-40 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
            <div className="offering-enter">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f5d082]">{offering.group}</p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{offering.title}</h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">{offering.intro}</p>
              {offering.kind === 'research' && offering.slug === 'publishing' && (
                <p className="mt-5 max-w-3xl text-sm leading-7 text-white/50">
                  Enquiry does not guarantee publication, acceptance, or placement with a journal.
                </p>
              )}
              <Link
                href="#enquiry"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#f5d082] px-6 py-3 text-sm font-semibold text-black transition-[background-color,transform] duration-200 hover:scale-[1.02] hover:bg-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d082]"
              >
                Ask about this offering
              </Link>
            </div>
            <div className="offering-enter offering-enter-delay offering-image-frame group relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <Image
                src={offering.image.src}
                alt={`${offering.title} - ${offering.group}`}
                width={offering.image.width}
                height={offering.image.height}
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1152px) 45vw, 520px"
                className="offering-image h-auto w-full rounded-[1.5rem] object-contain"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {offering.kind === 'service' && <ServiceContent offering={offering} />}
          {offering.kind === 'course' && <CourseContent offering={offering} />}
          {offering.kind === 'research' && <ResearchContent offering={offering} />}
        </div>

        <section id="enquiry" className="offering-reveal border-y border-white/10 bg-[radial-gradient(ellipse_at_15%_50%,rgba(245,208,130,0.08),transparent_50%)] py-14 sm:py-18">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f5d082]">
                {offering.kind === 'course' ? 'Course enquiry' : offering.kind === 'research' ? 'Research enquiry' : 'Project enquiry'}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Tell us what you have in mind</h2>
              <p className="mt-4 leading-7 text-white/65">
                Share a little about your {offering.kind === 'course' ? 'learning goals' : offering.kind === 'research' ? 'research question or publication need' : 'project or business requirement'} and the TechGajana team can review your enquiry.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0a]/70 p-5 sm:p-8">
              <OfferingEnquiryForm
                interest={offering.title}
                department={
                  offering.kind === 'service'
                    ? 'Digital Transformation'
                    : offering.kind === 'course'
                      ? 'Live Mentorship & Course'
                      : 'Research & Publishing'
                }
                servicePageSlug={offering.slug}
                pageUrl={offering.path}
                collectionName={
                  offering.kind === 'service'
                    ? 'digital_transformation_enquiries'
                    : offering.kind === 'course'
                      ? 'live_mentorship_course_enquiries'
                      : 'research_publishing_enquiries'
                }
              />
            </div>
          </div>
        </section>

        <RelatedOfferings offering={offering} />
        <section className="offering-reveal pb-16 text-center">
          <p className="text-sm text-white/60">Prefer email?</p>
          <a className="mt-2 inline-block text-[#f5d082] underline underline-offset-4" href="mailto:info@techgajana.org">
            Contact TechGajana
          </a>
        </section>
      </main>
      <Footer />
    </>
  )
}
