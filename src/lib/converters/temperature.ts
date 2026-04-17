import { ConverterConfig } from '@/lib/types'

function convertTemp(value: number, from: string, to: string): number {
  if (from === to) return value
  let celsius: number
  if (from === 'C') celsius = value
  else if (from === 'F') celsius = (value - 32) * 5 / 9
  else celsius = value - 273.15
  if (to === 'C') return celsius
  if (to === 'F') return celsius * 9 / 5 + 32
  return celsius + 273.15
}

export const temperatureConfig: ConverterConfig = {
  slug: 'temperature-converter',
  category: 'temperature',
  nameEn: 'Temperature Converter',
  nameFr: 'Convertisseur de Température',
  descriptionEn: 'Convert between Celsius, Fahrenheit, and Kelvin.',
  descriptionFr: 'Convertissez entre Celsius, Fahrenheit et Kelvin.',
  units: [
    { code: 'C', labelEn: 'Celsius',    labelFr: 'Celsius' },
    { code: 'F', labelEn: 'Fahrenheit', labelFr: 'Fahrenheit' },
    { code: 'K', labelEn: 'Kelvin',     labelFr: 'Kelvin' },
  ],
  defaultFrom: 'C',
  defaultTo: 'F',
  convert: convertTemp,
  popularLinks: [
    { fromCode: 'C', toCode: 'F', labelEn: 'Celsius to Fahrenheit',  labelFr: 'Celsius en Fahrenheit' },
    { fromCode: 'F', toCode: 'C', labelEn: 'Fahrenheit to Celsius',  labelFr: 'Fahrenheit en Celsius' },
    { fromCode: 'C', toCode: 'K', labelEn: 'Celsius to Kelvin',      labelFr: 'Celsius en Kelvin' },
    { fromCode: 'K', toCode: 'C', labelEn: 'Kelvin to Celsius',      labelFr: 'Kelvin en Celsius' },
    { fromCode: 'F', toCode: 'K', labelEn: 'Fahrenheit to Kelvin',   labelFr: 'Fahrenheit en Kelvin' },
    { fromCode: 'K', toCode: 'F', labelEn: 'Kelvin to Fahrenheit',   labelFr: 'Kelvin en Fahrenheit' },
    { fromCode: 'C', toCode: 'F', labelEn: '0 C to F',               labelFr: '0 C en F' },
    { fromCode: 'C', toCode: 'F', labelEn: '100 C to F',             labelFr: '100 C en F' },
    { fromCode: 'F', toCode: 'C', labelEn: '32 F to C',              labelFr: '32 F en C' },
    { fromCode: 'F', toCode: 'C', labelEn: '212 F to C',             labelFr: '212 F en C' },
    { fromCode: 'C', toCode: 'F', labelEn: 'body temperature C to F',labelFr: 'température corporelle C en F' },
    { fromCode: 'C', toCode: 'F', labelEn: 'freezing point C to F',  labelFr: 'point de congélation C en F' },
    { fromCode: 'C', toCode: 'F', labelEn: 'boiling point C to F',   labelFr: "point d'ébullition C en F" },
    { fromCode: 'K', toCode: 'C', labelEn: '0 K to C',               labelFr: '0 K en C' },
    { fromCode: 'K', toCode: 'F', labelEn: '0 K to F',               labelFr: '0 K en F' },
    { fromCode: 'C', toCode: 'K', labelEn: '0 C to K',               labelFr: '0 C en K' },
    { fromCode: 'C', toCode: 'K', labelEn: '100 C to K',             labelFr: '100 C en K' },
    { fromCode: 'F', toCode: 'K', labelEn: '32 F to K',              labelFr: '32 F en K' },
    { fromCode: 'F', toCode: 'K', labelEn: '212 F to K',             labelFr: '212 F en K' },
    { fromCode: 'K', toCode: 'F', labelEn: '273.15 K to F',          labelFr: '273.15 K en F' },
  ],
}
