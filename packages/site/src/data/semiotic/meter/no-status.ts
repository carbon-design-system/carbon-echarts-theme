import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { meterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  total: 100,
  peak: 70,
}
