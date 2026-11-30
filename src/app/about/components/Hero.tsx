import pageBanner from '@/assets/images/bg/page-banner.png'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="site-page-hero relative w-full overflow-visible pt-32 pb-12 md:pt-40 md:pb-16 lg:pt-44 lg:pb-20">
      <div className="site-page-hero-background -z-10">
        <Image src={pageBanner} alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/80">
          <Link href="/home" className="transition-colors hover:text-white">
            Home
          </Link>
          <Icon icon="tabler:chevron-right" className="size-3.5 text-white/60" />
          <span aria-current="page" className="font-semibold text-white">
            About Us
          </span>
        </nav>

        <div className="grid gap-8 md:grid-cols-3 md:items-end">
          <div className="md:col-span-2">
            <span className="bg-primary/20 border-white/20 text-white mb-3 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold backdrop-blur-sm uppercase tracking-wider">
              <Icon icon="tabler:shield-check" className="text-primary size-4" />
              Wood Paint &amp; Coating Manufacturer Since 2010
            </span>
            <h1 className="text-default-50 mb-2.5 text-4xl sm:text-5xl lg:text-[68px] font-medium leading-[1.1]">
              About Goodfine
            </h1>
            <p className="text-default-300 max-w-xl text-base sm:text-lg leading-relaxed">
              Leading the development of industrial wood coatings, PU paints, NC finishes, wood stains, fillers, and thinners engineered to enhance and protect wooden surfaces.
            </p>
          </div>

          <p className="text-default-300 text-base leading-relaxed md:text-[20px]/[1.35em] border-l-2 border-primary/50 pl-4 py-1">
            We combine precision chemical formulation with woodworking craftsmanship to deliver durable, blush-free finishes for furniture manufacturers, joinery workshops, and architects across India.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
