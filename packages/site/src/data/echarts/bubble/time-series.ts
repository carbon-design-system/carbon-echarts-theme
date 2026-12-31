import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import { bubbleTimeSeriesData as data } from '../../datasets/bubble'

export const option: EChartsOption = createBubbleOptions(data, {
  timeSeries: true,
  sizeField: 'surplus',
  xAxisName: '2023 Annual Sales Figures',
})
