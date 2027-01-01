import type { EChartsOption } from 'echarts'
import { createStackedBarOptions } from '@carbon/echarts-theme/presets'
import { stackedBarNegativeData as data } from '../../datasets/bar'

// Dataset 4 has negative values, which stack below the axis.
export const option: EChartsOption = createStackedBarOptions(data)
