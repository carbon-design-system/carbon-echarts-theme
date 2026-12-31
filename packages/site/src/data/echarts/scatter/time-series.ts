import type { EChartsOption } from 'echarts'
import { createScatterOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesData as data } from '../../datasets/line'

export const option: EChartsOption = createScatterOptions(data, {
  timeSeries: true,
  xAxisName: '2019 Annual Sales Figures',
})
