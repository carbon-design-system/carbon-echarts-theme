import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaTimeSeriesData as data } from '../../datasets/area'

export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
