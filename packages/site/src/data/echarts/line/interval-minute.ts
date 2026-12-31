import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2020-05-22T03:40:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T03:50:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T03:55:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:05:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:07:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-05-22T04:10:00.000Z', value: 10 },
]

export const option: EChartsOption = createTimeSeriesLineOptions(data)
