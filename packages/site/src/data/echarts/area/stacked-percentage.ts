import type { EChartsOption } from 'echarts'
import { createStackedAreaOptions } from '@carbon/echarts-theme/presets'
import { stackedAreaData as data } from '../../datasets/area'

// `percentage: true` normalises each column to 100% and switches the y-axis to a % scale.
export const option: EChartsOption = createStackedAreaOptions(data, {
  timeSeries: true,
  smooth: true,
  percentage: true,
})
