'use client'

import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import iconDark from '@/assets/images/other/icon-dark.svg'

export type ListType = {
  question: string
  answer: string
  active: boolean
}

const listData: ListType[] = [
  { question: 'What products does Goodfine manufacture?', answer: 'Goodfine manufactures wood coatings, PU coatings, NC paints, wood stains, wood fillers, hardeners, and compatible thinners.', active: true },
  { question: 'Do you support bulk and dealer orders?', answer: 'Yes. We supply bulk quantities and work with paint retailers, furniture manufacturers, contractors, dealers, and distributors across India.', active: false },
  { question: 'How can I request a technical datasheet?', answer: 'Send the product name and your requirement through our contact form or WhatsApp. Our technical team will share the available documentation.', active: false },
  { question: 'Can Goodfine help with product compatibility?', answer: 'Yes. Please share the substrate, existing coating system, application method, and finish requirement before using a product.', active: false },
  { question: 'How do I place a product enquiry?', answer: 'Use the product enquiry form, contact page, or WhatsApp button. Include the product, quantity, shade, and delivery location.', active: false },
  { question: 'Do you ship across India?', answer: 'Goodfine supports pan-India distribution. Delivery availability and transport charges depend on quantity and your location.', active: false },
  { question: 'Can I get shade or formulation support?', answer: 'Yes. Our team can guide shade selection and discuss suitable formulations for compatible workshop and industrial applications.', active: false },
  { question: 'How quickly will your team respond?', answer: 'Enquiries are normally reviewed during business hours, Monday to Saturday, and our team will contact you as soon as possible.', active: false },
]

const List = () => {
  const [faqs, setFaqs] = useState<ListType[]>(listData)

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
      <div className="relative z-10 container max-w-245!">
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

        <div className="mt-20 text-center">
          <h3 className="mb-7.5 text-5xl">Have more Questions?</h3>

          <Link href="/contact" className="bg-primary text-default-950 group inline-flex items-center justify-center gap-2.5 rounded-md px-7.5 py-5 text-lg transition-all">
            Contact us
            <i className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
              <Image src={iconDark} alt="Icon" />
            </i>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default List
