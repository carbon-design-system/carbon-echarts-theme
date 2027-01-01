import type { EChartsOption } from 'echarts'
import { createStackedBarOptions } from '@carbon/echarts-theme/presets'
import { stackedBarData as data } from '../../datasets/bar'

export const option: EChartsOption = createStackedBarOptions(data, { horizontal: true })
