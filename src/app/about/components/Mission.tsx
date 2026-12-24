import aboutInterior from '@/assets/images/extra/clear-finish-desk-about-us-page.webp'
import iconDark from '@/assets/images/other/icon-dark.svg'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const Mission = () => {
  return (
    <section id="mission" className="relative size-full overflow-hidden py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="bg-default-100 rounded-3xl p-6 sm:p-10 lg:p-16 border border-default-200">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left side: Content */}
            <div className="lg:col-span-7">
              <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
                <Icon icon="tabler:sparkles" className="text-primary size-4" />
                Our Vision &amp; Craft
              </div>

              <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
                Elevating the beauty and durability{' '}
                <span className="text-primary block mt-1">of every wooden surface.</span>
              </h2>

              <p className="text-default-950 mb-5 text-lg sm:text-xl font-medium leading-relaxed">
                Serving furniture manufacturers, artisans, and architectural projects across India with <span className="text-primary font-semibold">50+ specialized coating formulations</span> and rigorous quality standards.
              </p>

              <p className="text-default-600 mb-8 text-sm sm:text-base leading-relaxed">
                Founded on deep industrial chemistry and finishing craftsmanship, Goodfine was established to bring reliable, laboratory-tested finishes to professional wood workshops. We recognized that traditional coatings were often unpredictable in drying times, difficult to color-match, and lacked uniform clarity. We set out to engineer coating systems that offer painters and carpenters effortless workability, predictable drying, and unmatched finish depth.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="bg-primary text-default-950 group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold shadow-md transition-all duration-300 hover:bg-default-950 hover:text-white"
                >
                  <span>Explore Product Catalog</span>
                  <span className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                    <Image src={iconDark} alt="" className="size-4" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="border border-default-400 text-default-950 hover:border-primary hover:text-primary rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300"
                >
                  Contact Our Specialists
                </Link>
              </div>
            </div>

            {/* Right side: Image */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto flex aspect-[4/3] w-full max-w-[500px] items-center justify-center overflow-hidden rounded-2xl border border-default-200 bg-[#f5efe7] shadow-lg lg:max-w-none">
                <Image
                  src={aboutInterior}
                  alt="Elevating the beauty and durability of wooden surfaces"
                  fill
                  className="object-contain transition-transform duration-700 hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mission
