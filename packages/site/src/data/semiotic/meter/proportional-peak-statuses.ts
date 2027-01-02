import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { propMeterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  proportional: true,
  total: 2000,
  unit: 'GB',
  peak: 1800,
  statusRanges: [
    { range: [0, 800], status: 'success' },
    { range: [800, 1800], status: 'warning' },
    { range: [1800, 2000], status: 'danger' },
  ],
}
