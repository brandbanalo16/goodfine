'use client'

import googleLogo from '@/assets/images/icons/google-logo.png'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export type TestimonialTextItem = {
  author: string
  role: string
  title: string
  quote: string
}

const textTestimonials: TestimonialTextItem[] = [
  {
    author: 'Rajesh Sharma',
    role: 'Modular Furniture Manufacturer, Delhi NCR',
    title: 'Superior clarity and fast curing time',
    quote: 'We shifted our workshop line to Goodfine PU Coatings and Thinner 6 months ago. The clarity on veneer and natural wood is outstanding, and the curing speed reduced our delivery cycle significantly.',
  },
  {
    author: 'Sunil Patel',
    role: 'Paint & Coating Distributor, Ahmedabad',
    title: 'Consistent batch quality and zero complaints',
    quote: 'As a distributor dealing with 40+ paint retailers, product consistency is everything. Goodfine NC paints and retarder thinners have zero batch variation and our dealers re-order regularly.',
  },
  {
    author: 'Vikramaditya Roy',
    role: 'Interior Architecture Contractor, Bengaluru',
    title: 'Flawless finish on luxury residential millwork',
    quote: 'For architectural woodwork and custom panelling, Krista range finishes provided the exact matte and high-gloss textures our architects specified. Highly reliable manufacturer.',
  },
  {
    author: 'Manpreet Singh',
    role: 'Solid Wood Crafts & Export, Punjab',
    title: 'Remarkable scratch resistance and durability',
    quote: 'Our handcrafted wooden dining and bedroom sets require tough coatings that withstand humidity changes. Goodfine sealers and topcoats gave us top export-grade durability.',
  },
  {
    author: 'Amit Verma',
    role: 'Hardware & Paint Store Owner, Jaipur',
    title: 'Best dealer margin and responsive dispatch',
    quote: 'Goodfine provides dependable trade supply and prompt pan-India logistics. The wood stains and fillers are quick movers on our shelves with high customer satisfaction.',
  },
  {
    author: 'K. Srinivasan',
    role: 'Commercial Fitout Contractor, Chennai',
    title: 'High coverage and economical thinning ratio',
    quote: 'The coating coverage per litre is notably higher than competing brands we tried. Their technical team provided clear spray application guidance that saved us both time and material cost.',
  },
  {
    author: 'Dharmesh Panchal',
    role: 'Bespoke Kitchen & Wardrobe Manufacturer, Surat',
    title: 'Zero yellowing and exceptional depth of sheen',
    quote: 'Finding a clear PU that does not yellow on light oak and ash wood was a game-changer for our bespoke kitchens. Goodfine delivered crystal-clear depth with long-term UV resistance.',
  },
  {
    author: 'Anand Kulkarni',
    role: 'Woodworking Factory Head, Pune',
    title: 'Effortless sanding and flawless grain filling',
    quote: 'The wood fillers and NC sanding sealers blend seamlessly into the grain. Our prep workers spend half the sanding time, and the resulting smooth surface holds the topcoat brilliantly.',
  },
  {
    author: 'Bhavna Chhabra',
    role: 'Interior Designer & Project Consultant, Gurugram',
    title: 'Rich stain tones that highlight natural grain',
    quote: 'Goodfine wood stains in walnut, teak, and wenge give our custom cabinetry projects rich, consistent color tones without blotching or obscuring the natural timber grain.',
  },
  {
    author: 'Gaurav Jain',
    role: 'Industrial Paint Wholesaler, Indore',
    title: 'Dependable stock supply in 20L commercial drums',
    quote: 'We order 20L drums in bulk for furniture factory clients. Goodfine packaging is secure, batch dates are fresh, and delivery lead times are the most dependable in the business.',
  },
  {
    author: 'Subhashish Das',
    role: 'Heritage Wood Restoration Specialist, Kolkata',
    title: 'Authentic restoration finish with modern toughness',
    quote: 'Restoring antique teak doors and furniture requires coatings that honor the wood texture while offering modern protection. Goodfine formulations gave us the ideal balance.',
  },
  {
    author: 'Naveen Reddy',
    role: 'Turnkey Hospitality Contractor, Hyderabad',
    title: 'Passed stringent hotel durability standards',
    quote: 'We applied Goodfine high-traffic PU coatings across 120 hotel suites. The resistance to beverage spills, hot cups, and luggage scuffs easily met all hospitality specifications.',
  },
]

const Testimonials = () => {
  const [itemsPerView, setItemsPerView] = useState(1)
  const [activePage, setActivePage] = useState(0)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const tabletQuery = window.matchMedia('(min-width: 640px)')

    const updateItemsPerView = () => {
      setItemsPerView(desktopQuery.matches ? 3 : tabletQuery.matches ? 2 : 1)
    }

    updateItemsPerView()
    desktopQuery.addEventListener('change', updateItemsPerView)
    tabletQuery.addEventListener('change', updateItemsPerView)

    return () => {
      desktopQuery.removeEventListener('change', updateItemsPerView)
      tabletQuery.removeEventListener('change', updateItemsPerView)
    }
  }, [])

  const pages = Array.from({ length: Math.ceil(textTestimonials.length / itemsPerView) }, (_, index) => textTestimonials.slice(index * itemsPerView, (index + 1) * itemsPerView))

  useEffect(() => {
    setActivePage(0)
  }, [itemsPerView])

  const showPrevious = () => setActivePage((page) => Math.max(0, page - 1))
  const showNext = () => setActivePage((page) => Math.min(pages.length - 1, page + 1))

  return (
    <section className="site-layout-full-width relative w-full overflow-hidden py-16 md:py-20 lg:py-24" aria-labelledby="testimonials-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
            <Icon icon="tabler:sparkles" className="text-primary size-4" />
            Verified Trade Reviews
          </div>
          <h2 id="testimonials-title" className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Trusted by Furniture Makers &amp; <br /> <span className="text-primary">Coating Distributors.</span>
          </h2>
          <p className="text-default-600 mt-4 text-base sm:text-lg leading-relaxed">
            Discover how Goodfine wood coatings, PU finishes, and specialized thinners elevate commercial production lines across India.
          </p>
        </header>

        <div className="mb-10 overflow-hidden" aria-roledescription="carousel" aria-label="Goodfine client testimonials">
          <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${activePage * 100}%)` }}>
            {pages.map((page, pageIndex) => (
              <div key={pageIndex} role="group" aria-roledescription="slide" aria-label={`Page ${pageIndex + 1} of ${pages.length}`} aria-hidden={pageIndex !== activePage} className="w-full shrink-0">
                <div className="grid h-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {page.map((testimonial) => (
                    <article key={testimonial.author} className="border-default-300 bg-white/70 backdrop-blur-xs h-full rounded-2xl border p-6 sm:p-7.5 flex flex-col justify-between shadow-xs hover:border-primary/50 transition-all duration-300">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div className="testimonial-detail">
                            <h3 className="text-primary font-bold text-lg sm:text-xl leading-snug">{testimonial.author}</h3>
                            <div className="text-default-500 text-xs sm:text-sm mt-0.5">{testimonial.role}</div>
                          </div>

                          <span className="bg-default-100 flex items-center rounded-lg px-2.5 py-1.5 shrink-0">
                            <Image src={googleLogo} alt="Google" className="h-4.5 w-auto" />
                          </span>
                        </div>

                        <div className="border-t border-default-100 pt-4">
                          <h4 className="mb-2 text-base sm:text-lg font-semibold text-default-950">{testimonial.title}</h4>
                          <p className="text-default-700 text-sm sm:text-base leading-relaxed">“{testimonial.quote}”</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[#f59e0b] mt-5 pt-3 border-t border-default-100/70 text-sm">
                        <Icon icon="tabler:star-filled" className="size-4" />
                        <Icon icon="tabler:star-filled" className="size-4" />
                        <Icon icon="tabler:star-filled" className="size-4" />
                        <Icon icon="tabler:star-filled" className="size-4" />
                        <Icon icon="tabler:star-filled" className="size-4" />
                        <span className="text-default-500 text-xs ml-1.5 font-medium">5.0 Verified</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-14 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={showPrevious}
            disabled={activePage === 0}
            aria-label="Previous testimonials"
            className="border-default-300 text-default-800 hover:border-primary hover:text-primary flex size-11 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon icon="tabler:chevron-left" className="size-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" aria-label="Choose testimonial page">
            {pages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActivePage(index)}
                aria-label={`Go to testimonial page ${index + 1}`}
                aria-current={activePage === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all ${activePage === index ? 'bg-primary w-7' : 'bg-default-300 hover:bg-default-400 w-2.5'}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={showNext}
            disabled={activePage === pages.length - 1}
            aria-label="Next testimonials"
            className="border-default-300 text-default-800 hover:border-primary hover:text-primary flex size-11 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon icon="tabler:chevron-right" className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
