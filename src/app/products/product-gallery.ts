import burntSiennaPowder from '@/assets/images/products/burnt-sienna-powder.webp'
import burntTurkeyUmber from '@/assets/images/products/burnt-turkey-umber.webp'
import hardenerImage from '@/assets/images/products/hardner.webp'
import ncPaintImage from '@/assets/images/products/nc-paint.webp'
import packingThinnerImage from '@/assets/images/products/packing-thinner.webp'
import product1 from '@/assets/images/products/product-1.jpeg'
import product2 from '@/assets/images/products/product-2.jpeg'
import product3 from '@/assets/images/products/product-3.jpeg'
import product4 from '@/assets/images/products/product-4.jpeg'
import product5 from '@/assets/images/products/product-5.jpeg'
import product6 from '@/assets/images/products/product-6.jpeg'
import puCoatingImage from '@/assets/images/products/pu-coating.webp'
import rawSiennaPowder from '@/assets/images/products/raw-sienna-powder.webp'
import walnutWoodStain from '@/assets/images/products/walnut-wood-stain.webp'
import woodCoatingImage from '@/assets/images/products/wood-coating.webp'
import woodFillerImage from '@/assets/images/products/wood-filier.webp'
import type { StaticImageData } from 'next/image'

export const getProductGallery = (
  categorySlug: string,
  productSlug: string,
  categoryFallback: StaticImageData,
  productName: string
): { src: StaticImageData; alt: string; label: string }[] => {
  // Specific dedicated product match
  if (categorySlug === 'wood-stain') {
    return [
      { src: walnutWoodStain, alt: `${productName} product container`, label: 'Product Can' },
      { src: product6, alt: `${productName} application on timber surface`, label: 'Wood Application' },
      { src: product1, alt: `${productName} rich stained finish detail`, label: 'Wood Finish' },
      { src: product3, alt: `${productName} brush finishing demonstration`, label: 'Application Process' },
    ]
  }

  if (categorySlug === 'wood-filler') {
    return [
      { src: woodFillerImage, alt: `${productName} container`, label: 'Product Pack' },
      { src: product5, alt: `${productName} wood crack and defect repair`, label: 'Surface Repair' },
      { src: product2, alt: `${productName} sanded surface preparation`, label: 'Prep & Sanding' },
      { src: product6, alt: `${productName} finished wood result`, label: 'Finished Surface' },
    ]
  }

  if (categorySlug === 'nc-paint') {
    return [
      { src: ncPaintImage, alt: `${productName} container`, label: 'Product Can' },
      { src: product4, alt: `${productName} spray application on wood furniture`, label: 'Spray Application' },
      { src: product1, alt: `${productName} smooth gloss finish`, label: 'Coating Finish' },
      { src: product3, alt: `${productName} workshop application`, label: 'Workshop Trial' },
    ]
  }

  if (categorySlug === 'packing-thinner') {
    return [
      { src: packingThinnerImage, alt: `${productName} pack`, label: 'Pack Container' },
      { src: product4, alt: `${productName} thinning and spray coating consistency`, label: 'Coating Mix' },
      { src: product2, alt: `${productName} workshop tool and surface cleaning`, label: 'Application Support' },
      { src: hardenerImage, alt: `${productName} compatibility with coating systems`, label: 'System Compatibility' },
    ]
  }

  if (categorySlug === 'pu-coating') {
    return [
      { src: puCoatingImage, alt: `${productName} container`, label: 'PU Pack' },
      { src: product1, alt: `${productName} high-gloss finish on furniture`, label: 'High-Gloss Finish' },
      { src: product4, alt: `${productName} professional spray coating`, label: 'Spray Finish' },
      { src: product6, alt: `${productName} natural timber protection`, label: 'Timber Protection' },
    ]
  }

  if (categorySlug === 'hardener') {
    return [
      { src: hardenerImage, alt: `${productName} container`, label: 'Hardener Pack' },
      { src: puCoatingImage, alt: `${productName} coating system component`, label: 'System Partner' },
      { src: product1, alt: `${productName} cured durable wood finish`, label: 'Cured Finish' },
      { src: product5, alt: `${productName} workshop preparation`, label: 'Mixing & Prep' },
    ]
  }

  if (categorySlug === 'turkey-umber-powder') {
    const mainImg = productSlug.includes('sienna') ? burntSiennaPowder : productSlug.includes('raw') ? rawSiennaPowder : burntTurkeyUmber
    return [
      { src: mainImg, alt: `${productName} pigment powder container`, label: 'Pigment Powder' },
      { src: product6, alt: `${productName} traditional wood polish enhancement`, label: 'Wood Polish' },
      { src: product1, alt: `${productName} rich brown tone on timber`, label: 'Tone Enhancement' },
      { src: product2, alt: `${productName} artisanal hand polishing`, label: 'Hand Polishing' },
    ]
  }

  if (categorySlug === 'wood-coating') {
    return [
      { src: woodCoatingImage, alt: `${productName} container`, label: 'Coating Can' },
      { src: product6, alt: `${productName} clear sealer and coating on wood`, label: 'Sealer Coat' },
      { src: product1, alt: `${productName} smooth polished wood furniture`, label: 'Polished Finish' },
      { src: product3, alt: `${productName} brush & roller application`, label: 'Application' },
    ]
  }

  // Fallback
  return [
    { src: categoryFallback, alt: `${productName} container`, label: 'Product View' },
    { src: product1, alt: `${productName} finished wood appearance`, label: 'Wood Finish' },
    { src: product6, alt: `${productName} timber application`, label: 'Application' },
    { src: product3, alt: `${productName} craft and furniture woodwork`, label: 'Detail' },
  ]
}
