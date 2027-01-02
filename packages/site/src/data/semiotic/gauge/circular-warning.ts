import type { SemioticGaugePresetOptions } from '@carbon/echarts-theme/semiotic'

export { gaugeData as data } from '../../datasets/gauge'

export const options: Omit<SemioticGaugePresetOptions, 'themeKey'> = {
  unit: '%',
  type: 'full',
  status: 'warning',
}
