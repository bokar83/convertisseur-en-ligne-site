import Link from 'next/link'
import { PopularLink } from '@/lib/types'
import { locale } from '@/lib/i18n'

interface Props {
  links: PopularLink[]
  categorySlug: string
}

export default function PopularLinks({ links, categorySlug }: Props) {
  return (
    <div className="mt-6">
      <h2 className="text-sm font-semibold text-text-2 uppercase tracking-wide mb-3">
        Popular conversions
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {links.map((link, i) => {
          const label = locale === 'fr' ? link.labelFr : link.labelEn
          const href = `/${categorySlug}/?from=${link.fromCode}&to=${link.toCode}`
          return (
            <Link
              key={i}
              href={href}
              className="text-accent text-sm hover:underline truncate"
            >
              {label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
