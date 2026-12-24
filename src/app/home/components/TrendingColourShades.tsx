'use client'

import finishImage from '@/assets/images/collections/color-1.webp'
import matteImage from '@/assets/images/collections/color-3.webp'
import satinImage from '@/assets/images/collections/color-4.webp'
import woodNaturalImage from '@/assets/images/collections/color-5.webp'
import ncPaintImage from '@/assets/images/products/nc-paint.webp'
import packingThinnerImage from '@/assets/images/products/packing-thinner.webp'
import puCoatingImage from '@/assets/images/products/pu-coating.webp'
import woodCoatingImage from '@/assets/images/products/wood-coating.webp'
import { Icon } from '@iconify/react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

type Finish = {
  name: 'High Gloss' | 'Satin' | 'Matt' | 'Natural'
  description: string
  background: StaticImageData
  productImage: StaticImageData
  productName: string
  productLabel: string
  href: string
}

const finishes: Finish[] = [
  {
    name: 'High Gloss',
    description: 'Deep shine finish',
    background: finishImage,
    productImage: puCoatingImage,
    productName: 'Premium PU Coating',
    productLabel: 'High-gloss protection',
    href: '/products/category/pu-coating',
  },
  {
    name: 'Satin',
    description: 'Balanced soft sheen',
    background: satinImage,
    productImage: woodCoatingImage,
    productName: 'Wood Coating',
    productLabel: 'Smooth satin finish',
    href: '/products/category/wood-coating',
  },
  {
    name: 'Matt',
    description: 'Elegant low sheen',
    background: matteImage,
    productImage: ncPaintImage,
    productName: 'NC Paint',
    productLabel: 'Modern matt finish',
    href: '/products/category/nc-paint',
  },
  {
    name: 'Natural',
    description: 'Warm timber look',
    background: woodNaturalImage,
    productImage: packingThinnerImage,
    productName: 'Wood Finish System',
    productLabel: 'Clear natural appearance',
    href: '/products/premium-wood-finish',
  },
]

const TrendingColourShades = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeFinish = finishes[activeIndex]

  return (
    <section className="relative w-full py-10 md:py-16" aria-labelledby="trending-colour-shades-title">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="relative isolate min-h-[560px] overflow-hidden rounded-[16px] bg-[#4b2416] shadow-[0_24px_60px_rgba(45,27,18,0.16)] sm:min-h-[620px] sm:rounded-[20px] lg:min-h-[590px]">
          <div key={activeFinish.name} className="absolute inset-0 -z-20 animate-[pulse_0.45s_ease-out]">
            <Image
              src={activeFinish.background}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(25,10,7,0.96)_0%,rgba(25,10,7,0.88)_37%,rgba(55,23,13,0.72)_58%,rgba(74,28,12,0.94)_100%)]" />
          <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:4px_4px]" />

          <div className="grid min-h-[560px] grid-cols-1 sm:min-h-[620px] lg:min-h-[590px] lg:grid-cols-[34%_38%_28%]">
            <div className="flex flex-col justify-end px-6 pb-8 sm:px-10 sm:pb-10 lg:px-12 lg:pb-12">
              <p className="mb-3 text-base font-medium text-white/85 sm:text-lg">Choose from the</p>
              <h2
                id="trending-colour-shades-title"
                className="max-w-[430px] text-4xl leading-[1.05] font-light tracking-tight text-white sm:text-5xl lg:text-[58px]"
              >
                Range of Wood Finishes
              </h2>
            </div>

            <div className="order-first flex items-center px-6 py-8 sm:px-10 lg:order-none lg:px-8 lg:py-12">
              <div role="tablist" aria-label="Choose a wood finish" className="relative ml-auto flex w-full max-w-[310px] flex-col gap-3 lg:mr-[-14px]">
                <div className="absolute top-7 bottom-7 right-[4px] w-px bg-white/20" aria-hidden="true" />
                {finishes.map((finish, index) => (
                  <button
                    key={finish.name}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex min-h-14 cursor-pointer items-center justify-end border-y border-transparent pr-12 text-right text-lg font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.85)] transition-all duration-300 sm:text-xl ${
                      activeIndex === index ? 'border-y-white/55' : 'hover:border-y-white/20'
                    }`}
                  >
                    <span className="flex flex-col items-end">
                      <span>{finish.name}</span>
                      {activeIndex === index && (
                        <span className="mt-0.5 text-[11px] font-medium tracking-[0.08em] text-white/70 uppercase">{finish.description}</span>
                      )}
                    </span>
                    <span
                      className={`absolute right-[-1px] h-3.5 w-3.5 rounded-full border-2 border-white transition-all duration-300 ${
                        activeIndex === index ? 'scale-[1.35] bg-white shadow-[0_0_0_5px_rgba(255,255,255,.14)]' : 'bg-[#4c281d]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center px-6 pb-9 lg:px-5 lg:pb-0">
              <div key={activeFinish.productName} className="w-full max-w-[300px] rounded-2xl border border-white/10 bg-[#32180f]/55 px-3 py-5 text-center text-white backdrop-blur-md animate-[fadeIn_0.35s_ease-out]">
                <div className="mx-auto mb-5 flex h-[210px] w-[210px] items-center justify-center rounded-full border border-white/20 bg-white shadow-[0_18px_45px_rgba(20,8,4,0.38)]">
                  <div className="relative h-[160px] w-[160px] overflow-hidden rounded-full bg-white p-2">
                    <Image
                      src={activeFinish.productImage}
                      alt={activeFinish.productName}
                      fill
                      sizes="160px"
                      className="object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,.32)]"
                    />
                  </div>
                </div>
                <h3 className="rounded-lg bg-[#24150f]/90 px-3 py-2 text-xl leading-tight font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.8)] sm:text-2xl">
                  {activeFinish.productName}
                </h3>
                <p className="mt-3 rounded-md border border-white/15 bg-[#24150f]/75 px-2 py-1.5 text-xs font-semibold tracking-[0.08em] text-white uppercase">{activeFinish.productLabel}</p>
                <Link
                  href={activeFinish.href}
                  className="mt-5 inline-flex min-h-11 w-full max-w-[225px] items-center justify-center gap-3 rounded-full border border-white/75 px-5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#4b2416]"
                >
                  View Product Details
                  <Icon icon="tabler:arrow-right" className="size-5" />
                </Link>
                <Link
                  href="/products"
                  className="mx-auto mt-4 inline-flex items-center border-b border-transparent text-sm font-bold text-white/90 transition hover:border-white"
                >
                  View 16+ Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrendingColourShades
