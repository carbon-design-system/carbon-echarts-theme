import type { EChartsOption } from 'echarts'
import { createAreaOptions } from '@carbon/echarts-theme/presets'
import { areaDiscreteData as data } from '../../datasets/area'

export const option: EChartsOption = createAreaOptions(data, {
  yAxisLabel: 'Conversion rate',
  xAxisTitle: '2023 Annual Sales Figures',
})
