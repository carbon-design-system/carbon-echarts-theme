import type { EChartsOption } from 'echarts'
import { createBoundedAreaOptions } from '@carbon/echarts-theme/presets'
import { areaBoundedData as data } from '../../datasets/area'

// The `min` / `max` fields of each row draw the bounds band around the value line.
export const option: EChartsOption = createBoundedAreaOptions(data, {
  timeSeries: true,
  smooth: true,
  xAxisTitle: '2023 Annual Sales Figures',
  showLegend: false,
})
