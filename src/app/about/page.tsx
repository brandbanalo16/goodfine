import Cta from '@/app/about/components/Cta'
import Doctors from '@/app/about/components/Doctors'
import Hero from '@/app/about/components/Hero'
import Mission from '@/app/about/components/Mission'
import Team from '@/app/about/components/Team'
import Testimonial from '@/app/about/components/Testimonial'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'About Us | Goodfine Premium Wood Coatings & Industrial Finishes' },
  description:
    'Learn about Goodfine, formerly Vikas Chemicals — pioneering high-performance wood coatings, stains, thinners, and decorative finishes for furniture manufacturers and architects.',
}

const Page = () => {
  return (
    <>
      <Hero />
      <Mission />
      <Doctors />
      <Team />
      <Testimonial />
      <Cta />
    </>
  )
}

export default Page
