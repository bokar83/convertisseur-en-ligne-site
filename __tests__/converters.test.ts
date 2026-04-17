import { lengthConfig } from '@/lib/converters/length'
import { weightConfig } from '@/lib/converters/weight'
import { temperatureConfig } from '@/lib/converters/temperature'
import { volumeConfig } from '@/lib/converters/volume'
import { speedConfig } from '@/lib/converters/speed'
import { areaConfig } from '@/lib/converters/area'
import { timeConfig } from '@/lib/converters/time'
import { pressureConfig } from '@/lib/converters/pressure'
import { energyConfig } from '@/lib/converters/energy'
import { fuelConfig } from '@/lib/converters/fuel'

const approx = (a: number, b: number, tol = 0.001) =>
  expect(Math.abs(a - b)).toBeLessThan(tol)

describe('Length', () => {
  it('1 m = 100 cm', () => approx(lengthConfig.convert(1, 'm', 'cm'), 100))
  it('1 m = 3.28084 ft', () => approx(lengthConfig.convert(1, 'm', 'ft'), 3.28084))
  it('1 km = 0.621371 mi', () => approx(lengthConfig.convert(1, 'km', 'mi'), 0.621371))
  it('1 in = 2.54 cm', () => approx(lengthConfig.convert(1, 'in', 'cm'), 2.54))
})

describe('Weight', () => {
  it('1 kg = 1000 g', () => approx(weightConfig.convert(1, 'kg', 'g'), 1000))
  it('1 kg = 2.20462 lb', () => approx(weightConfig.convert(1, 'kg', 'lb'), 2.20462))
  it('1 lb = 16 oz', () => approx(weightConfig.convert(1, 'lb', 'oz'), 16))
  it('1 t = 1000 kg', () => approx(weightConfig.convert(1, 't', 'kg'), 1000))
})

describe('Temperature', () => {
  it('0 C = 32 F', () => approx(temperatureConfig.convert(0, 'C', 'F'), 32))
  it('100 C = 212 F', () => approx(temperatureConfig.convert(100, 'C', 'F'), 212))
  it('0 C = 273.15 K', () => approx(temperatureConfig.convert(0, 'C', 'K'), 273.15))
  it('32 F = 0 C', () => approx(temperatureConfig.convert(32, 'F', 'C'), 0))
})

describe('Volume', () => {
  it('1 L = 1000 mL', () => approx(volumeConfig.convert(1, 'L', 'mL'), 1000))
  it('1 gal = 3.78541 L', () => approx(volumeConfig.convert(1, 'gal', 'L'), 3.78541))
  it('1 cup = 236.588 mL', () => approx(volumeConfig.convert(1, 'cup', 'mL'), 236.588))
})

describe('Speed', () => {
  it('1 km/h = 0.621371 mph', () => approx(speedConfig.convert(1, 'km/h', 'mph'), 0.621371))
  it('1 m/s = 3.6 km/h', () => approx(speedConfig.convert(1, 'm/s', 'km/h'), 3.6))
  it('1 knot = 1.852 km/h', () => approx(speedConfig.convert(1, 'knot', 'km/h'), 1.852))
})

describe('Area', () => {
  it('1 m2 = 10000 cm2', () => approx(areaConfig.convert(1, 'm2', 'cm2'), 10000))
  it('1 acre = 4046.86 m2', () => approx(areaConfig.convert(1, 'acre', 'm2'), 4046.86))
  it('1 ha = 10000 m2', () => approx(areaConfig.convert(1, 'ha', 'm2'), 10000))
})

describe('Time', () => {
  it('1 h = 60 min', () => approx(timeConfig.convert(1, 'h', 'min'), 60))
  it('1 day = 24 h', () => approx(timeConfig.convert(1, 'day', 'h'), 24))
  it('1 week = 7 day', () => approx(timeConfig.convert(1, 'week', 'day'), 7))
})

describe('Pressure', () => {
  it('1 atm = 101325 Pa', () => approx(pressureConfig.convert(1, 'atm', 'Pa'), 101325))
  it('1 bar = 100000 Pa', () => approx(pressureConfig.convert(1, 'bar', 'Pa'), 100000))
  it('1 psi = 6894.76 Pa', () => approx(pressureConfig.convert(1, 'psi', 'Pa'), 6894.76))
})

describe('Energy', () => {
  it('1 kJ = 1000 J', () => approx(energyConfig.convert(1, 'kJ', 'J'), 1000))
  it('1 kcal = 4184 J', () => approx(energyConfig.convert(1, 'kcal', 'J'), 4184))
  it('1 kWh = 3600000 J', () => approx(energyConfig.convert(1, 'kWh', 'J'), 3600000))
})

describe('Fuel', () => {
  it('10 L/100km = 23.5215 mpg', () => approx(fuelConfig.convert(10, 'L100km', 'mpg'), 23.5215, 0.01))
  it('1 km/L = 2.35215 mpg', () => approx(fuelConfig.convert(1, 'kmL', 'mpg'), 2.35215, 0.01))
})
