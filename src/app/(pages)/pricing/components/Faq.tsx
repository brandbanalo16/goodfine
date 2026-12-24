'use client'

import { Icon } from '@iconify/react'
import { useState } from 'react'

export type FaqType = {
  question: string
  answer: string
  active: boolean
}

const faqData: FaqType[] = [
  {
    question: 'How is Goodfine trade pricing calculated?',
    answer: 'Pricing depends on product, pack size, quantity, location, and current availability. Submit a quote request for confirmation.',
    active: true,
  },
  {
    question: 'Do you support retailers and dealers?',
    answer: 'Yes. Goodfine supports paint retailers, furniture manufacturers, contractors, dealers, distributors, and bulk buyers.',
    active: false,
  },
  {
    question: 'Can I request technical documentation?',
    answer: 'Yes. Share the product name and required document through the contact form or WhatsApp.',
    active: false,
  },
  {
    question: 'How quickly will I receive a quote?',
    answer: 'Quotes are usually reviewed during business hours. Response time depends on order quantity and documentation requirements.',
    active: false,
  },
]

const Faq = () => {
  const [faqs, setFaqs] = useState<FaqType[]>(faqData)

  const toggleAccordion = (index: number) => {
    setFaqs(
      faqs.map((faq, idx) => ({
        ...faq,
        active: idx === index ? !faq.active : false,
      }))
    )
  }

  return (
    <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
      <div className="container max-w-237!">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-[46px] lg:text-[50px]">Frequently asked questions</h2>
        </div>

        <div className="space-y-5 md:space-y-7.5">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`hs-accordion border-default-300 rounded-lg border px-5 py-4 ${faq.active ? 'active' : ''}`}>
              <button onClick={() => toggleAccordion(idx)} className="hs-accordion-toggle flex w-full items-center justify-between gap-2.5 text-start">
                <h3>{faq.question}</h3>
                <Icon icon="tabler:plus" width="20" height="20" className={`transition-transform duration-500 ${faq.active ? 'rotate-45' : ''}`} />
              </button>

              <div className={`hs-accordion-content w-full overflow-hidden text-start transition-[height] duration-300 ${!faq.active ? 'hidden' : ''}`} style={{ display: faq.active ? 'block' : undefined }}>
                <p className="mt-5">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
