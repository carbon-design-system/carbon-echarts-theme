import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaBoundedData as data } from '../../datasets/area'

// `bounds` fills the band between each row's `min` and `max` and draws `value` as a line.
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'catmullRom',
  xLabel: '2023 Annual Sales Figures',
  showLegend: false,
  bounds: true,
}
