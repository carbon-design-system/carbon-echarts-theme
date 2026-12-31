import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import { bubbleLinearRowsData as data } from '../../datasets/bubble'

export const option: EChartsOption = createBubbleOptions(data, {
  sizeField: 'surplus',
  xAxisName: 'No. of employees',
  yAxisName: 'Annual sales',
})
