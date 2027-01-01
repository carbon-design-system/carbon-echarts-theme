import type { EChartsOption } from 'echarts'
import { createStackedBarOptions } from '@carbon/echarts-theme/presets'
import { stackedBarTimeSeriesData as data } from '../../datasets/bar'

export const option: EChartsOption = createStackedBarOptions(data, {
  xField: 'date',
  horizontal: true,
})
