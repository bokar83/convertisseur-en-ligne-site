// src/lib/types.ts
export interface Unit {
  code: string
  labelEn: string
  labelFr: string
}

export interface PopularLink {
  fromCode: string
  toCode: string
  labelEn: string
  labelFr: string
}

// Serializable config — safe to pass from Server to Client Components
export interface ConverterConfigData {
  slug: string
  category: string
  nameEn: string
  nameFr: string
  descriptionEn: string
  descriptionFr: string
  units: Unit[]
  defaultFrom: string
  defaultTo: string
  popularLinks: PopularLink[]
}

// Full config including the convert function — for server-side use only
export interface ConverterConfig extends ConverterConfigData {
  convert: (value: number, from: string, to: string) => number
}
