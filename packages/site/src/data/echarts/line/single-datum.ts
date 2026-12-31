import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [{ group: 'Dataset 1', date: '2020-01-06T19:43:16.000Z', value: 10 }]

export const option: EChartsOption = createTimeSeriesLineOptions(data)
