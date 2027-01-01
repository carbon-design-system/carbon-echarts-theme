import type { EChartsOption } from 'echarts'
import { createGroupedBarOptions } from '@carbon/echarts-theme/presets'
import { groupedBarTimeSeriesData as data } from '../../datasets/bar'

export const option: EChartsOption = createGroupedBarOptions(data, { xField: 'date' })
