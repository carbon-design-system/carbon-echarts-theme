import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '1977-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1978-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1979-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1980-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1981-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1982-01-01T05:00:00.000Z', value: 10 },
  { group: 'Dataset 1', date: '1983-01-01T05:00:00.000Z', value: 10 },
]

export const option: EChartsOption = createTimeSeriesLineOptions(data)
