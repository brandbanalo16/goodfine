import Benefits from '@/app/home/components/Benefits'
import FeaturedProducts from '@/app/home/components/FeaturedProducts'
import Hero from '@/app/home/components/Hero'
import HowItWorks from '@/app/home/components/HowItWorks'
import Pricing from '@/app/home/components/Pricing'
import Testimonials from '@/app/home/components/Testimonials'
import TrendingColourShades from '@/app/home/components/TrendingColourShades'
import WhatsIncluded from '@/app/home/components/WhatsIncluded'
import WhyChoose from '@/app/home/components/WhyChoose'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Goodfine Paints | Wood Paint Manufacturer & Bulk Coating Supplier in India',
  description:
    'Goodfine is a premier wood paint manufacturer & bulk supplier. We manufacture premium Wood Coatings, NC Paint, PU Paint, Stains, Fillers & Thinners for dealers, OEMs & furniture makers.',
  keywords: [
    'wood paint manufacturer',
    'wood paint supplier',
    'wood coating manufacturer',
    'nc paint manufacturer',
    'pu paint supplier',
    'industrial wood thinner manufacturer',
    'wood stain bulk supplier',
    'wood filler manufacturer India',
    'furniture paint manufacturer',
    'polyurethane wood coating supplier',
  ],
  openGraph: {
    title: 'Wood Paint Manufacturer & Bulk Coating Supplier in India | Goodfine',
    description:
      'Direct manufacturer and pan-India supplier of industrial Wood Coatings, NC Paints, PU Paints, Stains, Fillers, and Retarder Thinners with German technology standards.',
    type: 'website',
    locale: 'en_IN',
  },
}

const Page = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Goodfine',
    alternateName: 'Goodfine Coatings',
    url: 'https://goodfine.in',
    logo: 'https://goodfine.in/logo.png',
    description:
      'Leading wood paint manufacturer and bulk supplier specializing in Wood Coatings, NC Paints, PU Paints, Stains, Fillers, and High-Grade Thinners engineered with German technology.',
    foundingDate: '2010',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9812000000',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Wood Coatings & Finishes',
          description: 'Industrial-grade protective clear and pigmented wood coatings for architectural woodwork and cabinetry.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'PU Paint & Polyurethane Coatings',
          description: 'Two-pack polyurethane wood paints, high-gloss topcoats, and dead-matte interior finishes.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'NC Paint & Sanding Sealers',
          description: 'Nitrocellulose wood paints, fast-drying primers, and sanding sealers for modular furniture manufacturing.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Packing Thinners & Retarders',
          description: 'Premium PU thinners, NC thinners, and slow-drying retarder thinners for high-gloss, blush-free spray application.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Wood Stains & Wood Fillers',
          description: 'Deep-penetrating dye stains in natural timber shades and quick-drying wood defect paste fillers.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <WhatsIncluded />
      <TrendingColourShades />
      <HowItWorks />
      <WhyChoose />
      <Testimonials />
      <Pricing />
    </>
  )
}

export default Page