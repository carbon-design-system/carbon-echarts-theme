import type { EChartsOption } from 'echarts'
import { createStackedAreaOptions } from '@carbon/echarts-theme/presets'
import { stackedAreaData as data } from '../../datasets/area'

export const option: EChartsOption = createStackedAreaOptions(data, {
  timeSeries: true,
  smooth: true,
})
