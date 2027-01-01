import type { EChartsOption } from 'echarts'
import { createAreaOptions } from '@carbon/echarts-theme/presets'
import { areaCurvedData as data } from '../../datasets/area'

// `smooth: true` approximates Carbon Charts' `curve: 'curveNatural'`.
export const option: EChartsOption = createAreaOptions(data, {
  timeSeries: true,
  smooth: true,
  xAxisTitle: '2023 Annual Sales Figures',
})
