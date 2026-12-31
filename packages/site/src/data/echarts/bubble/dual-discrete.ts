import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import { bubbleDualDiscreteData as data } from '../../datasets/bubble'

export const option: EChartsOption = createBubbleOptions(data, {
  sizeField: 'value',
  dualDiscrete: { xField: 'problem', yField: 'product' },
  xAxisName: 'Problems',
  yAxisName: 'Products',
})
