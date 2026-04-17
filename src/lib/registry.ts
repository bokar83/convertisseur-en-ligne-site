import { ConverterConfig } from '@/lib/types'
import { lengthConfig }      from '@/lib/converters/length'
import { weightConfig }      from '@/lib/converters/weight'
import { temperatureConfig } from '@/lib/converters/temperature'
import { volumeConfig }      from '@/lib/converters/volume'
import { speedConfig }       from '@/lib/converters/speed'
import { areaConfig }        from '@/lib/converters/area'
import { timeConfig }        from '@/lib/converters/time'
import { pressureConfig }    from '@/lib/converters/pressure'
import { energyConfig }      from '@/lib/converters/energy'
import { fuelConfig }        from '@/lib/converters/fuel'

const locale = process.env.NEXT_PUBLIC_LOCALE === 'fr' ? 'fr' : 'en'

const frSlugs: Record<string, string> = {
  'length-converter':            'convertisseur-de-longueur',
  'weight-converter':            'convertisseur-de-poids',
  'temperature-converter':       'convertisseur-de-temperature',
  'volume-converter':            'convertisseur-de-volume',
  'speed-converter':             'convertisseur-de-vitesse',
  'area-converter':              'convertisseur-de-surface',
  'time-converter':              'convertisseur-de-temps',
  'pressure-converter':          'convertisseur-de-pression',
  'energy-converter':            'convertisseur-d-energie',
  'fuel-consumption-converter':  'convertisseur-de-consommation',
}

export const allConfigs: ConverterConfig[] = [
  lengthConfig,
  weightConfig,
  temperatureConfig,
  volumeConfig,
  speedConfig,
  areaConfig,
  timeConfig,
  pressureConfig,
  energyConfig,
  fuelConfig,
]

export const registry: Record<string, ConverterConfig> = {}
for (const cfg of allConfigs) {
  const key = locale === 'fr' ? frSlugs[cfg.slug] : cfg.slug
  registry[key] = cfg
}

export const allSlugs = (): string[] => Object.keys(registry)
export const getConfig = (slug: string): ConverterConfig | undefined => registry[slug]
