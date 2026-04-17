import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getConfig, allSlugs } from '@/lib/registry'
import { locale, t } from '@/lib/i18n'
import ConverterWidget from '@/components/ConverterWidget'
import PopularLinks from '@/components/PopularLinks'
import AdZone from '@/components/AdZone'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cfg = getConfig(params.slug)
  if (!cfg) return {}
  const name = locale === 'fr' ? cfg.nameFr : cfg.nameEn
  const siteName = t('site_name')
  const title = locale === 'fr'
    ? `${name} — Outil Gratuit en Ligne | ${siteName}`
    : `${name} — Free Online Tool | ${siteName}`
  const description = locale === 'fr' ? cfg.descriptionFr : cfg.descriptionEn
  return {
    title,
    description,
    alternates: { canonical: `/${params.slug}/` },
    openGraph: { title, description, url: `/${params.slug}/` },
  }
}

export default function ConverterPage({ params }: Props) {
  const cfg = getConfig(params.slug)
  if (!cfg) notFound()

  // Strip the non-serializable convert function before passing to the Client Component
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { convert: _convert, ...cfgData } = cfg

  const name = locale === 'fr' ? cfg.nameFr : cfg.nameEn
  const description = locale === 'fr' ? cfg.descriptionFr : cfg.descriptionEn
  const homeLabel = t('breadcrumb_home')

  return (
    <>
      {/* Zone 0: Sticky bottom — mobile only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-center bg-white border-t border-card-border py-1">
        <AdZone zone={0} />
      </div>

      {/* Zone 1: Leaderboard — desktop only */}
      <div className="hidden md:flex justify-center py-3 bg-white border-b border-card-border">
        <AdZone zone={1} />
      </div>

      {/* Zone 2: Above widget — mobile only */}
      <div className="md:hidden flex justify-center py-2 px-4">
        <AdZone zone={2} />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 pb-16 md:pb-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-2 mb-4">
          <Link href="/" className="hover:text-accent">{homeLabel}</Link>
          <span className="mx-2">&rsaquo;</span>
          <span className="text-text-1">{name}</span>
        </nav>

        <div className="flex gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-text-1 mb-2">{name}</h1>
            <p className="text-text-2 mb-6">{description}</p>

            <ConverterWidget config={cfgData} />
            <PopularLinks links={cfg.popularLinks} categorySlug={params.slug} />

            {/* Zone 3: Below widget */}
            <div className="flex justify-center my-6">
              <AdZone zone={3} />
            </div>

            {/* Content sections */}
            <section className="text-text-1">
              <h2 className="text-xl font-semibold mt-8 mb-3">{t('how_it_works')}</h2>
              <ol className="list-decimal list-inside space-y-2 text-text-2">
                <li>{t('how_step_1')}</li>
                <li>{t('how_step_2')}</li>
                <li>{t('how_step_3')}</li>
                <li>{t('how_step_4')}</li>
              </ol>

              <h2 className="text-xl font-semibold mt-8 mb-3">{t('faq')}</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-text-1">{t('faq_q1')}</h3>
                  <p className="text-text-2 mt-1">{t('faq_a1')}</p>
                </div>
                <div>
                  <h3 className="font-medium text-text-1">{t('faq_q2')}</h3>
                  <p className="text-text-2 mt-1">{t('faq_a2')}</p>
                </div>
                <div>
                  <h3 className="font-medium text-text-1">{t('faq_q3')}</h3>
                  <p className="text-text-2 mt-1">{t('faq_a3')}</p>
                </div>
              </div>
            </section>

            {/* Zone 4: Mid-content */}
            <div className="flex justify-center my-6">
              <AdZone zone={4} />
            </div>
          </div>

          {/* Sidebar — desktop only */}
          <aside className="hidden md:flex flex-col gap-6 w-72 flex-shrink-0">
            <AdZone zone={5} />

            <div className="bg-white border border-card-border rounded-lg p-4">
              <h3 className="font-semibold text-sm text-text-1 mb-3">{t('sidebar_popular', { name: name.toLowerCase() })}</h3>
              <div className="space-y-2">
                {cfg.popularLinks.slice(0, 8).map((link, i) => {
                  const label = locale === 'fr' ? link.labelFr : link.labelEn
                  return (
                    <Link
                      key={i}
                      href={`/${params.slug}/?from=${link.fromCode}&to=${link.toCode}`}
                      className="block text-accent text-sm hover:underline truncate"
                    >
                      {label}
                    </Link>
                  )
                })}
              </div>
            </div>

            <AdZone zone={6} />
          </aside>
        </div>
      </div>
    </>
  )
}
