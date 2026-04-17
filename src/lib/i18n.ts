// src/lib/i18n.ts
import en from '@/locales/en.json'
import fr from '@/locales/fr.json'

type Strings = typeof en
const locale = process.env.NEXT_PUBLIC_LOCALE === 'fr' ? 'fr' : 'en'
const strings: Strings = locale === 'fr' ? (fr as Strings) : en

export function t(key: keyof Strings, vars?: Record<string, string>): string {
  let val = strings[key] as string
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      val = val.replace(`{${k}}`, v)
    })
  }
  return val
}

export { locale }
