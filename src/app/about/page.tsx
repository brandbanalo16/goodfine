import Doctors from '@/app/about/components/Doctors'
import Hero from '@/app/about/components/Hero'
import Mission from '@/app/about/components/Mission'
import Team from '@/app/about/components/Team'
import Testimonials from '@/app/home/components/Testimonials'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Goodfine | Leading Wood Paint & Coating Manufacturer in India',
  description:
    'Discover Goodfine: Established in 2010, Goodfine is a premier Indian manufacturer of advanced PU wood paints, NC coatings, wood stains, fillers, and retarder thinners.',
  keywords: [
    'about goodfine paints',
    'wood paint company profile',
    'wood coating manufacturer India',
    'industrial wood paint supplier',
    'pu paint manufacturing company',
    'nc paint factory India',
    'wood stain manufacturer company',
    'wood finish brand since 2010',
    'furniture coating specialists',
    'architectural timber finishes India',
  ],
  openGraph: {
    title: 'About Goodfine | Leading Wood Paint & Coating Manufacturer in India',
    description:
      'Pioneering industrial wood coatings, PU paints, NC finishes, wood stains, fillers, and thinners engineered with German technology since 2010.',
    type: 'website',
    locale: 'en_IN',
  },
}

const Page = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Goodfine',
    description:
      'Established in 2010, Goodfine is a leading wood paint and coating manufacturer specializing in PU coatings, NC paints, wood stains, fillers, and industrial thinners.',
    url: 'https://goodfine.in/about',
    mainEntity: {
      '@type': 'Organization',
      name: 'Goodfine',
      alternateName: 'Goodfine Coatings',
      foundingDate: '2010',
      url: 'https://goodfine.in',
      logo: 'https://goodfine.in/logo.png',
      description:
        'Indian manufacturer of industrial-grade wood coatings, PU finishes, NC paints, wood stains, defect-repair fillers, and retarder thinners with German technology standards.',
      knowsAbout: [
        'Wood Coating Formulations',
        'PU Paint Systems',
        'NC Lacquers and Sealers',
        'Wood Staining and Dyes',
        'Retarder Thinners',
        'Furniture Finishing Solutions',
      ],
      areaServed: 'IN',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Mission />
      <Doctors />
      <Team />
      <Testimonials />
    </>
  )
}

export default Page
