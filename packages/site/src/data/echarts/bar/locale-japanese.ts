import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels are formatted in Japanese (ja-JP). ECharts has no per-chart locale for the value axis.
export const option: EChartsOption = createBarOptions(data, { xField: 'date', locale: 'ja-JP' })
