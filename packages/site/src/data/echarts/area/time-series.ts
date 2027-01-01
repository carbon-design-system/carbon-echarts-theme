import type { EChartsOption } from 'echarts'
import { createAreaOptions } from '@carbon/echarts-theme/presets'
import { areaTimeSeriesData as data } from '../../datasets/area'

export const option: EChartsOption = createAreaOptions(data, {
  timeSeries: true,
  yAxisLabel: 'Conversion rate',
  xAxisTitle: '2023 Annual Sales Figures',
})
