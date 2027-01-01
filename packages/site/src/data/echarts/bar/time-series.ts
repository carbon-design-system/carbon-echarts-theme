import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarTimeSeriesData as data } from '../../datasets/bar'

export const option: EChartsOption = createBarOptions(data, { xField: 'date' })
