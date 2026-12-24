import pageBanner from '@/assets/images/bg/page-banner.png'
import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Privacy Policy',
}

const Page = () => {
  return (
    <>
      <section className="site-page-hero relative size-full overflow-visible py-12 md:py-16 lg:pt-32 lg:pb-20">
        <Image src={pageBanner} className="site-page-hero-background -z-1 object-cover opacity-90" alt="Decoration" priority />

        <div className="container">
          <div className="text-center">
            <h1 className="text-default-50 mb-2.5 text-5xl leading-[1.2em] md:text-[64px]">Privacy Policy</h1>
            <p className="text-default-50">Last updated: December 24, 2026</p>
          </div>
        </div>
      </section>

      <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
        <div className="relative z-10 container max-w-245!">
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">Information We Collect</h2>
          <p className="mb-2.5">Goodfine collects information that you submit through contact, product enquiry, and newsletter forms, including your name, phone number, email address, business details, location, products of interest, and message.</p>
          <ul className="mb-10 list-inside list-disc space-y-2.5">
            <li>Contact and business details needed to respond to your enquiry.</li>
            <li>Product, quantity, shade, and application details you choose to provide.</li>
            <li>Email addresses submitted for trade news and product updates.</li>
            <li>Basic technical information used to protect and improve the website.</li>
          </ul>
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">How We Use Information</h2>
          <p className="mb-2.5">We use submitted information to answer enquiries, provide quotations and technical guidance, arrange bulk supply or dealer support, send requested updates, and improve our services.</p>
          <ol className="mb-10 list-inside list-decimal space-y-2.5">
            <li>We do not sell personal information to third parties.</li>
            <li>Information may be shared only with personnel or service providers who need it to respond to your request.</li>
            <li>We take reasonable measures to protect submitted information.</li>
            <li>You may request correction or removal of your information by emailing info@goodfine.in.</li>
          </ol>
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">Contact</h2>
          <p>For privacy questions, contact Goodfine at <a className="text-primary" href="mailto:info@goodfine.in">info@goodfine.in</a> or call <a className="text-primary" href="tel:+918860880940">+91 8860880940</a>.</p>
        </div>
      </section>
    </>
  )
}

export default Page
