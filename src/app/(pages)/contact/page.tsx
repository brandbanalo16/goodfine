import { Metadata } from 'next'
import Hero from './components/Hero'

export const metadata: Metadata = {
  title: 'Contact Us',
}

const Page = () => {
  return (
    <>
      <Hero />
    </>
  )
}

export default Page
