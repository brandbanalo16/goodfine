import iconDark from '@/assets/images/other/icon-dark.svg'
import Image from 'next/image'
import Link from 'next/link'

const Mission = () => {
  return (
    <section id="mission" className="relative size-full overflow-hidden py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="bg-default-100 rounded-3xl p-6 sm:p-10 lg:p-20 border border-default-200">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-primary text-xs font-bold uppercase tracking-widest block mb-3">
              Our Vision &amp; Craft
            </span>
            <h2 className="mb-8 text-3xl font-medium sm:text-4xl lg:text-5xl leading-[1.2]">
              Elevating the beauty and durability{' '}
              <br className="hidden sm:inline" />
              <span className="text-default-400">of every wooden surface</span>
            </h2>

            <p className="text-default-950 mx-auto mb-6 max-w-2xl text-lg sm:text-xl font-medium leading-relaxed">
              Serving furniture manufacturers, artisans, and architectural projects across India with <span className="text-primary font-semibold">50+ specialized coating formulations</span> and rigorous quality standards.
            </p>

            <p className="text-default-600 mb-10 text-sm sm:text-base leading-relaxed">
              Founded on deep industrial chemistry and finishing craftsmanship, Goodfine (formerly Vikas Chemicals) was established to bring reliable, laboratory-tested finishes to professional wood workshops. We recognized that traditional coatings were often unpredictable in drying times, difficult to color-match, and lacked uniform clarity. We set out to engineer coating systems that offer painters and carpenters effortless workability, predictable drying, and unmatched finish depth.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="bg-primary text-default-950 group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold shadow-md transition-all duration-300 hover:bg-default-950 hover:text-white"
              >
                <span>Explore Product Catalog</span>
                <span className="flex size-5 items-center justify-center transition-all duration-700 group-hover:rotate-180">
                  <Image src={iconDark} alt="" className="size-4" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="border border-default-400 text-default-950 hover:border-primary hover:text-primary rounded-full px-8 py-4 text-base font-semibold transition-all duration-300"
              >
                Contact Our Specialists
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mission
