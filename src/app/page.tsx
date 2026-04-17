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

const categoryIcons: Record<string, string> = {
  'length':      '📏',
  'weight':      '⚖️',
  'temperature': '🌡️',
  'volume':      '🧪',
  'speed':       '💨',
  'area':        '📐',
  'time':        '⏱️',
  'pressure':    '🔵',
  'energy':      '⚡',
  'fuel':        '⛽',
}

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-1 mb-3">
          {t('hero_title')}
        </h1>
        <p className="text-text-2 text-lg">{t('hero_subtitle')}</p>
      </div>

      <h2 className="text-lg font-semibold text-text-1 mb-4">{t('all_categories')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
        {allConfigs.map((cfg) => {
          const slug = locale === 'fr' ? frSlugs[cfg.slug] : cfg.slug
          const name = locale === 'fr' ? cfg.nameFr : cfg.nameEn
          const icon = categoryIcons[cfg.category] ?? '🔢'
          return (
            <Link
              key={cfg.slug}
              href={`/${slug}/`}
              className="bg-white border border-card-border rounded-lg p-4 flex items-center gap-3 hover:border-accent hover:shadow-sm transition-all"
            >
              <span className="text-2xl">{icon}</span>
              <span className="font-medium text-text-1 text-sm">{name}</span>
            </Link>
          )
        })}
      </div>

      <h2 className="text-lg font-semibold text-text-1 mb-4">{t('popular_conversions')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {allConfigs.flatMap((cfg) => {
          const slug = locale === 'fr' ? frSlugs[cfg.slug] : cfg.slug
          return cfg.popularLinks.slice(0, 2).map((link, i) => {
            const label = locale === 'fr' ? link.labelFr : link.labelEn
            const href = `/${slug}/?from=${link.fromCode}&to=${link.toCode}`
            return (
              <Link key={`${cfg.slug}-${i}`} href={href} className="text-accent text-sm hover:underline truncate">
                {label}
              </Link>
            )
          })
        })}
      </div>
    </div>
  )
}
