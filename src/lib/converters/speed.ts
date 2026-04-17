import { ConverterConfig } from '@/lib/types'

const toMps: Record<string, number> = {
  'km/h': 1 / 3.6,
  'mph':  0.44704,
  'm/s':  1,
  'knot': 0.514444,
}

export const speedConfig: ConverterConfig = {
  slug: 'speed-converter',
  category: 'speed',
  nameEn: 'Speed Converter',
  nameFr: 'Convertisseur de Vitesse',
  descriptionEn: 'Convert between km/h, mph, m/s, and knots.',
  descriptionFr: 'Convertissez entre km/h, mph, m/s et noeuds.',
  units: [
    { code: 'km/h', labelEn: 'Kilometer per hour', labelFr: 'Kilomètre par heure' },
    { code: 'mph',  labelEn: 'Mile per hour',       labelFr: 'Mile par heure' },
    { code: 'm/s',  labelEn: 'Meter per second',    labelFr: 'Mètre par seconde' },
    { code: 'knot', labelEn: 'Knot',                labelFr: 'Noeud' },
  ],
  defaultFrom: 'km/h',
  defaultTo: 'mph',
  convert: (value, from, to) => value * toMps[from] / toMps[to],
  popularLinks: [
    { fromCode: 'km/h', toCode: 'mph',  labelEn: 'km/h to mph',     labelFr: 'km/h en mph' },
    { fromCode: 'mph',  toCode: 'km/h', labelEn: 'mph to km/h',     labelFr: 'mph en km/h' },
    { fromCode: 'm/s',  toCode: 'km/h', labelEn: 'm/s to km/h',     labelFr: 'm/s en km/h' },
    { fromCode: 'km/h', toCode: 'm/s',  labelEn: 'km/h to m/s',     labelFr: 'km/h en m/s' },
    { fromCode: 'knot', toCode: 'km/h', labelEn: 'knots to km/h',   labelFr: 'noeuds en km/h' },
    { fromCode: 'km/h', toCode: 'knot', labelEn: 'km/h to knots',   labelFr: 'km/h en noeuds' },
    { fromCode: 'mph',  toCode: 'm/s',  labelEn: 'mph to m/s',      labelFr: 'mph en m/s' },
    { fromCode: 'm/s',  toCode: 'mph',  labelEn: 'm/s to mph',      labelFr: 'm/s en mph' },
    { fromCode: 'knot', toCode: 'mph',  labelEn: 'knots to mph',    labelFr: 'noeuds en mph' },
    { fromCode: 'mph',  toCode: 'knot', labelEn: 'mph to knots',    labelFr: 'mph en noeuds' },
    { fromCode: 'knot', toCode: 'm/s',  labelEn: 'knots to m/s',    labelFr: 'noeuds en m/s' },
    { fromCode: 'm/s',  toCode: 'knot', labelEn: 'm/s to knots',    labelFr: 'm/s en noeuds' },
    { fromCode: 'km/h', toCode: 'mph',  labelEn: '100 km/h to mph', labelFr: '100 km/h en mph' },
    { fromCode: 'mph',  toCode: 'km/h', labelEn: '60 mph to km/h',  labelFr: '60 mph en km/h' },
    { fromCode: 'km/h', toCode: 'mph',  labelEn: '120 km/h to mph', labelFr: '120 km/h en mph' },
    { fromCode: 'mph',  toCode: 'km/h', labelEn: '100 mph to km/h', labelFr: '100 mph en km/h' },
    { fromCode: 'km/h', toCode: 'm/s',  labelEn: '100 km/h to m/s', labelFr: '100 km/h en m/s' },
    { fromCode: 'm/s',  toCode: 'km/h', labelEn: '10 m/s to km/h',  labelFr: '10 m/s en km/h' },
    { fromCode: 'knot', toCode: 'mph',  labelEn: '20 knots to mph', labelFr: '20 noeuds en mph' },
    { fromCode: 'mph',  toCode: 'knot', labelEn: '60 mph to knots', labelFr: '60 mph en noeuds' },
  ],
}
