import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import Analytics from '@/components/Analytics'
import CookieConsent from '@/components/CookieConsent'
import LiveChat from '@/components/LiveChat'
import '../globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://summitjusticelaw.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Summit Justice Law | Personal Injury & Criminal Defense',
    template: '%s | Summit Justice Law',
  },
  description:
    'Professional legal representation for personal injury, car accidents, criminal defense, and DUI/DWI. Request a free consultation today.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Summit Justice Law',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'en' | 'es')) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50 focus:bg-gold focus:text-gray-900 focus:font-bold focus:px-5 focus:py-3 focus:rounded-br-lg"
        >
          Skip to main content
        </a>
        <NextIntlClientProvider messages={messages}>
          {children}
          <CookieConsent />
          <LiveChat />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
