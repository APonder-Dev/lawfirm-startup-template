import type { Metadata } from 'next'
import { getSiteData } from '@/lib/site-data'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import PracticeAreas from '@/components/PracticeAreas'
import About from '@/components/About'
import Stats from '@/components/Stats'
import Process from '@/components/Process'
import Testimonial from '@/components/Testimonial'
import CaseResults from '@/components/CaseResults'
import Awards from '@/components/Awards'
import FAQ from '@/components/FAQ'
import SecondCTA from '@/components/SecondCTA'
import Footer from '@/components/Footer'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const data = await getSiteData()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://summitjusticelaw.com'

  const title = data.seo?.title ?? `${data.name} | Personal Injury & Criminal Defense`
  const description =
    data.seo?.description ??
    `${data.name} — professional legal representation for personal injury, car accidents, criminal defense, and DUI/DWI. Call ${data.phone}.`

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: { en: `${siteUrl}/en`, es: `${siteUrl}/es` },
    },
    openGraph: { title, description, url: `${siteUrl}/${locale}` },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const data = await getSiteData()
  const t = await getTranslations('cta')
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? ''

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: data.name,
    telephone: data.phone,
    email: data.email,
    address: { '@type': 'PostalAddress', streetAddress: data.address },
    url: siteUrl,
    openingHoursSpecification: data.officeHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      description: h,
    })),
    areaServed: 'US',
    knowsAbout: data.practiceAreas.map((a) => a.title),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header name={data.name} tagline={data.tagline} phone={data.phone} locale={locale} />
      <main id="main-content">
        <Hero hero={data.hero} phone={data.phone} />
        <PracticeAreas areas={data.practiceAreas} locale={locale} />
        <About about={data.about} />
        <Stats stats={data.stats} />
        <Process steps={data.process} />
        <Testimonial testimonial={data.testimonial} />
        {data.caseResults && data.caseResults.length > 0 && (
          <CaseResults results={data.caseResults} />
        )}
        {data.awards && data.awards.length > 0 && (
          <Awards awards={data.awards} />
        )}
        <FAQ faqs={data.faqs} />
        {data.secondCta && <SecondCTA secondCta={data.secondCta} />}

        <section className="py-20 text-center text-white bg-navy-dark relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.2),transparent_50%)]" />
          <div className="container-fw relative">
            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto mb-4">
              {t('heading')}
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto mb-8">{t('body')}</p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full bg-gold text-gray-900 font-extrabold hover:bg-gold-light transition-colors"
            >
              {t('button')}
            </a>
          </div>
        </section>
      </main>
      <Footer data={data} locale={locale} />
    </>
  )
}
