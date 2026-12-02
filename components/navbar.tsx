'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  Dumbbell,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react'
import { usePathname } from 'next/navigation'
import { getOfferingGroups } from '@/lib/offerings'

const navLinks = [
  { label: 'Our Services', href: '/services' },
  { label: 'Our Products', href: '/products/gympulse' },
  { label: 'Portfolio', href: '/portfolio' },
  // { label: 'Courses', href: '/courses' },
  // { label: 'Store', href: '/store' },
  // { label: 'Articles', href: '/articles' },
  { label: 'Campus', href: '/campus' },
  { label: 'Events', href: '/events' },
  { label: 'About Us', href: '/aboutus' },
  { label: 'Careers', href: '/careers' },
]

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false)
  const [expandedDesktopCategory, setExpandedDesktopCategory] = useState<string | null>(null)
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null)
  const [isOverDarkSection, setIsOverDarkSection] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollY = useRef(0)
  const navRef = useRef<HTMLElement>(null)
  const serviceTriggerRef = useRef<HTMLAnchorElement>(null)
  const servicesMenuAnchorRef = useRef<HTMLDivElement>(null)
  const productTriggerRef = useRef<HTMLAnchorElement>(null)
  const productsMenuAnchorRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const [desktopMenuBounds, setDesktopMenuBounds] = useState({ left: -15, width: 260 })
  const [desktopProductsMenuBounds, setDesktopProductsMenuBounds] = useState({ left: -15, width: 260 })
  const serviceGroups = getOfferingGroups()
  const isServicesActive =
    pathname === '/services' ||
    pathname.startsWith('/services/') ||
    pathname.startsWith('/courses/') ||
    pathname.startsWith('/research/')
  const isProductsActive = pathname.startsWith('/products/')

  useEffect(() => {
    setIsServicesOpen(false)
    setIsProductsOpen(false)
    setIsMobileServicesOpen(false)
    setIsMobileProductsOpen(false)
    setExpandedDesktopCategory(null)
    setExpandedMobileCategory(null)
    setIsMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isServicesOpen) return

    const updateMenuBounds = () => {
      const anchor = servicesMenuAnchorRef.current
      if (!anchor) return

      const anchorLeft = anchor.getBoundingClientRect().left
      const left = Math.max(-15, 16 - anchorLeft)
      const availableWidth = Math.max(
        0,
        window.innerWidth - 16 - (anchorLeft + left)
      )
      const desiredWidth = expandedDesktopCategory ? 620 : 260

      setDesktopMenuBounds({
        left,
        width: Math.min(desiredWidth, availableWidth),
      })
    }

    updateMenuBounds()
    window.addEventListener('resize', updateMenuBounds)
    window.addEventListener('scroll', updateMenuBounds, { passive: true })

    return () => {
      window.removeEventListener('resize', updateMenuBounds)
      window.removeEventListener('scroll', updateMenuBounds)
    }
  }, [isServicesOpen, expandedDesktopCategory])

  useEffect(() => {
    if (!isProductsOpen) return

    const updateMenuBounds = () => {
      const anchor = productsMenuAnchorRef.current
      if (!anchor) return

      const anchorLeft = anchor.getBoundingClientRect().left
      const left = Math.max(-15, 16 - anchorLeft)
      const availableWidth = Math.max(
        0,
        window.innerWidth - 16 - (anchorLeft + left)
      )

      setDesktopProductsMenuBounds({
        left,
        width: Math.min(260, availableWidth),
      })
    }

    updateMenuBounds()
    window.addEventListener('resize', updateMenuBounds)
    window.addEventListener('scroll', updateMenuBounds, { passive: true })

    return () => {
      window.removeEventListener('resize', updateMenuBounds)
      window.removeEventListener('scroll', updateMenuBounds)
    }
  }, [isProductsOpen])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const mediaQuery = window.matchMedia('(max-width: 767px)')
    let observer: IntersectionObserver | null = null

    const observeSections = () => {
      observer?.disconnect()
      setIsOverDarkSection(false)

      if (!mediaQuery.matches) return

           const navBounds = nav.getBoundingClientRect()
      const topInset = Math.max(0, navBounds.top)
      const bottomInset = Math.max(0, window.innerHeight - navBounds.bottom)
      observer = new IntersectionObserver(
        (entries) => {
          setIsOverDarkSection(entries.some((entry) => entry.isIntersecting))
        },
        {
          rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`,
          threshold: 0,
        }
      )
      

      document
        .querySelectorAll<HTMLElement>('[data-navbar-theme="dark"]')
        .forEach((section) => observer?.observe(section))
    }

    observeSections()
    mediaQuery.addEventListener('change', observeSections)
    window.addEventListener('resize', observeSections)

    return () => {
      observer?.disconnect()
      mediaQuery.removeEventListener('change', observeSections)
      window.removeEventListener('resize', observeSections)
    }
  }, [])

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Always show near the top of the page
      if (currentScrollY < 80) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setIsVisible(false)
        setIsMobileOpen(false)
        setIsMobileServicesOpen(false)
        setIsMobileProductsOpen(false)
        setExpandedMobileCategory(null)
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up
        setIsVisible(true)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      ref={navRef}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[80vw] lg:max-w-[calc(100%-2rem)] xl:max-w-[80vw]"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`flex items-center justify-between gap-4 px-4 sm:px-6 py-3 rounded-full border backdrop-blur-xl shadow-2xl transition-colors duration-300 md:bg-white/5 md:border-white/10 ${
          isOverDarkSection
            ? 'bg-[#0B0B0F]/90 border-white/20'
            : 'bg-white/80 border-black/10'
        }`}
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-white flex items-center justify-center">
            <img src="/tg.png" alt="TechGajana" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-primary hidden sm:inline">TechGajana</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            if (link.label === 'Our Services') {
              return (
                <div
                  key={link.label}
                  ref={servicesMenuAnchorRef}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => {
                    setIsServicesOpen(false)
                    setExpandedDesktopCategory(null)
                  }}
                  onFocus={() => setIsServicesOpen(true)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                      )
                    ) {
                      setIsServicesOpen(false)
                      setExpandedDesktopCategory(null)
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setIsServicesOpen(false)
                      setExpandedDesktopCategory(null)
                      serviceTriggerRef.current?.focus()
                    }
                  }}
                >
                  <a
                    ref={serviceTriggerRef}
                    href={link.href}
                    aria-haspopup="true"
                    aria-expanded={isServicesOpen}
                    className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                      isServicesActive
                        ? 'text-white bg-primary'
                        : 'text-slate-500 hover:bg-accent'
                    }`}
                  >
                    {link.label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </a>
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        style={{
                          left: desktopMenuBounds.left,
                          width: desktopMenuBounds.width,
                          maxWidth: 'calc(100vw - 16px)',
                        }}
                        className="absolute top-full z-50 pt-3"
                      >
                        <div
                          className={`grid overflow-hidden rounded-2xl border border-black/10 bg-white text-slate-800 shadow-2xl ${
                            expandedDesktopCategory
                              ? 'grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]'
                              : 'grid-cols-1'
                          }`}
                        >
                          <div className="min-w-0 space-y-1 p-2">
                            {serviceGroups.map((group, index) => {
                              const Icon = [Code2, GraduationCap, BookOpen][index]
                              const selected = expandedDesktopCategory === group.slug

                              return (
                                <button
                                  key={group.title}
                                  type="button"
                                  aria-expanded={selected}
                                  aria-controls="desktop-services-submenu"
                                  onClick={() =>
                                    setExpandedDesktopCategory((current) =>
                                      current === group.slug ? null : group.slug
                                    )
                                  }
                                  className={`flex min-h-12 w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-sm font-medium leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901] ${
                                    selected ? 'bg-[#f5d082]/30 text-[#815901]' : 'hover:bg-[#f5d082]/15'
                                  }`}
                                >
                                  <Icon size={20} className="shrink-0 text-primary" aria-hidden="true" />
                                  <span className="min-w-0 flex-1">{group.title}</span>
                                  <ChevronRight size={16} className="shrink-0" aria-hidden="true" />
                                </button>
                              )
                            })}
                          </div>
                          {expandedDesktopCategory && (
                            <section
                              id="desktop-services-submenu"
                              aria-live="polite"
                              className="min-w-0 border-l border-black/10 p-3"
                            >
                              <h2 className="mb-2 text-sm font-semibold leading-snug text-slate-800">
                                {
                                  serviceGroups.find(
                                    (group) => group.slug === expandedDesktopCategory
                                  )?.title
                                }
                              </h2>
                              {serviceGroups
                                .find((group) => group.slug === expandedDesktopCategory)
                                ?.offerings.map((offering) => (
                                  <a
                                    key={offering.path}
                                    href={offering.path}
                                    className="flex min-w-0 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium leading-snug transition-colors hover:bg-[#f5d082]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901]"
                                  >
                                    <span className="min-w-0 break-words">{offering.title}</span>
                                    <ChevronRight size={15} className="shrink-0" aria-hidden="true" />
                                  </a>
                                ))}
                            </section>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            if (link.label === 'Our Products') {
              return (
                <div
                  key={link.label}
                  ref={productsMenuAnchorRef}
                  className="relative"
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                  onFocus={() => setIsProductsOpen(true)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null
                      )
                    ) {
                      setIsProductsOpen(false)
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setIsProductsOpen(false)
                      productTriggerRef.current?.focus()
                    }
                  }}
                >
                  <a
                    ref={productTriggerRef}
                    href={link.href}
                    aria-haspopup="true"
                    aria-expanded={isProductsOpen}
                    className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                      isProductsActive
                        ? 'text-white bg-primary'
                        : 'text-slate-500 hover:bg-accent'
                    }`}
                  >
                    {link.label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </a>
                  <AnimatePresence>
                    {isProductsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        style={{
                          left: desktopProductsMenuBounds.left,
                          width: desktopProductsMenuBounds.width,
                          maxWidth: 'calc(100vw - 16px)',
                        }}
                        className="absolute top-full z-50 pt-3"
                      >
                        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-black/10 bg-white text-slate-800 shadow-2xl">
                          <div className="min-w-0 space-y-1 p-2">
                            <a
                              href="/products/gympulse"
                              className="flex min-w-0 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium leading-snug transition-colors hover:bg-[#f5d082]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901]"
                            >
                              <span className="flex min-w-0 items-center gap-2 break-words">
                                <Dumbbell size={18} className="shrink-0 text-primary" aria-hidden="true" />
                                GymPulse
                              </span>
                              <ChevronRight size={15} className="shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            const isActive = pathname === link.href

            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? "text-white bg-primary"
                    : "text-slate-500 hover:bg-accent"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Right actions */}
        {/* <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          
            href="/login"
            className="text-sm font-medium text-slate-400 hover:text-primary transition-colors"
          >
            Login
          </a>
          
            href="/signup"
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-accent text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
          >
            Sign Up
          </a>
        </div> */}

        {/* Mobile toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`lg:hidden flex-shrink-100 p-2 rounded-full hover:bg-white/5 transition-colors ${
            isOverDarkSection ? 'text-white' : 'text-[#815901]'
          }`}
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.div>

      {/* Mobile menu panel */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`lg:hidden mt-3 p-4 rounded-3xl border space-y-1 ${
            isOverDarkSection
              ? 'bg-white border-white/10'
              : 'bg-slate-500/30 border-black/10'
          }`}
        >
          <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto">
            {navLinks.map((link) =>
              link.label === 'Our Services' ? (
                <section key={link.label} className="mb-1">
                  <button
                    type="button"
                    aria-expanded={isMobileServicesOpen}
                    aria-controls="mobile-services-menu"
                    onClick={() =>
                      setIsMobileServicesOpen((open) => {
                        if (open) setExpandedMobileCategory(null)
                        return !open
                      })
                    }
                    className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-2.5 text-left text-sm font-medium text-[#815901] transition-colors hover:bg-[#f5d082]/30"
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="mobile-services-menu"
                    hidden={!isMobileServicesOpen}
                    className="mt-2 space-y-3 rounded-2xl border border-black/10 bg-white p-3"
                  >
                    {serviceGroups.map((group, index) => {
                      const Icon = [Code2, GraduationCap, BookOpen][index]
                      const selected = expandedMobileCategory === group.slug

                      return (
                      <section key={group.title}>
                        <button
                          type="button"
                          aria-expanded={selected}
                          aria-controls={`mobile-services-${group.slug}`}
                          onClick={() =>
                            setExpandedMobileCategory((current) =>
                              current === group.slug ? null : group.slug
                            )
                          }
                          className={`flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901] ${
                            selected ? 'bg-[#f5d082]/30 text-[#815901]' : 'hover:bg-[#f5d082]/15'
                          }`}
                        >
                          <Icon size={20} className="shrink-0 text-primary" aria-hidden="true" />
                          <span className="min-w-0 flex-1 break-words">{group.title}</span>
                          <ChevronDown
                            size={16}
                            className={`shrink-0 transition-transform ${selected ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                        <ul
                          id={`mobile-services-${group.slug}`}
                          hidden={!selected}
                          className="space-y-1 px-3 pb-2"
                        >
                          {group.offerings.map((offering) => (
                            <li key={offering.path}>
                              <a
                                href={offering.path}
                                onClick={() => {
                                  setIsMobileOpen(false)
                                  setIsMobileServicesOpen(false)
                                  setExpandedMobileCategory(null)
                                }}
                                className="block max-w-full break-words rounded-lg px-3 py-3 text-sm text-slate-700 transition-colors hover:bg-[#f5d082]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901]"
                              >
                                {offering.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </section>
                      )
                    })}
                  </div>
                </section>
              ) : link.label === 'Our Products' ? (
                <section key={link.label} className="mb-1">
                  <button
                    type="button"
                    aria-expanded={isMobileProductsOpen}
                    aria-controls="mobile-products-menu"
                    onClick={() => setIsMobileProductsOpen((open) => !open)}
                    className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-2.5 text-left text-sm font-medium text-[#815901] transition-colors hover:bg-[#f5d082]/30"
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${isMobileProductsOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="mobile-products-menu"
                    hidden={!isMobileProductsOpen}
                    className="mt-2 rounded-2xl border border-black/10 bg-white p-3"
                  >
                    <a
                      href="/products/gympulse"
                      onClick={() => {
                        setIsMobileOpen(false)
                        setIsMobileProductsOpen(false)
                      }}
                      className="flex min-h-12 items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-700 transition-colors hover:bg-[#f5d082]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#815901]"
                    >
                      <Dumbbell size={18} className="shrink-0 text-primary" aria-hidden="true" />
                      GymPulse
                    </a>
                  </div>
                </section>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-[#815901] transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </div>
          {/* <div className="pt-3 mt-3 border-t border-white/10 space-y-2 px-4">
            <a href="/login" className="block text-sm text-slate-400 hover:text-white">
              Login
            </a>
            
              href="/signup"
              className="block text-center bg-white text-slate-950 text-sm font-semibold py-2.5 rounded-full"
            >
              Sign Up
            </a>
          </div> */}
        </motion.div>
      )}
    </motion.nav>
  )
}