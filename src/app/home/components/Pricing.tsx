'use client'

import iconPrimary from '@/assets/images/other/icon-primary.svg'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const pricingBenefitsData: string[] = ['125+ health markers', 'Personalized plan', 'Track your true, Biological age', 'Tailored pricing for your needs', 'Your goals, your perfect plan']

const pricingBadgesData: string[] = ['Cancel anytime', 'HSA/FSA eligible', 'Results\u00A0in a week']

export type FaqItem = {
  question: string
  answer: string
}

const faqData: FaqItem[] = [
  {
    question: 'What wood paint and coating products do you manufacture?',
    answer: 'As a specialized wood paint manufacturer, Goodfine produces high-performance Wood Coatings, PU Paint (Polyurethane), NC Paint (Nitrocellulose), Wood Stains, defect-correcting Wood Fillers, and premium Retarder Thinners for spray and brush applications.',
  },
  {
    question: 'How do PU Paint and NC Paint differ in wood finishing?',
    answer: 'PU Paint (Polyurethane) provides superior surface hardness, UV resistance, and water/chemical durability, making it ideal for exterior doors, kitchen cabinets, and luxury furniture. NC Paint dries rapidly with excellent clarity and easy touch-up properties, making it highly preferred for production speed in modular furniture lines.',
  },
  {
    question: 'What is the role of specialized Retarder Thinner in wood paint application?',
    answer: 'Our specialized packing thinners and retarder thinners control evaporation rates during high-humidity or warm conditions. This prevents moisture blushing (whitening), guarantees uniform atomization in spray equipment, and achieves a smooth, mirror-like glossy or satin sheen.',
  },
  {
    question: 'Do you supply bulk quantities directly to furniture factories and wholesale dealers?',
    answer: 'Yes. We are a direct bulk wood paint supplier providing factory-wholesale pricing, technical data sheets, and custom batch delivery across India in 500ml, 1 Litre, 4 Litre, and 20 Litre industrial drum pack sizes.',
  },
]

const Pricing = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  return (
    <section className="relative size-full overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="bg-default-100 rounded-2xl p-6 sm:p-10 lg:p-16">
          <div className="mb-10 grid gap-6 lg:grid-cols-5 lg:gap-8">
            <div className="lg:col-span-3">
              <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
                <Icon icon="tabler:sparkles" className="text-primary size-4" />
                Frequently Asked Questions
              </div>
              <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Wood Coating Insights &amp; <span className="text-primary">Trade Queries.</span>
              </h2>
            </div>

            <div className="lg:col-span-2 flex items-end">
              <p className="text-default-700 text-base leading-relaxed">
                Clear technical answers to help furniture makers, painting contractors, and dealers select the right coatings for their project requirements.
              </p>
            </div>
          </div>

          <div className="pricing-bottom">
            <div className="space-y-4 md:space-y-5">
              {faqData.map((faq, index) => {
                const isOpen = openFaqIndex === index
                return (
                  <div key={index} className={`border-default-300 rounded-xl border bg-white px-5 py-4.5 transition-all shadow-xs ${isOpen ? 'ring-1 ring-primary/40' : ''}`}>
                    <button onClick={() => toggleFaq(index)} className="flex w-full items-center justify-between gap-3 text-start font-semibold text-default-950 text-base sm:text-lg" type="button">
                      <span>{faq.question}</span>
                      <Icon icon="tabler:chevron-down" className={`text-primary size-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="mt-3 text-default-600 text-sm sm:text-base leading-relaxed border-t border-default-100 pt-3">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
