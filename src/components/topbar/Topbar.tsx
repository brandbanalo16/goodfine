'use client'

import { productCategories } from '@/app/products/product-categories'
import quoteWoodImage from '@/assets/images/other/about-kitchen-2.jpg'
import logoDark from '@/assets/images/logo-main.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { submitMail } from '@/lib/mail-client'
import { FormEvent, useEffect, useRef, useState } from 'react'

export type SubNavigationType = {
  label: string
  route: string
}

export type NavigationType = {
  label: string
  route?: string
  children?: SubNavigationType[]
}

const navigationData: NavigationType[] = [
  { label: 'Home', route: '/home' },
  { label: 'About Us', route: '/about' },
  {
    label: 'Category',
    route: '/products#categories',
    children: productCategories.map(({ name, slug }) => ({ label: name, route: `/products/category/${slug}` })),
  },
  { label: 'Blog', route: '/blog' },
  { label: 'Contact Us', route: '/contact' },
]

const Topbar = () => {
  const pathname = usePathname()
  const isHomePage = pathname === '/home'
  const isGoodFinePage = pathname.startsWith('/products')
  const isGoodFineProductDetail = pathname === '/products/premium-wood-finish'
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteSubmitting, setQuoteSubmitting] = useState(false)
  const [quoteSubmitted, setQuoteSubmitted] = useState(false)
  const [quoteError, setQuoteError] = useState('')
  const quoteSubmissionLock = useRef(false)

  const openQuote = () => {
    setQuoteSubmitted(false)
    setQuoteError('')
    setQuoteOpen(true)
  }

  const closeQuote = () => {
    if (!quoteSubmitting) setQuoteOpen(false)
  }

  const handleQuoteSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (quoteSubmissionLock.current) return
    quoteSubmissionLock.current = true
    setQuoteSubmitting(true)
    setQuoteError('')
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    try {
      await submitMail('contact', data)
      setQuoteSubmitted(true)
      form.reset()
    } catch (error) {
      setQuoteError(error instanceof Error ? error.message : 'Unable to send your quote request.')
    } finally {
      quoteSubmissionLock.current = false
      setQuoteSubmitting(false)
    }
  }

  useEffect(() => {
    const overlay = document.getElementById('mobile-menu')
    if (overlay && (window as any).HSOverlay) {
      ;(window as any).HSOverlay.close(overlay)
    }
  }, [pathname])

  useEffect(() => {
    if (!quoteOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeQuote()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [quoteOpen, quoteSubmitting])

  return (
    <>
      {isHomePage && (
        <header className="bg-default-950 relative z-[141] w-full">
          <div className="mx-auto flex min-h-9 w-full items-center justify-between gap-4 px-4 text-[11px] font-semibold text-white sm:px-6 sm:text-xs lg:px-10">
            <p className="hidden items-center gap-2 text-white/75 sm:flex">
              <Icon icon={isGoodFinePage ? 'tabler:home-star' : 'tabler:heart-plus'} className="text-primary size-4" />
              {isGoodFinePage ? 'Premium wood finishes for beautiful interiors' : 'Better care, made simpler'}
            </p>
            <div className="ms-auto flex items-center gap-4 sm:gap-6">
              <Link href={isGoodFinePage ? '/products#categories' : '/faqs'} className="hover:text-primary transition-colors">
                {isGoodFinePage ? 'Browse products' : 'FAQs'}
              </Link>
              <Link href={isGoodFinePage ? '/products/premium-wood-finish' : '/reviews'} className="hover:text-primary hidden transition-colors sm:inline-flex">
                {isGoodFinePage ? 'Premium Wood Finish' : 'Reviews'}
              </Link>
              <button type="button" onClick={openQuote} className="hover:text-primary cursor-pointer transition-colors">
                Request a quote
              </button>
            </div>
          </div>
        </header>
      )}

      <div className={`${isHomePage ? 'sticky top-0' : 'absolute top-0'} z-140 w-full px-4 pt-3 pb-3 sm:px-6 lg:px-10`}>
        <div className="nav-sticky navbar mx-auto flex min-h-18 w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-2 shadow-[0_12px_35px_-20px_rgba(60,34,25,0.45)] transition-all duration-300 sm:px-5 lg:px-6">
          <Link href="/home" className="flex shrink-0 items-center" aria-label="Goodfine home">
            <Image src={logoDark} alt="Goodfine" className="h-16 w-auto object-contain sm:h-20" priority />
          </Link>

          <nav id="navbar" aria-label="Main navigation" className="hidden items-center justify-end gap-1 lg:flex">
            {navigationData.map((item) => {
              if (item.children) {
                const rootRoutes = ['/home', '/about', '/whats-included']
                const isDropdownActive = item.children.some((subItem) => pathname === subItem.route && !rootRoutes.includes(subItem.route)) || (item.route === '/products#categories' && pathname.startsWith('/products'))
                return (
                  <div key={item.label} className="hs-dropdown relative inline-flex [--trigger:hover]">
                    <button
                      type="button"
                      className={`hs-dropdown-toggle hover:bg-default-50 hover:text-default-950 flex items-center gap-1 rounded-md px-3 py-2.5 font-medium transition-all xl:px-4 ${isDropdownActive ? 'bg-default-50 text-primary' : 'text-default-600'}`}
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label={`Open ${item.label} menu`}
                    >
                      {item.label}
                      <Icon icon="tabler:chevron-down" className="size-4" />
                    </button>

                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 border-default-100 top-3! mt-2 hidden w-60 rounded-2xl border bg-white p-2 opacity-0 shadow-xl transition-[opacity,margin] duration-300 before:absolute before:start-0 before:-top-6 before:h-6 before:w-full after:absolute after:start-0 after:-bottom-6 after:h-6 after:w-full"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <div className="space-y-1">
                        {item.children.map((subItem) => {
                          const isSubActive = pathname === subItem.route
                          return (
                            <Link
                              key={subItem.route + subItem.label}
                              href={subItem.route}
                              className={`hover:bg-default-50 hover:text-default-950 block rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${isSubActive ? 'active bg-default-50 text-primary' : 'text-default-600'}`}
                            >
                              {subItem.label}
                            </Link>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )
              } else if (item.route) {
                const isActive = pathname === item.route || (item.route === '/products' && pathname.startsWith('/products/category/')) || (isGoodFineProductDetail && item.route === '/products/premium-wood-finish')
                return (
                  <Link
                    key={item.route + item.label}
                    href={item.route}
                    aria-current={isActive ? 'page' : undefined}
                    className={`hover:bg-default-50 hover:text-default-950 flex items-center rounded-md px-3 py-2.5 font-medium transition-all xl:px-4 ${isActive ? 'active bg-default-50 text-primary' : 'text-default-600'}`}
                  >
                    {item.label}
                  </Link>
                )
              }
              return null
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-2 lg:hidden">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="mobile-menu"
              data-hs-overlay="#mobile-menu"
              className="bg-default-950 hover:bg-primary inline-flex size-11 items-center justify-center rounded-md text-white transition-all"
              aria-label="Open navigation menu"
            >
              <Icon icon="tabler:menu-2" className="size-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={openQuote}
            className="bg-primary hover:bg-default-950 text-default-950 hidden shrink-0 items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold transition-all duration-300 hover:text-white lg:inline-flex"
          >
            Request a quote
            <Icon icon="tabler:arrow-up-right" className="size-4" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="hs-overlay hs-overlay-open:translate-y-0 hs-overlay-open:opacity-100 hs-overlay-open:top-auto fixed inset-x-0 top-0 z-140 -translate-y-full transform opacity-0 transition-all duration-300 [--body-scroll:true] lg:hidden"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="mobile-menu-label"
      >
        <div className="px-4 pt-3 sm:px-6">
          <div className="border-default-100 mx-auto mb-4 max-h-[calc(100dvh-1.5rem)] max-w-[1440px] overflow-hidden rounded-2xl border bg-white shadow-[0_24px_80px_-24px_rgba(60,34,25,0.35)]">
            <div className="border-default-100 flex items-center justify-between border-b px-5 py-3">
              <span id="mobile-menu-label" className="text-default-950 text-sm font-semibold">
                Explore Goodfine
              </span>
              <button type="button" data-hs-overlay="#mobile-menu" className="hover:bg-default-50 text-default-700 inline-flex size-10 items-center justify-center rounded-full transition-colors" aria-label="Close navigation menu">
                <Icon icon="tabler:x" className="size-5" />
              </button>
            </div>
            <div className="divide-default-200 flex max-h-[calc(100dvh-6rem)] flex-col gap-1 divide-y overflow-y-auto p-3">
              {navigationData.map((item) => {
                if (item.children) {
                  const mobileRootRoutes = ['/home', '/pricing']
                  const isDropdownActive = item.children.some((subItem) => pathname === subItem.route && !mobileRootRoutes.includes(subItem.route)) || (item.route === '/products#categories' && pathname.startsWith('/products'))
                  return (
                    <div key={item.label} className="hs-accordion">
                      <button
                        type="button"
                        className={`hs-accordion-toggle hover:bg-default-50 hover:text-default-950 flex w-full items-center justify-between rounded-xl px-4 py-3 font-medium transition-all ${isDropdownActive ? 'text-primary' : 'text-default-600'}`}
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label={`Open ${item.label} menu`}
                      >
                        {item.label}
                        <Icon icon="tabler:chevron-down" className="hs-accordion-active:rotate-180 size-4 transition-all" />
                      </button>

                      <div className="hs-accordion-content hidden w-full overflow-hidden px-3 pb-3 transition-[height]">
                        <div className="space-y-1">
                          {item.children.map((subItem) => {
                            const isSubActive = pathname === subItem.route
                            return (
                              <Link
                                key={'mobile-' + subItem.route + subItem.label}
                                href={subItem.route}
                                className={`hover:bg-default-50 hover:text-default-950 block rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${isSubActive ? 'active bg-default-50 text-primary' : 'text-default-600'}`}
                              >
                                {subItem.label}
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )
                } else if (item.route) {
                  const isActive = pathname === item.route || (item.route === '/products' && pathname.startsWith('/products/category/')) || (isGoodFineProductDetail && item.route === '/products/premium-wood-finish')
                  return (
                    <Link
                      key={'mobile-' + item.route + item.label}
                      href={item.route}
                      aria-current={isActive ? 'page' : undefined}
                      className={`hover:bg-default-50 hover:text-default-950 flex items-center rounded-xl px-4 py-3 font-medium transition-all ${isActive ? 'active bg-default-50 text-primary' : 'text-default-600'}`}
                    >
                      {item.label}
                    </Link>
                  )
                }
                return null
              })}
              <button
                type="button"
                onClick={() => {
                  const overlay = document.getElementById('mobile-menu')
                  if (overlay && (window as any).HSOverlay) (window as any).HSOverlay.close(overlay)
                  openQuote()
                }}
                className="bg-default-950 hover:bg-primary hover:text-default-950 mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-white transition-colors lg:hidden"
              >
                Request a quote
                <Icon icon="tabler:arrow-up-right" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {quoteOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-end justify-center bg-[#20130e]/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeQuote()
          }}
        >
          <div className="relative grid max-h-[calc(100dvh-16px)] w-full max-w-5xl overflow-y-auto rounded-t-[28px] bg-white shadow-[0_30px_100px_rgba(32,19,14,0.35)] sm:max-h-[calc(100dvh-40px)] sm:rounded-[28px] lg:grid-cols-[0.82fr_1.18fr]">
            <div className="relative hidden min-h-[560px] overflow-hidden bg-[#3c2219] p-10 text-white lg:flex lg:flex-col lg:justify-between">
              <Image
                src={quoteWoodImage}
                alt="Premium finished wood furniture interior"
                fill
                priority
                sizes="(max-width: 1024px) 0px, 410px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(34,20,14,0.52)_0%,rgba(34,20,14,0.62)_42%,rgba(34,20,14,0.92)_72%,rgba(34,20,14,0.98)_100%)]" />
              <div className="relative text-white">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-[0.16em] uppercase">
                  <span className="size-2 rounded-full bg-primary" />
                  Direct Manufacturer Support
                </div>
                <h2 className="max-w-sm text-4xl leading-[1.08] font-semibold text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)]">
                  Get the right finish for every <span className="text-primary">project.</span>
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-7 text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                  Tell us what you need. Our coatings team will help with product selection, compatibility, shade, quantity, and pricing.
                </p>
              </div>

              <div className="relative space-y-4 border-t border-white/10 pt-7">
                <a href="tel:+918860880940" className="flex items-center gap-3 text-sm font-medium text-white/90 transition hover:text-primary">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/10">
                    <Icon icon="tabler:phone" className="size-5" />
                  </span>
                  +91 8860880940
                </a>
                <a href="mailto:info@goodfine.in" className="flex items-center gap-3 text-sm font-medium text-white/90 transition hover:text-primary">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/10">
                    <Icon icon="tabler:mail" className="size-5" />
                  </span>
                  info@goodfine.in
                </a>
              </div>
            </div>

            <div className="relative p-5 sm:p-8 lg:p-10">
              <button
                type="button"
                onClick={closeQuote}
                disabled={quoteSubmitting}
                className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-[#dfd2c8] bg-white text-[#3c2219] transition hover:border-[#3c2219] hover:bg-[#faf7f3] disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close quote request"
              >
                <Icon icon="tabler:x" className="size-5" />
              </button>

              {quoteSubmitted ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center px-2 text-center sm:min-h-[520px]">
                  <span className="flex size-20 items-center justify-center rounded-full bg-[#edf7ef] text-[#2f7b48]">
                    <Icon icon="tabler:circle-check" className="size-10" />
                  </span>
                  <p className="mt-7 text-xs font-bold tracking-[0.18em] text-primary uppercase">Request received</p>
                  <h2 id="quote-modal-title" className="mt-2 text-3xl font-semibold text-[#3c2219]">Thank you for contacting Goodfine</h2>
                  <p className="mt-3 max-w-md text-sm leading-7 text-[#79675e]">
                    Our coatings team will review your requirements and get back to you shortly.
                  </p>
                  <button type="button" onClick={closeQuote} className="mt-8 rounded-lg bg-[#3c2219] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5a392b]">
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="pr-12">
                    <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Request a quote</p>
                    <h2 id="quote-modal-title" className="mt-2 text-2xl font-semibold text-[#3c2219] sm:text-3xl">Tell us about your requirement</h2>
                    <p className="mt-2 text-sm leading-6 text-[#79675e]">Fields marked * are required.</p>
                  </div>

                  <form className="mt-7 grid gap-4 sm:grid-cols-2" onSubmit={handleQuoteSubmit}>
                    <div className="hidden" aria-hidden="true">
                      <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>
                    <div>
                      <label htmlFor="quote-name" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Full name *</label>
                      <input id="quote-name" name="name" type="text" autoComplete="name" required placeholder="Enter your name" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition placeholder:text-[#a49287] focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5" />
                    </div>
                    <div>
                      <label htmlFor="quote-mobile" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Mobile number *</label>
                      <input id="quote-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[0-9]{10}" minLength={10} maxLength={10} required title="Enter exactly 10 digits." placeholder="10-digit mobile number" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition placeholder:text-[#a49287] focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5" />
                    </div>
                    <div>
                      <label htmlFor="quote-email" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Email address</label>
                      <input id="quote-email" name="email" type="email" autoComplete="email" placeholder="you@business.com" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition placeholder:text-[#a49287] focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5" />
                    </div>
                    <div>
                      <label htmlFor="quote-business" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Business type *</label>
                      <select id="quote-business" name="businessType" required defaultValue="" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5">
                        <option value="" disabled>Select business type</option>
                        {['Paint Shop / Retailer', 'Dealer', 'Distributor / Wholesaler', 'Furniture Manufacturer', 'Interior Contractor', 'Other'].map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="quote-location" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">City &amp; state *</label>
                      <input id="quote-location" name="businessLocation" type="text" autoComplete="address-level2" required placeholder="Enter location" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition placeholder:text-[#a49287] focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5" />
                    </div>
                    <div>
                      <label htmlFor="quote-product" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Product interested in *</label>
                      <select id="quote-product" name="productsInterested" required defaultValue="" className="w-full rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5">
                        <option value="" disabled>Select product</option>
                        {['Wood Coatings', 'PU Coating', 'NC Paint', 'Wood Stains', 'Wood Fillers', 'Packing Thinners', 'Hardener', 'Complete Paint System'].map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="quote-message" className="mb-1.5 block text-sm font-semibold text-[#3c2219]">Requirement / quantity</label>
                      <textarea id="quote-message" name="message" rows={3} placeholder="Share quantity, shade, substrate, application method, or delivery requirement" className="w-full resize-none rounded-xl border border-[#dfd2c8] bg-[#fcfaf7] px-4 py-3.5 text-sm text-[#3c2219] outline-none transition placeholder:text-[#a49287] focus:border-[#3c2219] focus:ring-4 focus:ring-[#3c2219]/5" />
                    </div>
                    {quoteError && <p className="text-sm text-red-600 sm:col-span-2">{quoteError}</p>}
                    <button type="submit" disabled={quoteSubmitting} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#3c2219] px-5 py-4 text-sm font-bold text-white shadow-[0_12px_30px_-16px_rgba(60,34,25,0.75)] transition hover:-translate-y-0.5 hover:bg-[#5a392b] disabled:cursor-not-allowed disabled:opacity-70 sm:col-span-2">
                      {quoteSubmitting ? 'Sending your request...' : 'Submit quote request'}
                      {!quoteSubmitting && <Icon icon="tabler:arrow-up-right" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Topbar
