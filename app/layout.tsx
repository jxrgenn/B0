import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { locales } from '@/i18n/config'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Best Balkan Tours | Discover Albania & the Balkans',
  description: 'Authentic Balkan travel experiences. Explore Albania, Kosovo, North Macedonia & beyond with expert local guides. Custom tours, cultural immersion, unforgettable adventures.',
  keywords: 'Balkan tours, Albania tours, Kosovo travel, North Macedonia, Balkans travel, cultural tours, adventure travel',
  authors: [{ name: 'Best Balkan Tours' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bestbalkantours.com',
    siteName: 'Best Balkan Tours',
    title: 'Best Balkan Tours | Discover Albania & the Balkans',
    description: 'Authentic Balkan travel experiences. Explore Albania, Kosovo, North Macedonia & beyond with expert local guides.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function RootLayout({
  children,
  params: { locale }
}: Readonly<{
  children: React.ReactNode
  params: { locale: string }
}>) {
  return (
    <html lang={locale}>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
