import collection4 from '@/assets/images/collections/collection-4.webp'
import burntTurkeyUmber from '@/assets/images/products/burnt-turkey-umber.webp'
import hardenerImage from '@/assets/images/products/hardner.webp'
import ncPaintImage from '@/assets/images/products/nc-paint.webp'
import packingThinnerImage from '@/assets/images/products/packing-thinner.webp'
import product6 from '@/assets/images/products/product-6.jpeg'
import puCoatingImage from '@/assets/images/products/pu-coating.webp'
import woodCoatingImage from '@/assets/images/products/wood-coating.webp'
import type { StaticImageData } from 'next/image'

export type ProductCategory = {
  slug: string
  name: string
  description: string
  image: StaticImageData
  imageAlt: string
  icon: string
  benefits: { icon: string; label: string }[]
  productCount: number
  campaignProduct?: string
}

const categoryData = [
  {
    slug: 'wood-stain',
    name: 'Wood Stain',
    description: 'Wood stains for compatible wood colour-finishing workflows, where the substrate and finishing system support stain application.',
    productCount: 9,
  },
  {
    slug: 'wood-filler',
    name: 'Wood Filler',
    description: 'Wood fillers for filling minor defects in compatible wood surfaces before sanding and finishing.',
    productCount: 3,
  },
  {
    slug: 'nc-paint',
    name: 'NC Paint',
    description: 'Nitrocellulose paint shades for compatible coating and finishing applications. Confirm exact formulation and performance claims.',
    productCount: 15,
  },
  {
    slug: 'packing-thinner',
    name: 'Packing Thinner',
    description: 'Thinners for compatible coating and paint systems. Compatibility and mixing ratios must follow product technical guidance.',
    productCount: 16,
  },
  {
    slug: 'pu-coating',
    name: 'PU Coating',
    description: 'Polyurethane coating products for compatible wood and furniture finishing systems.',
    productCount: 5,
  },
  {
    slug: 'hardener',
    name: 'Hardener',
    description: 'Hardener components for compatible coating systems where required by the formulation.',
    productCount: 1,
  },
  {
    slug: 'turkey-umber-powder',
    name: 'Turkey Umber Powder',
    description: 'Brown-toned colour powder for compatible wood polishing and finishing workflows.',
    productCount: 1,
  },
  {
    slug: 'wood-coating',
    name: 'Wood Coating',
    description: 'Wood coating products for compatible furniture and interior wood finishing. Product-specific technical claims require verification.',
    productCount: 7,
  },
] as const

const categoryVisuals: Record<string, Pick<ProductCategory, 'image' | 'imageAlt' | 'icon' | 'benefits' | 'campaignProduct'>> = {
  'wood-stain': {
    image: product6,
    imageAlt: 'Wood finishing application reference for the wood stain category',
    icon: 'tabler:color-swatch',
    benefits: [
      { icon: 'tabler:palette', label: 'Wood colour options' },
      { icon: 'tabler:armchair', label: 'Furniture projects' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
  },
  'wood-filler': {
    image: collection4,
    imageAlt: 'Good Fine Wood Filler campaign for wood surface finishing',
    icon: 'tabler:tools',
    benefits: [
      { icon: 'tabler:sparkles', label: 'Surface preparation' },
      { icon: 'tabler:clock', label: 'For wood finishing workflows' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
    campaignProduct: 'Wood Filler',
  },
  'nc-paint': {
    image: ncPaintImage,
    imageAlt: 'Good Fine N.C. Paint product range',
    icon: 'tabler:paint',
    benefits: [
      { icon: 'tabler:palette', label: 'Multiple colour options' },
      { icon: 'tabler:armchair', label: 'Furniture finishing' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
    campaignProduct: 'N.C. Paint',
  },
  'packing-thinner': {
    image: packingThinnerImage,
    imageAlt: 'Good Fine thinner product range',
    icon: 'tabler:flask',
    benefits: [
      { icon: 'tabler:layers-subtract', label: 'Multiple thinner options' },
      { icon: 'tabler:briefcase', label: 'Trade requirements' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
    campaignProduct: 'Thinner',
  },
  'pu-coating': {
    image: puCoatingImage,
    imageAlt: 'Good Fine PU coating product range',
    icon: 'tabler:layers-subtract',
    benefits: [
      { icon: 'tabler:sparkles', label: 'PU coating options' },
      { icon: 'tabler:armchair', label: 'Wood finishing' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
    campaignProduct: 'PU Coating',
  },
  hardener: {
    image: hardenerImage,
    imageAlt: 'Good Fine Melamine Hardener',
    icon: 'tabler:flask',
    benefits: [
      { icon: 'tabler:layers-subtract', label: 'Melamine product range' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
  },
  'turkey-umber-powder': {
    image: burntTurkeyUmber,
    imageAlt: 'Good Fine Burnt Turkey Umber Powder',
    icon: 'tabler:color-swatch',
    benefits: [
      { icon: 'tabler:palette', label: 'Pigment powder' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
  },
  'wood-coating': {
    image: woodCoatingImage,
    imageAlt: 'Good Fine wood coating product range',
    icon: 'tabler:wood',
    benefits: [
      { icon: 'tabler:sparkles', label: 'Wood finish options' },
      { icon: 'tabler:armchair', label: 'Furniture projects' },
      { icon: 'tabler:messages', label: 'Availability by enquiry' },
    ],
    campaignProduct: 'Premium Wood Finish',
  },
}

export const productCategories: ProductCategory[] = categoryData.map((category) => {
  const visual = categoryVisuals[category.slug]
  if (!visual) throw new Error(`Missing product category visuals for "${category.slug}"`)

  return { ...category, ...visual }
})

export const getProductCategory = (slug: string) => {
  const category = productCategories.find((productCategory) => productCategory.slug === slug)
  if (category) return category

  if (slug === 'nc-paints') return productCategories.find((productCategory) => productCategory.slug === 'nc-paint')

  return undefined
}
