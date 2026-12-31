import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2018-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-04-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-07-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2018-10-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-04-01T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-07-01T04:00:00.000Z', value: 10 },
]

// Carbon Charts' `timeScale.timeInterval` has no ECharts equivalent; tick labels use ECharts' adaptive time formatting.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
