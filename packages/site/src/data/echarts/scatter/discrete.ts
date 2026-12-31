import type { EChartsOption } from 'echarts'
import { createScatterOptions } from '@carbon/echarts-theme/presets'
import { scatterDiscreteData as data } from '../../datasets/scatter'

export const option: EChartsOption = createScatterOptions(data, {
  xAxisName: '2019 Annual Sales Figures',
})
