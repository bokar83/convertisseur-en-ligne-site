import { t } from '@/lib/i18n'

export default function Footer() {
  return (
    <footer className="bg-nav text-gray-400 mt-12 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center text-sm">
        <p>{t('footer_copy')}</p>
      </div>
    </footer>
  )
}
