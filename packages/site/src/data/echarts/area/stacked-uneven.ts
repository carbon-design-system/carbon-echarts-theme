import type { EChartsOption } from 'echarts'
import { createStackedAreaOptions } from '@carbon/echarts-theme/presets'
import { stackedAreaUnevenData as data } from '../../datasets/area'

// Dates missing from a group are padded with 0, as Carbon Charts does.
export const option: EChartsOption = createStackedAreaOptions(data, {
  timeSeries: true,
  smooth: true,
})
