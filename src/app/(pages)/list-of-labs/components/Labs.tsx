import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import lab1 from '@/assets/images/labs/1.png'
import lab2 from '@/assets/images/labs/2.png'
import lab3 from '@/assets/images/labs/3.png'
import lab4 from '@/assets/images/labs/4.png'
import lab5 from '@/assets/images/labs/5.png'
import lab6 from '@/assets/images/labs/6.png'

export type LabsType = {
  image: StaticImageData
  title: string
  email: string
  phone: string
  phoneRaw: string
  address: string
  link: string
}

const labsData: LabsType[] = [
  {
    image: lab1,
    title: 'Wood Stain Range',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Trade and bulk wood stain enquiries',
    link: '/products/category/wood-stain',
  },
  {
    image: lab2,
    title: 'Wood Filler Solutions',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Surface preparation and filling support',
    link: '/products/category/wood-filler',
  },
  {
    image: lab3,
    title: 'NC Paint Finishes',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Furniture and workshop finishing enquiries',
    link: '/products/category/nc-paint',
  },
  {
    image: lab4,
    title: 'Packing Thinners',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Compatible thinner and application support',
    link: '/products/category/packing-thinner',
  },
  {
    image: lab5,
    title: 'PU Coatings',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Durable polyurethane coating enquiries',
    link: '/products/category/pu-coating',
  },
  {
    image: lab6,
    title: 'Premium Wood Finish',
    email: 'info@goodfine.in',
    phone: '+91 8860880940',
    phoneRaw: '+918860880940',
    address: 'Premium product and bulk finish enquiries',
    link: '/products/premium-wood-finish',
  },
]

const Labs = () => {
  return (
    <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
      <div className="container-fluid">
        <div className="grid gap-5 md:grid-cols-2">
          {labsData.map((lab, index) => (
            <div key={index}>
              <div className="group relative rounded-2xl bg-white p-5">
                <Link href={lab.link} className="absolute inset-0 z-1" />

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="h-75 overflow-hidden rounded-2xl">
                    <Image src={lab.image} alt="Lab Image" className="size-full object-cover transition-all duration-500 group-hover:scale-110" />
                  </div>

                  <div className="flex h-full flex-col">
                    <h2 className="text-[30px] font-medium">{lab.title}</h2>

                    <div className="mt-auto space-y-2.5 *:flex">
                      <a href={`mailto:${lab.email}`} className="text-default-950 hover:text-primary">
                        {lab.email}
                      </a>
                      <a href={`tel:${lab.phoneRaw}`} className="text-default-950 hover:text-primary">
                        {lab.phone}
                      </a>
                      <a href="/contact" className="lab-address">
                        {lab.address}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Labs
