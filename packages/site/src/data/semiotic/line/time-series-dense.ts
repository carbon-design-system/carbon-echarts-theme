import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesDenseData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
