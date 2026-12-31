import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2020-12-11T03:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T06:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T07:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T08:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-12-11T09:00:00.000Z', value: 10 },
]

export const option: EChartsOption = createTimeSeriesLineOptions(data)
