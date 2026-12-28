'use client'

import iconDark from '@/assets/images/other/icon-dark.svg'
import logoLight from '@/assets/images/logo-main.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { submitMail } from '@/lib/mail-client'
import { FormEvent, useRef, useState } from 'react'

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [newsletterError, setNewsletterError] = useState('')
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false)
  const newsletterSubmissionLock = useRef(false)

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (newsletterSubmissionLock.current || !newsletterEmail) return
    newsletterSubmissionLock.current = true
    setNewsletterSubmitting(true)
    setNewsletterError('')
    try {
      const form = e.currentTarget
      const data = Object.fromEntries(new FormData(form).entries())
      await submitMail('newsletter', data)
      setSubscribed(true)
      setNewsletterEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    } catch (error) {
      setNewsletterError(error instanceof Error ? error.message : 'Unable to subscribe.')
    } finally {
      newsletterSubmissionLock.current = false
      setNewsletterSubmitting(false)
    }
  }

  const socialLinks = [
    { name: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/share/17uqDFjvwP/' },
    { name: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/goodfine__/' },
    { name: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: 'https://wa.me/918860880940?text=Hello%20Goodfine%2C%20I%20want%20to%20make%20a%20product%20enquiry.' },
  ]

  const companyLinks = [
    { label: 'Home', href: '/home' },
    { label: 'About', href: '/about' },
    { label: 'Category', href: '/products#categories' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
  ]

  const productLinks = [
    { label: 'All Products', href: '/products' },
    { label: 'Wood Stain Range', href: '/products/category/wood-stain' },
    { label: 'PU Coatings', href: '/products/category/pu-coating' },
    { label: 'NC Paints & Finishes', href: '/products/category/nc-paint' },
    { label: 'Wood Filler Solutions', href: '/products/category/wood-filler' },
    { label: 'Industrial Thinners', href: '/products/category/packing-thinner' },
    { label: 'Premium Wood Finish', href: '/products/premium-wood-finish' },
  ]

  return (
    <footer className="relative w-full overflow-hidden border-t border-[#dfd2c8] bg-white text-[#3c2219] selection:bg-primary selection:text-[#3c2219]">
      {/* Prominent Call to Action Banner */}
      <div className="border-b border-[#dfd2c8] bg-[#faf7f3] py-12 md:py-16">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-2xl text-center md:text-left">
              <span className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#f4ece4] text-[#3c2219] px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase">
                <span className="bg-primary size-2 rounded-full"></span>
                Craftsmanship &amp; Architectural Coatings
              </span>
              <h2 className="text-3xl font-medium tracking-tight text-[#3c2219] sm:text-4xl lg:text-5xl">
                Let&apos;s create a better wood finish.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6f564b] sm:text-lg">
                Connect with our coatings team for specialized formulations, sample trials, and bulk manufacturer supply.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3c2219] px-7.5 py-4 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#5a392b]"
              >
                <span>Request a Quote</span>
                <span className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                  <Image src={iconDark} alt="" className="size-4" />
                </span>
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-[#3c2219] px-7 py-4 text-base font-medium text-[#3c2219] transition-all duration-300 hover:bg-[#3c2219] hover:text-white"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              <Link href="/home" aria-label="Goodfine Home" className="inline-flex rounded-xl bg-white p-2 transition-transform duration-300 hover:scale-[1.02]">
                <Image src={logoLight} alt="Goodfine Wood Coatings" className="h-20 w-auto object-contain sm:h-24" priority />
              </Link>

              <p className="mt-6 text-sm leading-relaxed text-[#6f564b] sm:text-base">
                Goodfine is a trusted manufacturer of industrial-grade wood coatings, stains, thinners, and decorative surface solutions. Built for furniture makers, contractors, and interior craftsmen across India.
              </p>

              <div className="mt-6 space-y-2 text-xs text-[#6f564b] sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <Icon icon="tabler:shield-check" className="size-4.5 shrink-0 text-[#3c2219]" />
                  <span>Lab-Tested Formulations &amp; Batch Consistency</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icon icon="tabler:truck" className="size-4.5 shrink-0 text-[#3c2219]" />
                  <span>Pan-India Distribution &amp; Technical Support</span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <span className="mb-3 block text-xs font-semibold tracking-wider text-[#6f564b] uppercase">Follow &amp; Contact</span>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-11 items-center justify-center rounded-lg border border-[#d6c5ba] bg-[#faf7f3] text-[#3c2219] transition-all duration-300 hover:-translate-y-1 hover:border-[#3c2219]"
                  >
                    <Icon icon={social.icon} className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#3c2219] uppercase">Company</h3>
            <ul className="space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-block text-[#6f564b] transition-colors duration-200 hover:text-[#3c2219]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-[#3c2219] uppercase">Products</h3>
            <ul className="space-y-3 text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-block text-[#6f564b] transition-colors duration-200 hover:text-[#3c2219]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Newsletter Column */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-wider text-[#3c2219] uppercase">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="tel:+918860880940" className="flex items-start gap-2.5 text-[#6f564b] transition-colors duration-200 hover:text-[#3c2219]">
                    <Icon icon="tabler:phone" className="mt-0.5 size-4 shrink-0" />
                    <span>+91 8860880940</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@goodfine.in" className="flex items-start gap-2.5 break-all text-[#6f564b] transition-colors duration-200 hover:text-[#3c2219]">
                    <Icon icon="tabler:mail" className="mt-0.5 size-4 shrink-0" />
                    <span>info@goodfine.in</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=B-122%2C+Timber+Market%2C+Kirti+Nagar%2C+New+Delhi+-+110015"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-[#6f564b] transition-colors duration-200 hover:text-[#3c2219]"
                  >
                    <Icon icon="tabler:map-pin" className="mt-0.5 size-4 shrink-0" />
                    <span>B-122, Timber Market, Kirti Nagar, New Delhi - 110015</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold tracking-wider text-[#3c2219] uppercase">Join Our Trade Updates</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6f564b]">
                Receive new shade launches, technical specifications, and wood finishing guides.
              </p>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#d6c5ba] bg-[#faf7f3] p-3 text-xs text-[#3c2219]">
                  <Icon icon="tabler:circle-check" className="size-4 shrink-0 text-[#3c2219]" />
                  <span>Thank you for subscribing to Goodfine updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex">
                  <div className="hidden" aria-hidden="true">
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex h-11 w-full items-center rounded-s-lg border border-[#d6c5ba] bg-[#faf7f3] px-3.5 py-2 text-xs text-[#3c2219] placeholder:text-[#967d71] transition-colors focus:border-[#3c2219]"
                  />
                  <button
                    type="submit"
                    disabled={newsletterSubmitting}
                    className="inline-flex shrink-0 items-center justify-center rounded-e-lg bg-[#3c2219] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#5a392b]"
                  >
                    {newsletterSubmitting ? 'Sending' : 'Subscribe'}
                  </button>
                </form>
              )}
              {newsletterError && <p className="mt-2 text-xs text-red-600">{newsletterError}</p>}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#dfd2c8] pt-8 text-xs text-[#6f564b] sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Goodfine. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span>Managed with Excellence by <Link href="https://www.brandbanalo.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#3c2219]">Brandbanalo</Link></span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#3c2219]">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="transition-colors hover:text-[#3c2219]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
