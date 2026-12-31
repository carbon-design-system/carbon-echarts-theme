import type { EChartsOption } from 'echarts'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineLongLabelData as data } from '../../datasets/line'

export const option: EChartsOption = createLineOptions(data, {
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
})
