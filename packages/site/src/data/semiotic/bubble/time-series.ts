import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

export { bubbleTimeSeriesData as data } from '../../datasets/bubble'

export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  timeSeries: true,
  sizeField: 'surplus',
  xLabel: '2023 Annual Sales Figures',
}
