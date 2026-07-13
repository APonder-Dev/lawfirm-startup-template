'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

interface HeaderProps {
  name: string
  tagline: string
  phone: string
  locale: string
}

const sectionIds = ['home', 'practice-areas', 'about', 'process', 'faq']

export default function Header({ name, tagline, phone, locale }: HeaderProps) {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const phoneHref = `tel:${phone.replace(/\D/g, '')}`
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`

  const navLinks = [
    { href: isHome ? '#practice-areas' : `/${locale}#practice-areas`, label: t('practiceAreas') },
    { href: isHome ? '#about' : `/${locale}#about`, label: t('about') },
    { href: isHome ? '#process' : `/${locale}#process`, label: t('process') },
    { href: isHome ? '#faq' : `/${locale}#faq`, label: t('faq') },
    { href: `/${locale}/attorneys`, label: t('attorneys') },
    { href: `/${locale}/blog`, label: t('blog') },
  ]

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('#site-header')) closeMenu()
    }
    document.addEventListener('click', handleOutside)
    return () => document.removeEventListener('click', handleOutside)
  }, [closeMenu])

  useEffect(() => {
    if (!isHome) return
    const headerHeight = 88
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id) }) },
      { rootMargin: `-${headerHeight}px 0px -60% 0px`, threshold: 0 }
    )
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [isHome])

  const otherLocale = locale === 'en' ? 'es' : 'en'

  return (
    <>
      <div className="bg-navy-dark text-white text-sm py-2">
        <div className="container-fw flex flex-wrap justify-between gap-2">
          <span>Personal Injury &amp; Criminal Defense</span>
          <a href={phoneHref} className="text-gold-light font-bold">{phone}</a>
        </div>
      </div>

      <header id="site-header" className="sticky top-0 z-50 bg-navy/95 backdrop-blur-sm text-white border-b border-white/10">
        <div className="container-fw flex items-center justify-between gap-4 min-h-[72px]">
          <Link href={`/${locale}`} aria-label="Home" className="flex flex-col leading-tight shrink-0">
            <span className="font-serif text-xl font-bold">{name}</span>
            <span className="text-gold-light text-[0.7rem] uppercase tracking-widest mt-0.5">{tagline}</span>
          </Link>

          <button
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-11 h-10 border border-white/25 rounded-xl gap-1.5 shrink-0"
          >
            <span className={`block h-0.5 w-5 bg-white transition-transform origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition-transform origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

          <nav
            id="nav-menu"
            aria-label="Primary navigation"
            className={`absolute md:static top-[72px] left-[4%] right-[4%] bg-navy md:bg-transparent border md:border-0 border-white/15 rounded-2xl md:rounded-none p-4 md:p-0 flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 ${menuOpen ? 'flex' : 'hidden md:flex'}`}
          >
            {navLinks.map(({ href, label }) => {
              const isActive = isHome && activeId && href === `#${activeId}`
              return (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  aria-current={isActive ? 'page' : undefined}
                  className="text-sm text-white hover:text-gold-light transition-colors aria-[current=page]:text-gold-light"
                >
                  {label}
                </a>
              )
            })}

            {/* Language switcher */}
            <Link
              href={pathname.replace(`/${locale}`, `/${otherLocale}`)}
              className="text-xs border border-white/30 rounded-full px-3 py-1 hover:border-gold-light hover:text-gold-light transition-colors uppercase"
            >
              {otherLocale}
            </Link>

            <Link
              href={isHome ? '#contact' : `/${locale}#contact`}
              onClick={closeMenu}
              className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-full bg-gold text-gray-900 font-extrabold text-sm hover:bg-gold-light transition-colors"
            >
              {t('consultation')}
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
