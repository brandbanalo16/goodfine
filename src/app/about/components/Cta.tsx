import { Icon } from '@iconify/react'
import Link from 'next/link'

export type CtaCardType = {
  icon: string
  title: string
  text: string
  buttonText: string
  isPrimaryButton: boolean
  link: string
}

const ctaCardData: CtaCardType[] = [
  {
    icon: 'tabler:package',
    title: 'Explore Product Catalog',
    text: 'Browse our complete range of wood stains, PU coatings, NC paints, and thinners.',
    buttonText: 'View All Products',
    isPrimaryButton: true,
    link: '/products',
  },
  {
    icon: 'tabler:messages',
    title: 'Custom Formulation & Wholesale',
    text: 'Request wholesale pricing, tailored shades, or technical application datasheets.',
    buttonText: 'Request a Quote',
    isPrimaryButton: false,
    link: '/contact',
  },
]

const ctaBadgeData = [
  {
    icon: 'tabler:shield-check-filled',
    text: 'Batch-Certified Quality',
  },
  {
    icon: 'tabler:truck-delivery',
    text: 'Nationwide Delivery',
  },
  {
    icon: 'tabler:headset',
    text: 'Direct Technical Advisory',
  },
]

const Cta = () => {
  return (
    <section className="relative size-full overflow-hidden pb-20 md:pb-28">
      <div className="container max-w-5xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="bg-primary/12 text-default-950 mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold">
            <Icon icon="tabler:sparkles" className="text-primary size-4" />
            Partner With Goodfine
          </div>
          <h2 className="text-default-950 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Ready to enhance your next <span className="text-primary">woodworking project?</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg text-default-600">
            Whether running high-volume furniture production or crafting bespoke residential interiors, Goodfine delivers finishes you can trust.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {ctaCardData.map((card, index) => {
            const buttonClass = card.isPrimaryButton
              ? 'bg-primary text-default-950 hover:bg-default-950 hover:text-white'
              : 'bg-default-950 text-white hover:bg-primary hover:text-default-950'
            return (
              <div
                key={index}
                className="bg-default-100/70 border border-default-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs transition-all duration-300 hover:border-primary/40 hover:bg-default-100"
              >
                <div>
                  <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon icon={card.icon} className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold text-default-950 mb-2">{card.title}</h3>
                  <p className="text-sm text-default-600 leading-relaxed mb-8">{card.text}</p>
                </div>

                <Link
                  href={card.link}
                  className={`${buttonClass} inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 shadow-xs`}
                >
                  {card.buttonText}
                </Link>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-t border-default-200/80 pt-6 text-xs text-default-500">
          {ctaBadgeData.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Icon icon={badge.icon} className="text-primary size-4.5" />
              <span className="font-medium text-default-700">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cta
