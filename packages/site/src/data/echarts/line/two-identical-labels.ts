import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2020-01-24T04:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-02-10T04:00:00.000Z', value: 10 },
]

// Carbon Charts' `timeScale.addSpaceOnEdges` has no ECharts equivalent.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
