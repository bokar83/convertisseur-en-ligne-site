'use client'
import { useState, useCallback } from 'react'
import { ConverterConfigData } from '@/lib/types'
import { convertFns } from '@/lib/convertFns'
import { t, locale } from '@/lib/i18n'

interface Props {
  config: ConverterConfigData
}

export default function ConverterWidget({ config }: Props) {
  const [inputVal, setInputVal] = useState('1')
  const [fromCode, setFromCode] = useState(config.defaultFrom)
  const [toCode, setToCode]     = useState(config.defaultTo)

  const convertFn = convertFns[config.slug]

  const result = useCallback(() => {
    const num = parseFloat(inputVal)
    if (isNaN(num)) return ''
    if (!convertFn) return ''
    const converted = convertFn(num, fromCode, toCode)
    return parseFloat(converted.toPrecision(6)).toString()
  }, [inputVal, fromCode, toCode, convertFn])

  const swap = () => {
    setFromCode(toCode)
    setToCode(fromCode)
  }

  const unitLabel = (code: string) => {
    const unit = config.units.find((u) => u.code === code)
    if (!unit) return code
    return locale === 'fr' ? unit.labelFr : unit.labelEn
  }

  return (
    <div className="bg-white border border-card-border rounded-lg p-6 shadow-sm">
      <div className="flex gap-3 items-center mb-3">
        <div className="flex-1">
          <label className="block text-xs text-text-2 mb-1">{t('converter_from')}</label>
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-full border border-card-border rounded px-3 py-2 text-text-1 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div className="flex-1">
          <label className="block text-xs text-text-2 mb-1">&nbsp;</label>
          <select
            value={fromCode}
            onChange={(e) => setFromCode(e.target.value)}
            className="w-full border border-card-border rounded px-3 py-2 text-text-1 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {config.units.map((u) => (
              <option key={u.code} value={u.code}>
                {locale === 'fr' ? u.labelFr : u.labelEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-center mb-3">
        <button
          onClick={swap}
          className="text-accent text-sm hover:underline"
          aria-label={t('converter_swap')}
        >
          &#8645; {t('converter_swap')}
        </button>
      </div>

      <div className="flex gap-3 items-center mb-4">
        <div className="flex-1">
          <label className="block text-xs text-text-2 mb-1">{t('converter_to')}</label>
          <input
            type="text"
            readOnly
            value={result()}
            className="w-full border border-card-border rounded px-3 py-2 bg-blue-50 text-text-1 font-medium"
          />
        </div>
        <div className="flex-1">
          <label className="block text-xs text-text-2 mb-1">&nbsp;</label>
          <select
            value={toCode}
            onChange={(e) => setToCode(e.target.value)}
            className="w-full border border-card-border rounded px-3 py-2 text-text-1 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {config.units.map((u) => (
              <option key={u.code} value={u.code}>
                {locale === 'fr' ? u.labelFr : u.labelEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result() && (
        <p className="text-center text-sm text-text-2">
          {inputVal} {unitLabel(fromCode)} = <span className="font-semibold text-text-1">{result()} {unitLabel(toCode)}</span>
        </p>
      )}
    </div>
  )
}
