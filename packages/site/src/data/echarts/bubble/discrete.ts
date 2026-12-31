import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import { bubbleDiscreteData as data } from '../../datasets/bubble'

export const option: EChartsOption = createBubbleOptions(data, {
  sizeField: 'surplus',
  xAxisName: '2023 Annual Sales Figures',
})
