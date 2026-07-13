import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { SiteData } from '@/types'

export default async function Footer({ data, locale }: { data: SiteData; locale: string }) {
  const t = await getTranslations('footer')
  const phoneHref = `tel:${data.phone.replace(/\D/g, '')}`

  return (
    <footer className="bg-navy-dark text-white pt-12 pb-6">
      <div className="container-fw">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="font-serif text-gold-light text-xl font-bold mb-3">{data.name}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Sample startup page for a modern personal injury and criminal defense law practice.
            </p>
            <div className="flex gap-3">
              <Link href={`/${locale}`} className="text-xs border border-white/20 rounded-full px-3 py-1 hover:border-gold-light hover:text-gold-light transition-colors uppercase">EN</Link>
              <Link href={locale === 'en' ? `/es` : `/en`} className="text-xs border border-white/20 rounded-full px-3 py-1 hover:border-gold-light hover:text-gold-light transition-colors uppercase">ES</Link>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-gold-light font-bold mb-3">{t('practiceAreas')}</h4>
            <ul className="space-y-1.5">
              {data.practiceAreas.slice(0, 4).map((a) => (
                <li key={a._id}>
                  {a.slug ? (
                    <Link href={`/${locale}/practice-areas/${a.slug}`} className="text-slate-400 text-sm hover:text-gold-light transition-colors">
                      {a.title}
                    </Link>
                  ) : (
                    <span className="text-slate-400 text-sm">{a.title}</span>
                  )}
                </li>
              ))}
              <li><Link href={`/${locale}/attorneys`} className="text-slate-400 text-sm hover:text-gold-light transition-colors">Attorneys</Link></li>
              <li><Link href={`/${locale}/blog`} className="text-slate-400 text-sm hover:text-gold-light transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold-light font-bold mb-3">{t('contact')}</h4>
            <ul className="space-y-1.5 text-sm">
              <li><a href={phoneHref} className="text-slate-400 hover:text-gold-light transition-colors">{data.phone}</a></li>
              <li><a href={`mailto:${data.email}`} className="text-slate-400 hover:text-gold-light transition-colors">{data.email}</a></li>
              <li className="text-slate-400">{data.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold-light font-bold mb-3">{t('officeHours')}</h4>
            <ul className="space-y-1.5">
              {data.officeHours.map((h) => (
                <li key={h} className="text-slate-400 text-sm">{h}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-slate-500 text-xs leading-relaxed">{data.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
