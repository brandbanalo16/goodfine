import iconDark from '@/assets/images/other/icon-dark.svg'
import Image from 'next/image'
import Link from 'next/link'

const Cta = () => {
  return (
    <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="mb-10 text-4xl font-medium md:text-[46px] lg:text-[50px]">
              Improve your wood finishing projects with <span className="text-default-400">the right Goodfine coating system</span>
            </h2>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-12.5">Connect with our team for product selection, technical documentation, shade support, and bulk supply.</p>

            <div className="flex justify-end gap-7.5">
              <Link href="/contact" className="border-primary text-primary inline-flex items-center justify-center gap-2.5 rounded-md border px-7.5 py-5 transition-all">
                Request a Quote
              </Link>

              <Link href="/about" className="bg-primary text-default-950 group inline-flex items-center justify-center gap-2.5 rounded-md px-7.5 py-5 text-lg transition-all">
                About Goodfine
                <i className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                  <Image src={iconDark} alt="Icon" />
                </i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cta
