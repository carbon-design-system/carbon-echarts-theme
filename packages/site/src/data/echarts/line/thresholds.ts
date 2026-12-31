import type { EChartsOption } from 'echarts'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesData as data } from '../../datasets/line'

export const option: EChartsOption = createLineOptions(data, {
  timeSeries: true,
  smooth: true,
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
  thresholds: [{ value: 55000, label: 'Custom label' }, { value: 10000 }],
})
