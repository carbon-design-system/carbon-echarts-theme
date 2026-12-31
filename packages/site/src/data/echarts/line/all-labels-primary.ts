import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2020-01-23T06:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '2020-01-29T06:00:00.000Z', value: 10 },
]

// Carbon Charts' `timeScale.addSpaceOnEdges` has no ECharts equivalent.
export const option: EChartsOption = createTimeSeriesLineOptions(data)
