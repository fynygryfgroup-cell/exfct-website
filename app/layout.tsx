import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import GlobalFrame from '@/components/GlobalFrame'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'RTFCT',
  description: 'The Structural Layer for AI Compliance',
  openGraph: {
    title: 'RTFCT - The Structural Layer for AI Compliance',
    description: 'Real-time AI enforcement infrastructure. Active policy enforcement at inference time.',
    url: 'https://rtfct.io',
    siteName: 'RTFCT',
    images: [
      {
        url: 'https://rtfct.io/assets/slides/RFT-wordmark-white.svg',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RTFCT - The Structural Layer for AI Compliance',
    description: 'Real-time AI enforcement infrastructure. Active policy enforcement at inference time.',
    images: ['https://rtfct.io/assets/slides/RFT-wordmark-white.svg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} ${montserrat.variable}`}>
        <GlobalFrame>
          {children}
        </GlobalFrame>
      </body>
    </html>
  )
}