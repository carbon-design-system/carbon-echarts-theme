import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { meterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  total: 100,
  peak: 80,
  statusRanges: [
    { range: [0, 50], status: 'success' },
    { range: [50, 60], status: 'warning' },
    { range: [60, 100], status: 'danger' },
  ],
}
