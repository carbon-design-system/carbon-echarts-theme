import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
  thresholds: [{ value: 55000, label: 'Custom label' }, { value: 10000 }],
}
