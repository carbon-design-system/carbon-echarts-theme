import type { EChartsOption } from 'echarts'
import { createScatterOptions } from '@carbon/echarts-theme/presets'
import { scatterLinearRowsData as data } from '../../datasets/scatter'

export const option: EChartsOption = createScatterOptions(data, {
  xAxisName: 'No. of employees',
  yAxisName: 'Annual sales',
})
