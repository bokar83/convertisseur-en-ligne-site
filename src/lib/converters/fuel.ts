import { ConverterConfig } from '@/lib/types'

function toL100km(value: number, from: string): number {
  if (from === 'L100km') return value
  if (from === 'mpg')    return 235.215 / value
  if (from === 'kmL')    return 100 / value
  throw new Error(`Unknown fuel unit: ${from}`)
}

function fromL100km(value: number, to: string): number {
  if (to === 'L100km') return value
  if (to === 'mpg')    return 235.215 / value
  if (to === 'kmL')    return 100 / value
  throw new Error(`Unknown fuel unit: ${to}`)
}

export const fuelConfig: ConverterConfig = {
  slug: 'fuel-consumption-converter',
  category: 'fuel',
  nameEn: 'Fuel Consumption Converter',
  nameFr: 'Convertisseur de Consommation de Carburant',
  descriptionEn: 'Convert between L/100km, MPG (US), and km/L.',
  descriptionFr: 'Convertissez entre L/100km, MPG (US) et km/L.',
  units: [
    { code: 'L100km', labelEn: 'Liters per 100km', labelFr: 'Litres aux 100km' },
    { code: 'mpg',    labelEn: 'MPG (US)',          labelFr: 'MPG (US)' },
    { code: 'kmL',    labelEn: 'km per Liter',      labelFr: 'km par Litre' },
  ],
  defaultFrom: 'L100km',
  defaultTo: 'mpg',
  convert: (value, from, to) => fromL100km(toL100km(value, from), to),
  popularLinks: [
    { fromCode: 'L100km', toCode: 'mpg',    labelEn: 'L/100km to MPG',    labelFr: 'L/100km en MPG' },
    { fromCode: 'mpg',    toCode: 'L100km', labelEn: 'MPG to L/100km',    labelFr: 'MPG en L/100km' },
    { fromCode: 'kmL',    toCode: 'mpg',    labelEn: 'km/L to MPG',       labelFr: 'km/L en MPG' },
    { fromCode: 'mpg',    toCode: 'kmL',    labelEn: 'MPG to km/L',       labelFr: 'MPG en km/L' },
    { fromCode: 'L100km', toCode: 'kmL',    labelEn: 'L/100km to km/L',   labelFr: 'L/100km en km/L' },
    { fromCode: 'kmL',    toCode: 'L100km', labelEn: 'km/L to L/100km',   labelFr: 'km/L en L/100km' },
    { fromCode: 'L100km', toCode: 'mpg',    labelEn: '5 L/100km to MPG',  labelFr: '5 L/100km en MPG' },
    { fromCode: 'L100km', toCode: 'mpg',    labelEn: '7 L/100km to MPG',  labelFr: '7 L/100km en MPG' },
    { fromCode: 'L100km', toCode: 'mpg',    labelEn: '8 L/100km to MPG',  labelFr: '8 L/100km en MPG' },
    { fromCode: 'L100km', toCode: 'mpg',    labelEn: '10 L/100km to MPG', labelFr: '10 L/100km en MPG' },
    { fromCode: 'mpg',    toCode: 'L100km', labelEn: '25 MPG to L/100km', labelFr: '25 MPG en L/100km' },
    { fromCode: 'mpg',    toCode: 'L100km', labelEn: '30 MPG to L/100km', labelFr: '30 MPG en L/100km' },
    { fromCode: 'mpg',    toCode: 'L100km', labelEn: '35 MPG to L/100km', labelFr: '35 MPG en L/100km' },
    { fromCode: 'mpg',    toCode: 'L100km', labelEn: '40 MPG to L/100km', labelFr: '40 MPG en L/100km' },
    { fromCode: 'kmL',    toCode: 'L100km', labelEn: '10 km/L to L/100km',labelFr: '10 km/L en L/100km' },
    { fromCode: 'kmL',    toCode: 'L100km', labelEn: '15 km/L to L/100km',labelFr: '15 km/L en L/100km' },
    { fromCode: 'kmL',    toCode: 'mpg',    labelEn: '10 km/L to MPG',    labelFr: '10 km/L en MPG' },
    { fromCode: 'kmL',    toCode: 'mpg',    labelEn: '15 km/L to MPG',    labelFr: '15 km/L en MPG' },
    { fromCode: 'mpg',    toCode: 'kmL',    labelEn: '30 MPG to km/L',    labelFr: '30 MPG en km/L' },
    { fromCode: 'mpg',    toCode: 'kmL',    labelEn: '40 MPG to km/L',    labelFr: '40 MPG en km/L' },
  ],
}
