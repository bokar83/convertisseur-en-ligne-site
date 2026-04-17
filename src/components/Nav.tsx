'use client'
import Link from 'next/link'
import { t, locale } from '@/lib/i18n'
import { allConfigs } from '@/lib/registry'

const frSlugs: Record<string, string> = {
  'length-converter':            'convertisseur-de-longueur',
  'weight-converter':            'convertisseur-de-poids',
  'temperature-converter':       'convertisseur-de-temperature',
  'volume-converter':            'convertisseur-de-volume',
  'speed-converter':             'convertisseur-de-vitesse',
  'area-converter':              'convertisseur-de-surface',
  'time-converter':              'convertisseur-de-temps',
  'pressure-converter':          'convertisseur-de-pression',
  'energy-converter':            'convertisseur-d-energie',
  'fuel-consumption-converter':  'convertisseur-de-consommation',
}

export default function Nav() {
  const categoryLinks = allConfigs.slice(0, 6)

  return (
    <nav className="bg-nav text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg whitespace-nowrap">
          {t('site_name')}
        </Link>
        <div className="hidden md:flex items-center gap-4 text-sm">
          {categoryLinks.map((cfg) => {
            const slug = locale === 'fr' ? frSlugs[cfg.slug] : cfg.slug
            const name = locale === 'fr' ? cfg.nameFr : cfg.nameEn
            return (
              <Link key={cfg.slug} href={`/${slug}/`} className="hover:text-blue-300 transition-colors whitespace-nowrap">
                {name}
              </Link>
            )
          })}
        </div>
        <div className="flex-shrink-0 ml-4">
          <input
            type="search"
            placeholder={t('nav_search_placeholder')}
            className="bg-gray-700 text-white placeholder-gray-400 rounded px-3 py-1.5 text-sm w-40 md:w-52 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = (e.target as HTMLInputElement).value.trim()
                if (val) window.location.href = `/?q=${encodeURIComponent(val)}`
              }
            }}
          />
        </div>
      </div>
    </nav>
  )
}
