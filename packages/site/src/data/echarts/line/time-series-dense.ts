import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesDenseData as data } from '../../datasets/line'

export const option: EChartsOption = createTimeSeriesLineOptions(data, {
  smooth: true,
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
})
