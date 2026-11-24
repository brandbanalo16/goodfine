'use client'

import iconDark from '@/assets/images/other/icon-dark.svg'
import logoLight from '@/assets/images/logo-main.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, useState } from 'react'

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail) return
    setSubscribed(true)
    setTimeout(() => {
      setNewsletterEmail('')
      setSubscribed(false)
    }, 4000)
  }

  const socialLinks = [
    { name: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://facebook.com' },
    { name: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://instagram.com' },
    { name: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://linkedin.com' },
    { name: 'YouTube', icon: 'tabler:brand-youtube', href: 'https://youtube.com' },
    { name: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: 'https://wa.me/' },
  ]

  const companyLinks = [
    { label: 'About Goodfine', href: '/about' },
    { label: 'Our Philosophy', href: '/about#mission' },
    { label: 'Articles & Insights', href: '/blog' },
    { label: 'Customer Reviews', href: '/reviews' },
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

  const supportLinks = [
    { label: 'Request a Quote', href: '/contact' },
    { label: 'Technical Documentation', href: '/contact' },
    { label: 'Bulk & Dealer Enquiries', href: '/products#categories' },
    { label: 'Help & FAQs', href: '/faqs' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
  ]

  return (
    <footer className="bg-default-950 text-default-100 relative w-full overflow-hidden border-t border-default-700/60 selection:bg-primary selection:text-default-950">
      {/* Prominent Call to Action Banner */}
      <div className="border-b border-default-700/60 bg-black/15 py-12 md:py-16">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-2xl text-center md:text-left">
              <span className="bg-primary/15 text-primary mb-3.5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase">
                <span className="bg-primary size-2 rounded-full"></span>
                Craftsmanship &amp; Architectural Coatings
              </span>
              <h2 className="text-default-50 text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s create a better wood finish.
              </h2>
              <p className="text-default-300 mt-3 text-base leading-relaxed sm:text-lg">
                Connect with our coatings team for specialized formulations, sample trials, and bulk manufacturer supply.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                href="/contact"
                className="group bg-primary text-default-950 hover:bg-default-50 inline-flex items-center justify-center gap-2.5 rounded-full px-7.5 py-4 text-base font-semibold shadow-md transition-all duration-300"
              >
                <span>Request a Quote</span>
                <span className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                  <Image src={iconDark} alt="" className="size-4" />
                </span>
              </Link>

              <Link
                href="/products"
                className="border-default-700 text-default-100 hover:border-primary hover:text-primary hover:bg-default-800/50 inline-flex items-center justify-center rounded-full border px-7 py-4 text-base font-medium transition-all duration-300"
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
              <Link href="/home" aria-label="Goodfine Home" className="inline-flex rounded-xl bg-white p-3 shadow-md transition-transform duration-300 hover:scale-[1.02]">
                <Image src={logoLight} alt="Goodfine Wood Coatings" className="h-10 w-auto object-contain" priority />
              </Link>

              <p className="text-default-300 mt-6 text-sm leading-relaxed sm:text-base">
                Goodfine is a trusted manufacturer of industrial-grade wood coatings, stains, thinners, and decorative surface solutions. Built for furniture makers, contractors, and interior craftsmen across India.
              </p>

              <div className="text-default-400 mt-6 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <Icon icon="tabler:shield-check" className="text-primary size-4.5 shrink-0" />
                  <span>Lab-Tested Formulations &amp; Batch Consistency</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icon icon="tabler:truck" className="text-primary size-4.5 shrink-0" />
                  <span>Pan-India Distribution &amp; Technical Support</span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <span className="text-default-400 mb-3 block text-xs font-semibold tracking-wider uppercase">Follow &amp; Contact</span>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="border-default-700 text-primary hover:bg-default-700 flex size-11 items-center justify-center rounded-lg border bg-transparent transition-all duration-300 hover:-translate-y-1 hover:border-primary"
                  >
                    <Icon icon={social.icon} className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-default-50 text-sm font-semibold tracking-wider uppercase">Company</h3>
            <ul className="space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-default-300 hover:text-primary inline-block transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-default-50 text-sm font-semibold tracking-wider uppercase">Products</h3>
            <ul className="space-y-3 text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-default-300 hover:text-primary inline-block transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Newsletter Column */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="text-default-50 text-sm font-semibold tracking-wider uppercase">Support</h3>
              <ul className="space-y-3 text-sm">
                {supportLinks.slice(0, 4).map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-default-300 hover:text-primary inline-block transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <h4 className="text-default-50 text-xs font-semibold tracking-wider uppercase">Join Our Trade Updates</h4>
              <p className="text-default-400 mt-1.5 text-xs leading-relaxed">
                Receive new shade launches, technical specifications, and wood finishing guides.
              </p>

              {subscribed ? (
                <div className="border-primary/50 bg-primary/10 mt-3 flex items-center gap-2 rounded-lg border p-3 text-xs text-white">
                  <Icon icon="tabler:circle-check" className="text-primary size-4 shrink-0" />
                  <span>Thank you for subscribing to Goodfine updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="bg-default-700 border-default-700 text-default-50 placeholder:text-default-400 focus:border-primary flex h-11 w-full items-center rounded-s-lg border px-3.5 py-2 text-xs transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-primary text-default-950 hover:bg-default-50 inline-flex items-center justify-center rounded-e-lg px-4 py-2 text-xs font-semibold transition-all duration-300 shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="border-default-700/60 text-default-400 mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Goodfine. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span>Managed with Excellence by <Link href="https://www.brandbanalo.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Brandbanalo</Link></span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-primary transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/faqs" className="hover:text-primary transition-colors">
              FAQs
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
