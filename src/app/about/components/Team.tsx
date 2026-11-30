import founderImage from '@/assets/images/team/team-04.png'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'


const Team = () => {
  return (
    <section className="site-layout-full-width bg-default-950 relative w-full overflow-hidden py-20 md:py-28">
      {/* Decorative background glow accents */}
      <div className="pointer-events-none absolute -top-40 -left-40 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Founder Image */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Outer decorative ring & card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-default-900">
                  <Image
                    src={founderImage}
                    alt="Founder of Goodfine"
                    fill
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-default-950 via-transparent to-transparent opacity-80" />

                  {/* Overlay Founder Name Badge on Image */}
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-default-950/85 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">Founder &amp; Managing Director</h3>
                        <p className="text-xs font-medium text-primary">Goodfine (KC Good Shine Paints)</p>
                      </div>
                      <span className="flex size-10 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Icon icon="tabler:certificate" className="size-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -right-3 sm:-right-6 rounded-2xl border border-white/15 bg-primary px-5 py-3.5 text-default-950 shadow-xl">
                <div className="text-2xl font-black leading-none">14+ Years</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-default-950/80 mt-1">Excellence in Wood Coatings</div>
              </div>
            </div>
          </div>

          {/* Right Side: Founder Message & Content */}
          <div className="lg:col-span-7 text-white">
            <div className="bg-primary/20 text-primary mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Icon icon="tabler:sparkles" className="size-4 text-primary" />
              Leadership &amp; Founder&apos;s Vision
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              &ldquo;Engineering finishes that honour the <span className="text-primary">timeless soul of wood.&rdquo;</span>
            </h2>

            <div className="mt-6 space-y-4 text-default-300 text-base leading-relaxed sm:text-lg">
              <p>
                When we established Goodfine in 2010, the Indian woodworking industry was caught between costly imported coatings and inconsistent local formulations. We set out with a singular conviction: that every artisan, factory, and contractor deserves world-class chemical technology engineered right here in India.
              </p>
              <p className="text-sm sm:text-base text-default-400">
                Over the past 14+ years, our continuous investment in formulation chemistry, rigorous batch testing, and close collaboration with master woodworkers has shaped Goodfine into a trusted manufacturer of PU paints, NC finishes, wood stains, fillers, and specialized thinners. We don&apos;t just sell paint — we protect and accentuate the craft of woodworking.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Team
