import aboutImage2 from '@/assets/images/other/about-image-02.png'
import iconDark from '@/assets/images/other/icon-dark.svg'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

export type StandardFeatureType = {
  title: string
  desc: string
  icon: string
}

const standardFeatureData: StandardFeatureType[] = [
  {
    title: 'Precision Chemical Engineering',
    desc: 'Formulated for balanced viscosity, high solid content, and deep substrate bonding.',
    icon: 'tabler:flask',
  },
  {
    title: 'Batch-to-Batch Consistency',
    desc: 'Every drum and pack is color-matched and calibrated for uniform workshop results.',
    icon: 'tabler:color-filter',
  },
  {
    title: 'Craftsman-Oriented Application',
    desc: 'Engineered for smooth spray, brush, and wiping application with minimal defect risks.',
    icon: 'tabler:tools',
  },
  {
    title: 'Long-Term Durability & Clarity',
    desc: 'Built to resist everyday wear, surface scratches, and environmental fading.',
    icon: 'tabler:shield-check',
  },
]

const Doctors = () => {
  return (
    <section className="relative size-full overflow-hidden py-16 md:py-24 lg:py-28">
      <div className="container-fluid">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              Industrial Manufacturing Excellence
            </div>
            <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl mb-5">
              Engineered with <span className="text-primary">master chemists &amp; wood finishers.</span>
            </h2>
            <p className="text-default-600 mb-8 text-base leading-relaxed">
              Every Goodfine wood coating solution is formulated in consultation with seasoned finishing masters, commercial furniture manufacturers, and chemical engineers. We prioritize film clarity, grain depth, weather resistance, and predictable workshop application times.
            </p>

            <div className="border-default-200 bg-default-50 rounded-2xl border p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {standardFeatureData.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 rounded-xl bg-white p-4 border border-default-200/80 shadow-xs">
                    <div className="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon icon={feature.icon} className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-default-950">{feature.title}</h4>
                      <p className="text-xs text-default-500 mt-0.5 leading-normal">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-default-200/80 pt-6">
                <div>
                  <h4 className="text-sm font-semibold text-default-950">Need custom shade matching or bulk formulation?</h4>
                  <p className="text-xs text-default-500">We formulate tailored wood stains, PU coatings, and industrial batch orders.</p>
                </div>
                <Link
                  href="/contact"
                  className="bg-primary text-default-950 group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-default-950 hover:text-white shrink-0"
                >
                  <span>Talk to Our Team</span>
                  <span className="flex size-4 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                    <Image src={iconDark} alt="" className="size-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[420px] lg:min-h-[520px] size-full items-center justify-center overflow-hidden rounded-3xl p-8 sm:p-12">
            <Image src={aboutImage2} alt="Goodfine industrial wood coating laboratory testing and application" fill className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3c2219]/90 via-[#3c2219]/40 to-transparent"></div>

            <div className="relative z-10 mt-auto w-full rounded-2xl bg-white/95 p-6 backdrop-blur-md shadow-lg border border-white/50">
              <div className="flex items-center gap-3 mb-2">
                <span className="size-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-default-950">Industrial Grade Testing</span>
              </div>
              <h3 className="text-lg font-semibold text-default-950 font-serif">
                Crafted for Furniture, Cabinets, and Architectural Timber
              </h3>
              <p className="mt-1 text-xs text-default-600 leading-relaxed">
                Tested across multiple natural wood species including Teak, Walnut, Sheesham, Oak, and engineered veneer substrates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Doctors
