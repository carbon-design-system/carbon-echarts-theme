import type { EChartsOption } from 'echarts'
import { createHorizontalBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarTimeSeriesData as data } from '../../datasets/bar'

export const option: EChartsOption = createHorizontalBarOptions(data, { xField: 'date' })
