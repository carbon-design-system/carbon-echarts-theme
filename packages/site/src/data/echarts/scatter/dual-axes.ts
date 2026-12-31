import type { EChartsOption } from 'echarts'
import { createScatterOptions } from '@carbon/echarts-theme/presets'
import { scatterDualAxesRowsData as data } from '../../datasets/scatter'

// The Products series goes on the secondary (right) Y axis.
export const option: EChartsOption = createScatterOptions(data, {
  secondaryGroups: ['Products'],
  yAxisName: 'order count',
  secondaryYAxisName: 'product count',
})
