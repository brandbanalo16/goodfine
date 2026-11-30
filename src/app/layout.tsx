import '@/assets/css/style.css'
import favicon from '@/assets/images/favicon.ico'
import AppProvidersWrapper from '@/components/wrappers/AppProvidersWrapper'
import { DEFAULT_PAGE_TITLE } from '@/config/constants'
import type { Metadata } from 'next'
import { Golos_Text } from 'next/font/google'

const golosText = Golos_Text({
  variable: '--font-golos-text',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: `%s | ${DEFAULT_PAGE_TITLE}`,
    default: DEFAULT_PAGE_TITLE,
  },
  icons: { icon: favicon.src },
  description:
    'Goodfine is a premier manufacturer and supplier of advanced German technology wood coatings, PU finishes, NC paints, stains, sealers, and retarder thinners.',
  keywords: [
    'wood coating manufacturer',
    'wood finish supplier',
    'PU wood coating',
    'NC paints',
    'wood stains',
    'wood fillers',
    'retarder thinner',
    'industrial wood coatings India',
    'furniture paint manufacturer',
    'Goodfine',
  ],
  authors: [{ name: 'Goodfine' }],
  robots: 'index, follow',
}

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <html lang="en" className={`${golosText.variable} antialiased`}>
      <body suppressHydrationWarning>
        <AppProvidersWrapper>{children}</AppProvidersWrapper>
      </body>
    </html>
  )
}

export default RootLayout
