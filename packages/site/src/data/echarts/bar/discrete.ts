import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarData as data } from '../../datasets/bar'

export const option: EChartsOption = createBarOptions(data)
