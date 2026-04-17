// Client-safe registry of convert functions, keyed by EN slug.
// Importing converter configs server-side and passing the convert fn to client
// is not allowed in Next.js App Router. This module provides the functions
// directly so client components can look them up by slug.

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

export const convertFns: Record<string, (value: number, from: string, to: string) => number> = {
  'length-converter':           lengthConfig.convert,
  'weight-converter':           weightConfig.convert,
  'temperature-converter':      temperatureConfig.convert,
  'volume-converter':           volumeConfig.convert,
  'speed-converter':            speedConfig.convert,
  'area-converter':             areaConfig.convert,
  'time-converter':             timeConfig.convert,
  'pressure-converter':         pressureConfig.convert,
  'energy-converter':           energyConfig.convert,
  'fuel-consumption-converter': fuelConfig.convert,
}
