import { t } from '@/lib/i18n'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: t('privacy_title') + ' | ' + t('site_name'),
  description: t('meta_description_privacy'),
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text-1 mb-6">{t('privacy_title')}</h1>
      <p className="text-text-2 leading-relaxed">{t('privacy_body')}</p>
    </div>
  )
}
