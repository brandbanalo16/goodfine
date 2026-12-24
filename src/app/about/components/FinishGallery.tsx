import clearFinish from '@/assets/images/extra/clear-finish-desk-about-us-page.webp'
import ebony from '@/assets/images/extra/Ebony-desktop.webp'
import oak from '@/assets/images/extra/Oak-desktop.webp'
import rosewood from '@/assets/images/extra/rose-wood-desktop.webp'
import teak from '@/assets/images/extra/teak-desktop.webp'
import walnut from '@/assets/images/extra/walnut-desk.webp'
import Image from 'next/image'

const finishes = [
  { name: 'Clear Finish', image: clearFinish },
  { name: 'Teak', image: teak },
  { name: 'Walnut', image: walnut },
  { name: 'Oak', image: oak },
  { name: 'Rosewood', image: rosewood },
  { name: 'Ebony', image: ebony },
]

const FinishGallery = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#fbf6ef] py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl">
          <span className="mb-3 inline-flex items-center rounded-full bg-primary/12 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-[#5c3a2c] uppercase">
            Natural Wood Finishes
          </span>
          <h2 className="text-3xl font-bold leading-tight text-[#3c2219] sm:text-4xl lg:text-5xl">
            Finishes that reveal the character of wood
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#79675e]">
            Explore clear, warm, and deep-tone finishing options designed for furniture, joinery, doors, panels, and architectural timber.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map((finish) => (
            <article
              key={finish.name}
              className="group relative min-h-[280px] overflow-hidden rounded-2xl bg-[#3c2219] shadow-[0_18px_50px_-30px_rgba(60,34,25,0.55)] sm:min-h-[320px]"
            >
              <Image
                src={finish.image}
                alt={`${finish.name} wood finish`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24150f]/85 via-[#24150f]/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{finish.name}</h3>
                <span className="flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm">
                  <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FinishGallery
