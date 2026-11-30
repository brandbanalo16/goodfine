import interiorImage from '@/assets/images/about/about-us-1.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const featuresList = [
  'Quality-driven wood paint & coating manufacturing',
  'Complete range: PU, NC, Wood Stains, Fillers & Thinners',
  'Direct bulk supply for dealers, distributors & OEMs',
  'Batch-to-batch consistency & high coverage formula',
  'Advanced German technology formulations',
  'Pan-India trade supply & dispatch network',
]

const Benefits = () => {
  return (
    <section className="bg-default-50 relative mx-4 overflow-hidden rounded-3xl py-16 sm:mx-6 sm:py-20 lg:mx-10 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">
          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={interiorImage}
                alt="Wood coating manufacturer and paint supplier showroom finish"
                className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
              <div className="from-default-950/35 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:py-6">
            <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
              <Icon icon="tabler:sparkles" className="text-primary size-4" />
              Trusted Wood Paint Supplier
            </div>

            <h2 className="text-default-950 max-w-xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Leading wood paint manufacturer for <span className="text-primary">durable finishes.</span>
            </h2>

            <div className="mt-5 max-w-xl space-y-4 text-default-600 text-base leading-relaxed sm:text-lg">
              <p>
                Since 2010, Goodfine has been a trusted wood paint supplier and surface coating manufacturer for furniture factories, distributors, retail dealers, and commercial woodworkers. Our comprehensive catalog spans high-gloss and matte PU wood coatings, rapid-dry NC paints, sanding sealers, penetrating wood stains, defect-repair wood fillers, and industrial retarder thinners.
              </p>
              <p>
                Whether you need a reliable paint manufacturer for bulk wholesale procurement or custom formulation supply for modular furniture production, we deliver industrial finishes engineered for maximum hardness, scratch resistance, and natural timber elegance.
              </p>
            </div>

            <div className="mt-8 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              {featuresList.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <span className="bg-primary/15 text-primary flex size-7 shrink-0 items-center justify-center rounded-full mt-0.5">
                    <Icon icon="tabler:check" className="size-4" />
                  </span>
                  <span className="text-default-800 text-sm font-medium sm:text-base leading-snug">{feature}</span>
                </div>
              ))}
            </div>

            <div className="border-default-200 mt-9 flex flex-wrap items-center gap-6 border-t pt-6">
              <div className="flex items-center gap-3">
                <span className="text-default-950 text-4xl leading-none font-bold tracking-tight">
                  450<span className="text-primary">+</span>
                </span>
                <span className="text-default-500 max-w-28 text-sm leading-snug font-medium">Successful Projects</span>
              </div>
              <Link
                href="/products"
                className="group bg-default-950 hover:bg-primary hover:text-default-950 inline-flex items-center gap-3 rounded-full py-2 ps-6 pe-2 text-sm font-semibold text-white transition-colors sm:text-base shadow-sm"
              >
                Explore Our Product Range
                <span className="text-default-950 flex size-9 items-center justify-center rounded-full bg-white transition-transform group-hover:translate-x-0.5">
                  <Icon icon="tabler:arrow-up-right" className="size-5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits
