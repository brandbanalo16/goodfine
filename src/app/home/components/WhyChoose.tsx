'use client'

import runningImage from '@/assets/images/other/running.png'
import { Icon } from '@iconify/react'
import { submitMail } from '@/lib/mail-client'
import { FormEvent, useRef, useState } from 'react'

const productUsps = [
  {
    title: 'PU & NC Paint Formulations',
    description: 'High-performance polyurethane topcoats and fast-curing nitrocellulose sealers for interior woodwork and furniture.',
    icon: 'tabler:shield-check',
  },
  {
    title: 'Wood Stains, Fillers & Thinners',
    description: 'Engineered retarder thinners, natural timber stains, and grain fillers designed for blush-free, smooth spray application.',
    icon: 'tabler:color-swatch',
  },
]

const productSpecifications = [
  { label: 'Core Products', value: 'Wood Coatings, PU Paint, NC Paint, Thinners' },
  { label: 'Surface Preparation', value: 'Wood Stains, Fillers, Sanding Sealers' },
  { label: 'Packaging Options', value: '500ml, 1 Litre, 4 Litre, 20L Drums' },
  { label: 'Supply Model', value: 'Direct Manufacturer & Bulk Distributor' },
]


const WhyChoose = () => {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const submissionLock = useRef(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submissionLock.current) return
    submissionLock.current = true
    setSubmitting(true)
    setError('')
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      await submitMail('contact', data)
      setSubmitted(true)
      form.reset()
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to send your enquiry.')
    } finally {
      submissionLock.current = false
      setSubmitting(false)
    }
  }

  return (
    <section className="site-layout-full-width relative w-full overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-6 md:py-16 lg:px-10 lg:py-20" style={{ backgroundImage: `linear-gradient(#3c2219b3, #3c2219b3), url(${runningImage.src})` }}>
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="bg-default-950 grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <div className="p-6 text-white sm:p-9 lg:p-10 xl:p-12">
            <div className="bg-primary/20 text-white mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              Direct Paint Manufacturer
            </div>
            <h2 className="text-default-50 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              Engineered Wood Paints &amp; Coatings for <span className="text-primary">Commercial Finishes.</span>
            </h2>
            <p className="text-default-300 mt-3 max-w-xl text-base leading-relaxed">
              Partner with a reliable wood paint supplier providing high-grade Wood Coatings, PU Paint, NC Paints, Wood Stains, and Thinners tailored for production efficiency and durable beauty.
            </p>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {productUsps.map((usp) => (
                <li key={usp.title} className="flex gap-3">
                  <span className="bg-primary/15 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                    <Icon icon={usp.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-default-50 font-semibold">{usp.title}</h3>
                    <p className="text-default-300 mt-1 text-sm leading-relaxed">{usp.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-default-700 mt-8 border-t pt-6">
              <h3 className="text-default-50 text-lg font-semibold">Product specifications</h3>
              <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {productSpecifications.map((specification) => (
                  <div key={specification.label}>
                    <dt className="text-default-400 text-xs font-medium tracking-wide uppercase">{specification.label}</dt>
                    <dd className="text-default-100 mt-1 text-sm">{specification.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="bg-default-50 p-6 sm:p-9 lg:p-10 xl:p-12">
            <div className="mb-6">
              <span className="text-primary text-sm font-semibold tracking-wide">LET’S GET STARTED</span>
              <h2 className="text-default-950 mt-2 text-2xl font-semibold sm:text-3xl">{submitted ? 'Thank you for contacting us' : 'Send a product enquiry'}</h2>
              <p className="text-default-600 mt-2 text-sm leading-relaxed">{submitted ? 'Our team will review your requirements and get back to you shortly.' : 'Share a few details and our coatings team will help you with pricing and product guidance.'}</p>
            </div>

            {!submitted && <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div className="hidden" aria-hidden="true">
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="appointment-name" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Name<span className="text-primary">*</span>
                </label>
                <input
                  id="appointment-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="appointment-mobile" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Mobile Number<span className="text-primary">*</span>
                </label>
                <input
                  id="appointment-mobile"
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
                <label htmlFor="appointment-email" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Email <span className="text-default-500">(optional)</span>
                </label>
                <input
                  id="appointment-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                  placeholder="you@business.com"
                />
              </div>

              <div>
                <label htmlFor="business-type" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Business Type<span className="text-primary">*</span>
                </label>
                <select id="business-type" name="businessType" required defaultValue="" className="border-default-300 text-default-950 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none">
                  <option value="" disabled>
                    Select business type
                  </option>
                  {['Paint Shop / Retailer', 'Dealer', 'Distributor / Wholesaler', 'Furniture Manufacturer', 'Other'].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="business-location" className="text-default-800 mb-1.5 block text-sm font-medium">
                  City &amp; State<span className="text-primary">*</span>
                </label>
                <input
                  id="business-location"
                  name="businessLocation"
                  type="text"
                  autoComplete="address-level2"
                  required
                  className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                  placeholder="Enter your business location"
                />
              </div>

              <div>
                <label htmlFor="products-interested" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Products Interested In<span className="text-primary">*</span>
                </label>
                <select id="products-interested" name="productsInterested" required defaultValue="" className="border-default-300 text-default-950 focus:border-primary w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none">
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
                <label htmlFor="appointment-message" className="text-default-800 mb-1.5 block text-sm font-medium">
                  Message <span className="text-default-500">(optional)</span>
                </label>
                <textarea
                  id="appointment-message"
                  name="message"
                  rows={3}
                  className="border-default-300 text-default-950 placeholder:text-default-400 focus:border-primary w-full resize-y rounded-lg border bg-white px-4 py-3 text-sm outline-none"
                  placeholder="Tell us a little about your requirements"
                />
              </div>

              <p className="text-default-600 text-xs leading-relaxed sm:col-span-2">
                By submitting this form, you authorize Goodfine and our technical advisory team to contact you regarding product inquiries, technical specifications, and wholesale pricing. View our{' '}
                <a href="/privacy-policy" className="text-default-950 underline underline-offset-2">
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a href="/terms-conditions" className="text-default-950 underline underline-offset-2">
                  Terms &amp; Conditions
                </a>
                .
              </p>

              <button type="submit" disabled={submitting} className="bg-primary text-default-950 hover:bg-default-950 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold transition-colors hover:text-white sm:col-span-2">
                {submitting ? 'Sending...' : 'Send enquiry'}
                <Icon icon="tabler:arrow-up-right" className="size-4" aria-hidden="true" />
              </button>
              {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
            </form>}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
