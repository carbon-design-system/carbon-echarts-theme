import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2020-12-11T04:59:15.000Z', value: 15 },
  { group: 'Dataset 1', date: '2020-12-11T04:59:30.000Z', value: 15 },
  { group: 'Dataset 1', date: '2020-12-11T04:59:45.000Z', value: 7 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:00.000Z', value: 2 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:15.000Z', value: 9 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:30.000Z', value: 13 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:45.000Z', value: 8 },
]

export const option: EChartsOption = createTimeSeriesLineOptions(data)
