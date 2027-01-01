import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels are formatted in Turkish (tr-TR). ECharts has no per-chart locale for the value axis.
export const option: EChartsOption = createBarOptions(data, { xField: 'date', locale: 'tr-TR' })
