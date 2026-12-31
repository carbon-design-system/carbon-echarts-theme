import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2019-12-30T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2019-12-31T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-02T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-03T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-04T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-05T05:00:00.000Z', value: 10 },
]

// Carbon Charts' `timeScale.addSpaceOnEdges` has no ECharts equivalent.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
