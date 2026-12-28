'use client'

import { ProductCategory } from '@/app/products/product-categories'
import { CatalogCategory, CatalogProduct } from '@/app/products/product-data'
import { getProductGallery } from '@/app/products/product-gallery'
import WhyChoose from '@/app/home/components/WhyChoose'
import pageBanner from '@/assets/images/bg/page-banner.png'
import woodVisual1 from '@/assets/images/collections/color-1.webp'
import woodVisual2 from '@/assets/images/collections/color-2.webp'
import woodVisual3 from '@/assets/images/collections/color-3.webp'
import woodVisual4 from '@/assets/images/collections/color-4.webp'
import woodVisual5 from '@/assets/images/collections/color-5.webp'
import woodVisual6 from '@/assets/images/collections/color-6.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { submitMail } from '@/lib/mail-client'
import { FormEvent, useMemo, useRef, useState } from 'react'

type ProductDetailViewProps = {
  category: CatalogCategory
  product: CatalogProduct
  categoryVisual: ProductCategory
}

export default function ProductDetailView({ category, product, categoryVisual }: ProductDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.slug)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const formSubmissionLock = useRef(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  // Inquiry form states
  const [clientName, setClientName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  // Gallery
  const gallery = useMemo(() => {
    return getProductGallery(category.slug, product.slug, categoryVisual.image, product.product_name)
  }, [category.slug, product.slug, categoryVisual.image, product.product_name])

  // Parse long-form sections safely
  const parsedSections = useMemo(() => {
    const rawSections = product.long_form_website_content.split(/\n(?=## )/)
    const findSection = (titleKeyword: string) => {
      const match = rawSections.find((s) => s.toLowerCase().includes(titleKeyword.toLowerCase()))
      if (!match) return ''
      return match.split('\n').slice(1).join('\n').trim()
    }

    return {
      overview: findSection('## Product Overview') || product.what_it_is,
      whatIs: findSection('## What Is ') || product.what_it_is,
      expectedResult:
        typeof product.expected_application_result === 'string'
          ? product.expected_application_result
          : product.expected_application_result?.description || findSection('## Expected Application Result'),
      resultFactors: findSection('## Factors That Influence'),
      surfacePrep: findSection('## Surface Preparation'),
      storage: findSection('## Storage and Handling'),
      safety: findSection('## Safety and Responsible Use'),
      qualityChecks: findSection('## Quality Checks Before Full Application'),
      selection: findSection('## How to Select the Right Product'),
      b2b: findSection('## Buying Considerations for B2B Customers'),
    }
  }, [product])

  // Parse FAQs
  const faqs = useMemo(() => {
    const rawSource = product.source_data as Record<string, any> | undefined
    const fromSource = rawSource?.faqs || rawSource?.faq
    if (fromSource && Array.isArray(fromSource) && fromSource.length > 0) {
      return fromSource as { question: string; answer: string }[]
    }
    // Fallback FAQs from content
    return [
      {
        question: `What is ${product.product_name} used for?`,
        answer: `${product.product_name} is designed for ${product.uses.slice(0, 4).join(', ')}. It delivers professional-grade finishing for compatible timber, furniture, and interior woodwork.`,
      },
      {
        question: `How do I ensure optimal application of ${product.product_name}?`,
        answer: `Ensure the surface is thoroughly sanded, cleaned of all dust and grease, and test on a small wood sample before proceeding with full project coating. Follow recommended drying times.`,
      },
      {
        question: `Is this product suitable for commercial and bulk purchase?`,
        answer: `Yes. Goodfine caters to furniture manufacturers, wood artisans, interior contractors, and dealers with flexible supply quantities and reliable quality consistency.`,
      },
      {
        question: `What finishing coats are compatible with ${product.product_name}?`,
        answer: `Compatibility depends on the underlying system. Refer to the product technical datasheet or consult Goodfine technical support to confirm recommended primers, sealers, and topcoats.`,
      },
    ]
  }, [product])

  // Variants in this category
  const categoryVariants = category.products

  // Pack sizes
  const availablePackSizes = ['500 ml', '1 Litre', '20 Litre Drum']

  // Handle inquiry submit
  const handleInquirySubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formSubmissionLock.current) return
    formSubmissionLock.current = true
    setFormSubmitting(true)
    setFormError('')
    const form = e.currentTarget
    const summary = [
      `Enquiry for: ${product.product_name} (${category.category_name})`,
      `Selected Shade/Variant: ${selectedVariant}`,
      `Name: ${clientName}`,
      `Company: ${companyName || 'Not specified'}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Message: ${message || 'Please provide quotation and technical details.'}`,
    ].join('\n')

    try {
      const honeypot = new FormData(form).get('website')
      await submitMail('product', {
        name: clientName,
        company: companyName || 'Not specified',
        phone,
        email,
        productName: `${product.product_name} (${category.category_name})`,
        selectedVariant,
        message: message || 'Please provide quotation and technical details.',
        website: typeof honeypot === 'string' ? honeypot : '',
      })

      const whatsappUrl = `https://wa.me/918860880940?text=${encodeURIComponent(summary)}`
      window.open(whatsappUrl, '_blank')
      setFormSubmitted(true)
      form.reset()
      setClientName('')
      setCompanyName('')
      setPhone('')
      setEmail('')
      setMessage('')
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to send your enquiry.')
    } finally {
      formSubmissionLock.current = false
      setFormSubmitting(false)
    }
  }

  const scrollToInquiry = () => {
    const el = document.getElementById('enquire-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="product-detail-experience bg-[#faf6f0] text-default-900 min-h-screen">
      {/* Page Hero Banner (Same as About Us / inner pages) */}
      <section className="site-page-hero relative w-full overflow-visible pt-32 pb-12 md:pt-40 md:pb-16 lg:pt-44 lg:pb-20">
        <div className="site-page-hero-background -z-10">
          <Image src={pageBanner} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/80">
            <Link href="/home" className="transition-colors hover:text-white">
              Home
            </Link>
            <Icon icon="tabler:chevron-right" className="size-3.5" aria-hidden="true" />
            <Link href="/products" className="transition-colors hover:text-white">
              Products
            </Link>
            <Icon icon="tabler:chevron-right" className="size-3.5" aria-hidden="true" />
            <span className="text-white/80">{category.category_name}</span>
            <Icon icon="tabler:chevron-right" className="size-3.5" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-white">
              {product.product_name}
            </span>
          </nav>

          <div className="grid gap-6 md:grid-cols-3 md:items-end">
            <div className="md:col-span-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm mb-3">
                <Icon icon="tabler:home-star" className="text-primary size-4" />
                Goodfine · {category.category_name}
              </p>
              <h1 className="text-white text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl font-serif">
                {product.product_name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-white/85">
                {product.what_it_is}
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                <Icon icon="tabler:circle-check" className="size-4 text-primary" />
                Verified Industrial Grade
              </span>
              <button
                type="button"
                onClick={scrollToInquiry}
                className="bg-primary text-default-950 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold shadow-md transition hover:bg-white"
              >
                <Icon icon="tabler:messages" className="size-4" />
                Quick Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TOP OVERVIEW (INDUSTRIAL / E-COMMERCE SHOWCASE) */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e2d5c5] bg-white shadow-[0_12px_40px_-20px_rgba(60,34,25,0.12)]">
              <Image
                src={gallery[0]?.src || categoryVisual.image}
                alt={gallery[0]?.alt || product.product_name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center transition-all duration-500"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/95 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider text-default-900 shadow-sm border border-[#e8ddd0]">
                  {category.category_name}
                </span>
                <span className="rounded-full bg-primary text-white px-3 py-1 text-xs font-bold shadow-sm">
                  Industrial Grade
                </span>
              </div>
            </div>

            {/* Quality Note */}
            <div className="rounded-xl border border-[#e6d8c8] bg-[#f5ede2] p-4 text-xs text-default-600 flex items-center gap-3">
              <Icon icon="tabler:shield-check" className="size-6 text-primary shrink-0" />
              <span>
                Manufactured by Goodfine under stringent wood finishing standards. Formulated for uniform grain penetration, longevity, and professional workshop compatibility.
              </span>
            </div>
          </div>

          {/* Right Column: Product Overview & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Product Type & Badge */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  {category.category_name}
                </span>
                <span className="text-default-300">•</span>
                <span className="text-xs font-medium text-default-500">SKU: GF-{product.slug.toUpperCase()}</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-default-950 font-serif leading-[1.15]">
                {product.product_name}
              </h1>

              {/* Sub-label */}
              <p className="mt-2 text-base sm:text-lg font-medium text-default-700">
                {product.product_type}
              </p>

              {/* Rating / Endorsement Bar */}
              <div className="mt-3 flex items-center gap-2 text-sm">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Icon key={i} icon="tabler:star-filled" className="size-4" />
                  ))}
                </div>
                <span className="font-semibold text-default-900">5.0</span>
                <span className="text-default-400">|</span>
                <span className="text-default-600">Trusted by 200+ Wood Workshops & Contractors</span>
              </div>

              {/* Short Description */}
              <p className="mt-4 text-base leading-relaxed text-default-700 border-l-2 border-primary/40 pl-4 py-0.5 bg-white/40 rounded-r-lg">
                {product.what_it_is}
              </p>

              {/* Key Highlights Bullet Points */}
              <div className="mt-6">
                <h3 className="text-xs font-bold tracking-wider text-default-500 uppercase mb-3">Key Highlights</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-default-800">
                      <Icon icon="tabler:check" className="size-4.5 text-primary mt-0.5 shrink-0 stroke-[2.5]" />
                      <span className="capitalize">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Available Variants / Shades (Category Products Switcher) */}
              {categoryVariants.length > 1 && (
                <div className="mt-6 pt-5 border-t border-[#e8ddd0]">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-default-600">
                      Available Shades & Variants ({categoryVariants.length})
                    </span>
                    <span className="text-xs text-primary font-medium">Click to view product</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categoryVariants.map((item) => {
                      const isActive = item.slug === product.slug
                      return (
                        <Link
                          key={item.slug}
                          href={`/products/category/${category.slug}/${item.slug}`}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all flex items-center gap-1.5 ${isActive
                            ? 'bg-default-950 text-white shadow-sm ring-2 ring-primary/40'
                            : 'bg-white border border-[#e2d5c5] text-default-700 hover:border-primary hover:text-primary hover:bg-[#fffcf7]'
                            }`}
                        >
                          <span
                            className={`size-2 rounded-full ${isActive ? 'bg-primary' : 'bg-default-300'
                              }`}
                          />
                          {item.product_name.replace(category.category_name, '').trim() || item.product_name}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="mt-8 pt-6 border-t border-[#e8ddd0] space-y-4">
                <div className="text-xs text-default-500">
                  Direct manufacturer wholesale & trade pricing available on enquiry.
                </div>

                {/* Primary CTA Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={scrollToInquiry}
                    className="flex items-center justify-center gap-2.5 rounded-xl bg-default-950 px-6 py-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary hover:shadow-lg active:scale-[0.98]"
                  >
                    <Icon icon="tabler:file-invoice" className="size-5" />
                    Request a Quote
                  </button>

                  <button
                    type="button"
                    onClick={scrollToInquiry}
                    className="flex items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-transparent px-6 py-4 text-sm font-semibold text-primary shadow-sm transition-all hover:bg-primary hover:text-white active:scale-[0.98]"
                  >
                    <Icon icon="tabler:messages" className="size-5" />
                    Enquire Now
                  </button>
                </div>
              </div>

              {/* Delivery / Assurance features */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#e8ddd0] pt-4 text-center text-xs text-default-600">
                <div className="flex flex-col items-center gap-1">
                  <Icon icon="tabler:truck" className="size-5 text-primary" />
                  <span>Pan-India Supply</span>
                </div>
                <div className="flex flex-col items-center gap-1 border-x border-[#e8ddd0]">
                  <Icon icon="tabler:award" className="size-5 text-primary" />
                  <span>Industrial Quality</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Icon icon="tabler:phone-call" className="size-5 text-primary" />
                  <span>Technical Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL PRODUCT DESCRIPTION */}
      <section className="border-y border-[#e8ddd0] bg-white py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              In-Depth Information
            </div>
            <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Full Product Description &amp; <span className="text-primary">Engineering.</span>
            </h2>
            <p className="mt-4 text-default-600 leading-relaxed text-base sm:text-lg">
              Comprehensive specifications, grain aesthetics, performance characteristics, and compatibility guidelines.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-6 text-default-700 leading-relaxed text-base">
              <div>
                <h3 className="text-xl font-semibold text-default-950 font-serif mb-2">Detailed Introduction</h3>
                <p>{parsedSections.overview}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-default-950 font-serif mb-2">Finish & Visual Appearance</h3>
                <p>{parsedSections.whatIs}</p>
                {parsedSections.expectedResult && (
                  <p className="mt-3 rounded-xl border border-[#ebdcc9] bg-[#fcf9f4] p-4 text-sm text-default-800">
                    <strong className="text-default-950 font-semibold block mb-1">Expected Visual Depth:</strong>
                    {parsedSections.expectedResult}
                  </p>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold text-default-950 font-serif mb-2">Performance & Quality Information</h3>
                <p>
                  Goodfine wood coatings and auxiliary finishing products are manufactured using rigorous formulation parameters to ensure stable tone, smooth application, and reliable batch-to-batch consistency.
                </p>
                {parsedSections.resultFactors && <p className="mt-3">{parsedSections.resultFactors}</p>}
              </div>

              <div>
                <h3 className="text-xl font-semibold text-default-950 font-serif mb-2">Compatibility & Substrate Guidelines</h3>
                <p>{parsedSections.surfacePrep}</p>
              </div>
            </div>

            {/* Quick Specs Sidebar Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#e2d5c5] bg-[#fbf6ef] p-6 sm:p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-default-950 font-serif border-b border-[#e5d6c4] pb-3 flex items-center justify-between">
                  <span>Product Specifications</span>
                  <Icon icon="tabler:file-text" className="size-5 text-primary" />
                </h3>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Category</dt>
                    <dd className="font-semibold text-default-900">{category.category_name}</dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Product Name</dt>
                    <dd className="font-semibold text-default-900">{product.product_name}</dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Form / Tone</dt>
                    <dd className="font-semibold text-default-900 text-right max-w-[220px]">{product.product_type}</dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Standard Pack Sizes</dt>
                    <dd className="font-semibold text-default-900">500ml, 1L, 20L</dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Application Method</dt>
                    <dd className="font-semibold text-default-900">Spray / Brush / Rag / Wipe</dd>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#ebdcc9]">
                    <dt className="text-default-500 font-medium">Manufacturer</dt>
                    <dd className="font-semibold text-default-900">Goodfine (India)</dd>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <dt className="text-default-500 font-medium">Recommended Clear Coat</dt>
                    <dd className="font-semibold text-default-900">PU / Melamine / NC</dd>
                  </div>
                </dl>

                <div className="mt-6 rounded-xl bg-white p-4 border border-[#ebdcc9] text-xs text-default-600">
                  <div className="flex items-center gap-2 font-semibold text-default-900 mb-1">
                    <Icon icon="tabler:info-circle" className="size-4 text-primary" />
                    <span>Technical Data Sheet Available</span>
                  </div>
                  Request certified TDS, MSDS, and lab certificates directly through our quote form.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* SECTION 4.1 – KEY BENEFITS */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
            <Icon icon="tabler:sparkles" className="text-primary size-4" />
            Why Choose This Product
          </div>
          <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Key Advantages &amp; <span className="text-primary">Benefits.</span>
          </h2>
          <p className="mt-4 text-default-600 text-base sm:text-lg">
            Engineered to elevate craftsmanship, ensure durability, and deliver dependable aesthetic appeal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {product.benefits.map((benefit, idx) => {
            const icons = ['tabler:palette', 'tabler:sparkles', 'tabler:shield-check', 'tabler:award', 'tabler:droplet', 'tabler:leaf']
            const icon = icons[idx % icons.length]
            return (
              <div
                key={idx}
                className="group rounded-2xl border border-[#e2d5c5] bg-white p-6 shadow-[0_4px_20px_-10px_rgba(60,34,25,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_12px_30px_-15px_rgba(60,34,25,0.15)]"
              >
                <div className="size-12 rounded-xl bg-[#f7efe4] text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon icon={icon} className="size-6" />
                </div>
                <h3 className="text-lg font-semibold text-default-950 capitalize">{benefit}</h3>
                <p className="mt-2 text-sm text-default-600 leading-relaxed">
                  Carefully formulated to provide reliable outcomes for {benefit.toLowerCase()} in fine wood finishing setups.
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* SECTION 4.2 – APPLICATIONS & USES */}
      <section className="border-t border-[#e8ddd0] bg-[#f5ede2] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
                <Icon icon="tabler:sparkles" className="text-primary size-4" />
                Where It Fits
              </div>
              <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Applications &amp; <span className="text-primary">Uses.</span>
              </h2>
              <p className="mt-4 text-default-600 max-w-xl text-base sm:text-lg">
                Ideal for architectural woodwork, interior fittings, bespoke furniture, and decorative wooden structures.
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-default-500">
              {product.uses.length} Primary Application Areas
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {product.uses.map((use, idx) => {
              const useIcons = ['tabler:armchair', 'tabler:door', 'tabler:layout-board-split', 'tabler:table', 'tabler:home', 'tabler:frame', 'tabler:building-factory', 'tabler:tools']
              const icon = useIcons[idx % useIcons.length]
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#ded1c0] bg-white p-5 text-center flex flex-col items-center justify-center shadow-sm hover:border-primary transition-all group"
                >
                  <div className="size-14 rounded-full bg-[#fbf6ef] text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon icon={icon} className="size-7" />
                  </div>
                  <h3 className="font-semibold text-default-950 text-sm capitalize">{use}</h3>
                  <span className="text-[11px] text-default-500 mt-1">Recommended</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4.3 – WHERE TO USE THIS PRODUCT (SURFACES & INDUSTRIES) */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="max-w-3xl mb-12">
          <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
            <Icon icon="tabler:sparkles" className="text-primary size-4" />
            Target Sectors &amp; Surfaces
          </div>
          <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Where to Use <span className="text-primary">This Product.</span>
          </h2>
          <p className="mt-4 text-default-600 text-base sm:text-lg">
            Identify suitable substrates, project profiles, and production environments for {product.product_name}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Suitable Surfaces */}
          <div className="rounded-2xl border border-[#e2d5c5] bg-white p-6 sm:p-8">
            <div className="size-10 rounded-xl bg-[#f7efe4] text-primary flex items-center justify-center mb-4">
              <Icon icon="tabler:tree" className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-default-950 font-serif">Suitable Substrates</h3>
            <ul className="mt-4 space-y-2 text-sm text-default-700">
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Natural Solid Hardwoods & Softwoods
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Veneered Boards & Plywood Panelling
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                MDF & Engineered Wood (where sealed)
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Bespoke Joinery & Millwork
              </li>
            </ul>
          </div>

          {/* Card 2: Industries & Users */}
          <div className="rounded-2xl border border-[#e2d5c5] bg-white p-6 sm:p-8">
            <div className="size-10 rounded-xl bg-[#f7efe4] text-primary flex items-center justify-center mb-4">
              <Icon icon="tabler:building-factory-2" className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-default-950 font-serif">Industries & Crafts</h3>
            <ul className="mt-4 space-y-2 text-sm text-default-700">
              {product.target_audience.slice(0, 4).map((audience, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Icon icon="tabler:check" className="size-4 text-primary" />
                  {audience}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Environments & Projects */}
          <div className="rounded-2xl border border-[#e2d5c5] bg-white p-6 sm:p-8">
            <div className="size-10 rounded-xl bg-[#f7efe4] text-primary flex items-center justify-center mb-4">
              <Icon icon="tabler:home-star" className="size-5" />
            </div>
            <h3 className="text-lg font-semibold text-default-950 font-serif">Project Types</h3>
            <ul className="mt-4 space-y-2 text-sm text-default-700">
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Luxury Residential Interiors
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Commercial Hospitality & Hotel Fitouts
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Retail Display Fixtures & Showrooms
              </li>
              <li className="flex items-center gap-2">
                <Icon icon="tabler:check" className="size-4 text-primary" />
                Custom Cabinetry & Handcrafted Tables
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 4.4 – HOW TO USE / APPLICATION PROCESS */}
      <section className="border-t border-[#e8ddd0] bg-white py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              Application Guide
            </div>
            <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              How to Apply <span className="text-primary">{product.product_name}.</span>
            </h2>
            <p className="mt-4 text-default-600 text-base sm:text-lg">
              Follow these recommended craftsman steps for flawless adhesion, grain enhancement, and lasting protection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {(product.application_process.length > 0
              ? product.application_process
              : [
                'Prepare and sand the wooden substrate along the wood grain.',
                'Wipe clean all dust, oil, and loose wood particles.',
                'Test application on a representative scrap piece to verify shade.',
                'Apply evenly using recommended spray or wiping tools.',
                'Allow required drying time before applying protective clear topcoat.',
              ]
            ).map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col items-start rounded-2xl border border-[#ded1c0] bg-[#faf6f0] p-6 shadow-sm"
              >
                <div className="flex items-center justify-between w-full mb-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary font-bold text-white text-sm">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-default-400">Step</span>
                </div>
                <h3 className="font-semibold text-default-950 text-base mb-2">
                  {idx === 0
                    ? 'Surface Preparation'
                    : idx === 1
                      ? 'Surface Cleaning'
                      : idx === 2
                        ? 'Shade & Sample Test'
                        : idx === 3
                          ? 'Uniform Application'
                          : 'Drying & Topcoating'}
                </h3>
                <p className="text-sm text-default-600 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          {/* Practical Tips */}
          <div className="mt-12 rounded-2xl border border-[#e2d5c5] bg-[#fdfaf5] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Icon icon="tabler:bulb" className="size-6" />
              </div>
              <div>
                <h4 className="font-semibold text-default-950 text-base">Professional Craftsman Advice</h4>
                <p className="text-sm text-default-600 mt-1">
                  Always test stains and coatings on an offcut of the actual timber batch being used. Variations in wood species, moisture content, and sanding grit directly influence final shade intensity.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={scrollToInquiry}
              className="shrink-0 rounded-xl bg-default-950 px-5 py-3 text-xs font-semibold text-white hover:bg-primary transition-colors"
            >
              Ask Our Technical Experts
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              Need Help?
            </div>
            <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Frequently Asked <span className="text-primary">Questions.</span>
            </h2>
            <p className="mt-4 text-default-600 text-base sm:text-lg leading-relaxed">
              Find clear answers regarding application methods, substrate compatibility, packaging, and commercial wholesale orders.
            </p>

            <div className="mt-8 rounded-2xl border border-[#ded1c0] bg-white p-6 shadow-sm">
              <h4 className="font-semibold text-default-950 text-sm">Have specific custom specifications?</h4>
              <p className="text-xs text-default-600 mt-2 leading-relaxed">
                Our manufacturing unit in India supports customized formulations, tinting solutions, and private label bulk packaging.
              </p>
              <button
                type="button"
                onClick={scrollToInquiry}
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
              >
                Submit Custom Specification
                <Icon icon="tabler:arrow-right" className="size-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#e2d5c5] bg-white overflow-hidden transition-all shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-default-950 hover:text-primary transition-colors"
                  >
                    <span>{faq.question}</span>
                    <Icon
                      icon={isOpen ? 'tabler:minus' : 'tabler:plus'}
                      className={`size-5 shrink-0 text-primary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-default-600 leading-relaxed border-t border-[#f2e7db]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: INQUIRY & LEAD GENERATION FORM */}
      <section id="enquire-section" className="border-t border-[#e8ddd0] bg-[#f4ebe0] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
                  <Icon icon="tabler:sparkles" className="text-primary size-4" />
                  Direct Manufacturer Access
                </div>
                <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Request a Quote &amp; <span className="text-primary">Technical Data.</span>
                </h2>
                <p className="mt-4 text-default-600 leading-relaxed text-base sm:text-lg">
                  Connect with our technical and sales team for bulk pricing, sample swatches, dealership queries, or industrial project supply.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-xl bg-white/70 p-4 border border-[#e2d5c5]">
                  <div className="size-10 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                    <Icon icon="tabler:package" className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-default-500">Selected Product</h4>
                    <p className="font-semibold text-default-950 text-sm">
                      {product.product_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-white/70 p-4 border border-[#e2d5c5]">
                  <div className="size-10 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                    <Icon icon="tabler:shield-check" className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-default-500">Guaranteed Response</h4>
                    <p className="font-semibold text-default-950 text-sm">Our product specialists reply within 24 business hours.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#ded1c0] bg-white p-6 sm:p-10 shadow-[0_20px_50px_-25px_rgba(60,34,25,0.15)]">
                <h3 className="text-xl font-bold text-default-950 font-serif mb-6">
                  Product Enquiry Form
                </h3>

                {formSubmitted && (
                  <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-center gap-3">
                    <Icon icon="tabler:check" className="size-5 text-emerald-600" />
                    <span>Your enquiry was created and opened in WhatsApp. Our team will assist you shortly!</span>
                  </div>
                )}

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full rounded-xl border border-[#d6c7b6] bg-[#faf6f0] px-4 py-3 text-sm text-default-950 placeholder:text-default-400 focus:border-primary focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                        Company / Workshop Name
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Modern Woodcraft Ltd"
                        className="w-full rounded-xl border border-[#d6c7b6] bg-[#faf6f0] px-4 py-3 text-sm text-default-950 placeholder:text-default-400 focus:border-primary focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-xl border border-[#d6c7b6] bg-[#faf6f0] px-4 py-3 text-sm text-default-950 placeholder:text-default-400 focus:border-primary focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. contact@business.com"
                        className="w-full rounded-xl border border-[#d6c7b6] bg-[#faf6f0] px-4 py-3 text-sm text-default-950 placeholder:text-default-400 focus:border-primary focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                      Product Name (Auto-prefilled)
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={`${product.product_name} (${category.category_name})`}
                      className="w-full rounded-xl border border-[#e2d5c5] bg-[#eae2d5] px-4 py-3 text-sm font-semibold text-default-900 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-default-700 uppercase mb-1.5">
                      Your Requirement / Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Specify required quantity, application substrate, shade preference (${product.product_name}), or request technical data sheet...`}
                      className="w-full rounded-xl border border-[#d6c7b6] bg-[#faf6f0] px-4 py-3 text-sm text-default-950 placeholder:text-default-400 focus:border-primary focus:bg-white focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="w-full flex items-center justify-center gap-3 rounded-xl bg-primary py-4 text-sm font-bold uppercase tracking-wider text-default-950 shadow-md transition-all hover:bg-default-950 hover:text-white"
                  >
                    <Icon icon="tabler:brand-whatsapp" className="size-5 text-emerald-600" />
                    {formSubmitting ? 'Sending...' : 'Submit Product Enquiry'}
                  </button>
                  {formError && <p className="text-center text-sm text-red-600">{formError}</p>}

                  <p className="text-center text-[11px] text-default-500 pt-2">
                    We respect your privacy. No spam. Direct communication with Goodfine technical representatives.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: RELATED PRODUCTS IN CATEGORY */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10" aria-label={`More ${category.category_name} products`}>
        <div className="mb-6 grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_300px]">
          <h2 className="max-w-[900px] text-3xl leading-[1.12] font-light tracking-tight text-[#0d2440] sm:text-4xl lg:text-[48px]">
            Know Your Wood -<br />
            Indian Woods Deep Dive
          </h2>
          <p className="text-xs leading-[1.55] text-[#0d2440] sm:text-sm md:pb-2">
            Not all woods are same. Know your wood to create right furniture and finish it truly deserves.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryVariants.map((item, index) => {
            const isCurrent = item.slug === product.slug
            const visualImages = [woodVisual1, woodVisual2, woodVisual3, woodVisual4, woodVisual5, woodVisual6]
            const visualImage = visualImages[index % visualImages.length]

            return (
              <Link
                key={item.slug}
                href={`/products/category/${category.slug}/${item.slug}`}
                className="group relative block aspect-[1.22/1] overflow-hidden rounded-md"
              >
                <Image
                  src={visualImage}
                  alt={item.product_name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/70" />
                <span className="absolute top-0 left-0 max-w-[85%] px-4 pt-3 text-2xl leading-tight font-bold text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.45)] sm:px-5 sm:pt-4 sm:text-3xl lg:text-[36px]">
                  {item.product_name.replace(' Wood Stain', '').replace(' Wood', '')}
                </span>
                {isCurrent && (
                  <span className="absolute top-3 right-3 rounded-full bg-primary px-2.5 py-1 text-[9px] font-bold text-[#4a2a20] shadow-sm">
                    Current View
                  </span>
                )}
                <span className="absolute right-3 bottom-3 left-3 text-center text-[11px] font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.7)] sm:text-xs">
                  {item.what_it_is}
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
