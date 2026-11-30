import icon1 from '@/assets/images/icons/icon-1.svg'
import icon2 from '@/assets/images/icons/icon-2.svg'
import featureImage from '@/assets/images/other/feature.jpg'
import { Icon } from '@iconify/react'
import Image, { StaticImageData } from 'next/image'

export type HeartMarkerItem = {
  name: string
  status: string
  value: string
  icon: StaticImageData
  colorClass: string
}

const heartMarkers: HeartMarkerItem[] = [
  {
    name: 'Hematocrit',
    status: 'Below range',
    value: '128',
    icon: icon1,
    colorClass: 'bg-primary',
  },
  {
    name: 'MCH',
    status: 'In range',
    value: '75',
    icon: icon2,
    colorClass: 'bg-default-950',
  },
]

const WhatsIncluded = () => {
  return (
    <section className="relative size-full overflow-hidden pb-20 md:pb-25 lg:pb-35">
      <div className="container">
        <div className="mx-auto mb-12.5 max-w-200 text-center">
          <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
            <Icon icon="tabler:sparkles" className="text-primary size-4" />
            Why Choose Us
          </div>
          <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Quality That Professionals Trust <br /> <span className="text-primary">Good Fine.</span>
          </h2>
        </div>

        <div className="mb-20 grid items-stretch gap-7.5 lg:grid-cols-2">
          <div className="bg-default-950 relative aspect-[4/5] min-h-[520px] overflow-hidden rounded-xl">
            <Image src={featureImage} alt="Wood furniture with Good Fine glossy and matte finish examples" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain object-center" />

            <div className="absolute inset-0 z-1 flex flex-col justify-end bg-[linear-gradient(180deg,transparent,#3c2219)] p-5 lg:p-10">
              <div className="feature-one-content">
                <div className="feature-one-top mb-6">
                  <h3 className="text-default-50 mb-2.5 text-[28px] sm:text-[30px] font-bold">Engineered For Endurance</h3>
                  <div className="text-default-100 text-sm sm:text-base">Advanced German Technology formulation for maximum scratch, moisture, and heat resistance.</div>
                </div>

                <div className="bg-default-50/10 flex items-center justify-between rounded-md p-5 backdrop-blur-sm">
                  <h3 className="text-primary text-4xl sm:text-5xl font-bold">100%</h3>

                  <div className="space-y-1 text-end text-sm">
                    <div className="text-default-50 font-semibold">Surface Protection</div>
                    <div className="text-default-300">Flawless wood clarity</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-default-100 flex min-h-[520px] items-center justify-center rounded-xl p-6 sm:p-10 lg:p-12">
            <div className="w-full text-center sm:text-left">
              <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                <Icon icon="tabler:sparkles" className="text-primary size-4" />
                Industry Grade Formulation
              </div>
              <h3 className="text-default-950 mb-4 text-2xl font-bold sm:text-3xl">Comprehensive Wood Coating Capabilities</h3>
              <p className="text-default-700 mb-5 text-sm sm:text-base leading-relaxed">
                Goodfine delivers high-performance wood finishing solutions designed to enhance the natural grain, longevity, and durability of wooden architectural structures and luxury furniture. Our coatings provide a smooth, professional touch across domestic and commercial projects.
              </p>
              <p className="text-default-700 mb-5 text-sm sm:text-base leading-relaxed">
                We focus on strict batch-to-batch consistency, precision drying times, and competitive direct-from-manufacturer wholesale pricing to meet the demands of commercial furniture manufacturers, wholesale dealers, stockists, and woodworking contractors across India.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="bg-white text-default-900 border-default-200 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-xs">
                  <Icon icon="tabler:check" className="text-primary size-4" /> Scratch Resistant
                </span>
                <span className="bg-white text-default-900 border-default-200 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-xs">
                  <Icon icon="tabler:check" className="text-primary size-4" /> Quick Drying
                </span>
                <span className="bg-white text-default-900 border-default-200 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-xs">
                  <Icon icon="tabler:check" className="text-primary size-4" /> UV &amp; Moisture Sealed
                </span>
                <span className="bg-white text-default-900 border-default-200 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-xs">
                  <Icon icon="tabler:check" className="text-primary size-4" /> German Technology Standard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhatsIncluded
