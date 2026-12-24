import pageBanner from '@/assets/images/bg/page-banner.png'
import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
}

const Page = () => {
  return (
    <>
      <section className="site-page-hero relative size-full overflow-visible py-12 md:py-16 lg:pt-32 lg:pb-20">
        <Image src={pageBanner} className="site-page-hero-background -z-1 object-cover opacity-90" alt="Decoration" priority />

        <div className="container">
          <div className="text-center">
            <h1 className="text-default-50 text-5xl leading-[1.2em] md:text-[64px]">Terms & Conditions</h1>
          </div>
        </div>
      </section>

      <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
        <div className="relative z-10 container max-w-245!">
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">Website Use</h2>
          <p className="mb-2.5">By using this website, you agree to use product information only for lawful purchasing and application decisions. Product descriptions, availability, and specifications may change without notice.</p>
          <ul className="mb-10 list-inside list-disc space-y-2.5">
            <li>Always follow the current technical datasheet and safe handling instructions.</li>
            <li>Test compatibility, shade, adhesion, and performance on the intended substrate before full use.</li>
            <li>Bulk quotations are subject to quantity, location, packing, and final confirmation.</li>
            <li>Do not misuse this website or attempt to disrupt its operation.</li>
          </ul>
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">Orders and Enquiries</h2>
          <p className="mb-2.5">A submitted enquiry does not create an order or guarantee availability. Confirmed prices, taxes, transport, delivery dates, and payment terms are provided separately before dispatch.</p>
          <ol className="mb-10 list-inside list-decimal space-y-2.5">
            <li>Customers remain responsible for correct product selection and safe application.</li>
            <li>Claims are evaluated according to the current product and sales terms.</li>
            <li>Goodfine may update content or discontinue products without prior notice.</li>
            <li>Questions should be sent to info@goodfine.in.</li>
          </ol>
          <h2 className="mb-2.5 text-2xl lg:text-[28px]">Limitation of Liability</h2>
          <p>Website content is provided for general product information. To the extent permitted by applicable law, Goodfine is not responsible for indirect losses arising from misuse, incompatible application, or reliance on content without technical confirmation.</p>
        </div>
      </section>
    </>
  )
}

export default Page
