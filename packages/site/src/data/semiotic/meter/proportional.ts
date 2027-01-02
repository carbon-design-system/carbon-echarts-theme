import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { propMeterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  proportional: true,
  total: 2000,
  unit: 'GB',
}
