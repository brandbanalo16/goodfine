'use client'

import pageBanner from '@/assets/images/bg/page-banner.png'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { submitMail } from '@/lib/mail-client'
import { FormEvent, useRef, useState } from 'react'

const contactCards = [
  {
    title: 'Call Us',
    value: '+91 8860880940',
    detail: 'Mon - Sat, 9:00 AM - 6:00 PM',
    href: 'tel:+918860880940',
    icon: 'tabler:phone',
  },
  {
    title: 'Email Us',
    value: 'info@goodfine.in',
    detail: 'Send us product or bulk enquiries',
    href: 'mailto:info@goodfine.in',
    icon: 'tabler:mail',
  },
  {
    title: 'Visit Us',
    value: 'B-122, Timber Market',
    detail: 'Kirti Nagar, New Delhi - 110015',
    href: 'https://www.google.com/maps/search/?api=1&query=B-122%2C+Timber+Market%2C+Kirti+Nagar%2C+New+Delhi+-+110015',
    icon: 'tabler:map-pin',
  },
] as const

const Hero = () => {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const submissionLock = useRef(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submissionLock.current) return
    submissionLock.current = true
    setSubmitting(true)
    setSubmitError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    try {
      await submitMail('contact', data)
      setSubmitted(true)
      form.reset()
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send your enquiry.')
    } finally {
      submissionLock.current = false
      setSubmitting(false)
    }
  }

  return (
    <>
      <section className="site-page-hero relative w-full overflow-visible pt-32 pb-12 md:pt-40 md:pb-16 lg:pt-44 lg:pb-20">
        <div className="site-page-hero-background -z-10">
          <Image src={pageBanner} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/80 sm:text-sm">
            <Link href="/home" className="transition-colors hover:text-white">
              Home
            </Link>
            <Icon icon="tabler:chevron-right" className="size-3.5 text-white/60" />
            <span aria-current="page" className="font-semibold text-white">
              Contact Us
            </span>
          </nav>

          <div className="grid gap-8 md:grid-cols-3 md:items-end">
            <div className="md:col-span-2">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-primary/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                <Icon icon="tabler:messages" className="size-4 text-primary" />
                Speak With Our Coatings Team
              </span>
              <h1 className="mb-2.5 text-4xl font-medium leading-[1.1] text-white sm:text-5xl lg:text-[68px]">
                Contact Goodfine
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Get product guidance, technical specifications, dealer information, and bulk supply support from our wood coating specialists.
              </p>
            </div>

            <p className="border-primary/50 border-l-2 py-1 pl-4 text-base leading-relaxed text-white/75 md:text-[20px]/[1.35em]">
              Partner with a reliable manufacturer for consistent quality, application support, and pan-India supply.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20" aria-label="Goodfine contact information">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {contactCards.map((card, index) => (
              <a
                key={card.title}
                href={card.href}
                target={card.title === 'Visit Us' ? '_blank' : undefined}
                rel={card.title === 'Visit Us' ? 'noopener noreferrer' : undefined}
                className="group border-default-200 flex min-h-44 items-start gap-4 rounded-2xl border bg-white p-6 shadow-[0_14px_40px_-28px_rgba(60,34,25,0.45)] transition-all duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_20px_45px_-24px_rgba(60,34,25,0.38)]"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span className="bg-primary/15 flex size-12 shrink-0 items-center justify-center rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon icon={card.icon} className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="text-default-500 block text-xs font-semibold tracking-[0.14em] uppercase">{card.title}</span>
                  <span className="text-default-950 mt-2 block text-lg font-bold break-words sm:text-xl">{card.value}</span>
                  <span className="text-default-600 mt-2 block text-sm leading-relaxed">{card.detail}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-default-200 bg-white shadow-[0_24px_70px_-40px_rgba(60,34,25,0.5)] lg:grid-cols-2">
            <div className="bg-default-50 p-6 sm:p-9 lg:p-10 xl:p-12">
              <div className="mb-6">
                <span className="text-primary text-sm font-semibold tracking-wide">LET&apos;S GET STARTED</span>
                <h2 className="text-default-950 mt-2 text-2xl font-semibold sm:text-3xl">Send a product enquiry</h2>
                <p className="text-default-600 mt-2 text-sm leading-relaxed">Share a few details and our coatings team will help you with pricing and product guidance.</p>
              </div>

              {submitted ? (
                <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-primary/30 bg-white p-8 text-center">
                  <span className="bg-primary/15 text-primary flex size-16 items-center justify-center rounded-full">
                    <Icon icon="tabler:circle-check" className="size-8" />
                  </span>
                  <h3 className="text-default-950 mt-5 text-2xl font-semibold">Thank you for contacting us</h3>
                  <p className="text-default-600 mt-2 max-w-sm text-sm leading-relaxed">Our team will review your requirements and get back to you shortly.</p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-default-300 px-5 py-3 text-sm font-semibold text-default-950 transition hover:border-primary hover:text-primary"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
                  <div className="hidden" aria-hidden="true">
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div>
                    <label htmlFor="contact-name" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Name<span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-mobile" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Mobile Number<span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[0-9]{10}"
                      minLength={10}
                      maxLength={10}
                      required
                      title="Enter exactly 10 digits."
                      className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                      placeholder="10-digit mobile number"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Email <span className="text-default-500">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                      placeholder="you@business.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-business-type" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Business Type<span className="text-primary">*</span>
                    </label>
                    <select
                      id="contact-business-type"
                      name="businessType"
                      required
                      defaultValue=""
                      className="border-default-300 text-default-950 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                    >
                      <option value="" disabled>
                        Select business type
                      </option>
                      {['Paint Shop / Retailer', 'Dealer', 'Distributor / Wholesaler', 'Furniture Manufacturer', 'Interior Contractor', 'Other'].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-location" className="text-default-800 mb-1.5 block text-sm font-medium">
                      City &amp; State<span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-location"
                      name="businessLocation"
                      type="text"
                      autoComplete="address-level2"
                      required
                      className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                      placeholder="Enter your business location"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-products" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Products Interested In<span className="text-primary">*</span>
                    </label>
                    <select
                      id="contact-products"
                      name="productsInterested"
                      required
                      defaultValue=""
                      className="border-default-300 text-default-950 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                    >
                      <option value="" disabled>
                        Select a product
                      </option>
                      {['Wood Coatings', 'PU Paint', 'NC Paint', 'Wood Stains', 'Wood Fillers', 'Packing Thinners', 'Complete Paint System'].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="text-default-800 mb-1.5 block text-sm font-medium">
                      Message <span className="text-default-500">(optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                      placeholder="Tell us a little about your requirements"
                    />
                  </div>

                  <p className="text-default-600 text-xs leading-relaxed sm:col-span-2">
                    By submitting this form, you authorize Goodfine and our technical advisory team to contact you regarding product enquiries, specifications, and wholesale pricing.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-primary text-default-950 hover:bg-default-950 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold transition-colors hover:text-white sm:col-span-2"
                  >
                    {submitting ? 'Sending...' : 'Send enquiry'}
                    <Icon icon="tabler:arrow-up-right" className="size-4" aria-hidden="true" />
                  </button>
                  {submitError && <p className="text-sm text-red-600 sm:col-span-2">{submitError}</p>}
                </form>
              )}
            </div>

            <div className="relative min-h-[520px] bg-[#efe7df] lg:min-h-[620px]">
              <iframe
                title="Goodfine location map"
                src="https://www.google.com/maps?q=B-122%2C%20Timber%20Market%2C%20Kirti%20Nagar%2C%20New%20Delhi%20110015&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
                allowFullScreen
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=B-122%2C+Timber+Market%2C+Kirti+Nagar%2C+New+Delhi+-+110015"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-default-950 shadow-lg transition hover:bg-primary"
              >
                <Icon icon="tabler:external-link" className="size-4" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
