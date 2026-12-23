'use client'

import { preline } from '@/utils/preline'
import whatsappIcon from '@/assets/images/icons/whatsapp.png'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'
import Footer from '../footer/Footer'
import Topbar from '../topbar/Topbar'

const AppProvidersWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()

  useEffect(() => {
    preline.init()
  }, [])

  return (
    <>
      <Topbar />
      <main className={`site-layout w-full ${pathname === '/home' ? 'site-layout-home' : ''}`}>{children}</main>
      <Footer />
      <a
        href="https://wa.me/918860880940?text=Hello%20Goodfine%2C%20I%20want%20to%20make%20a%20product%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquiry Now on WhatsApp"
        className="group fixed right-4 bottom-4 z-[150] flex items-center justify-end sm:right-6 sm:bottom-6"
      >
        <span className="mr-3 translate-x-2 rounded-full bg-[#3c2219] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          Enquiry Now
        </span>
        <span className="flex size-14 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(60,34,25,0.28)] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 sm:size-16">
          <Image src={whatsappIcon} alt="" width={52} height={52} className="size-10 object-contain sm:size-12" priority />
        </span>
      </a>
    </>
  )
}

export default AppProvidersWrapper
