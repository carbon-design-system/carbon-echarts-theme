import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'

const data = [
  { group: 'Dataset 1', date: '2019-01-01T05:00:00.000Z', value: 50000 },
  { group: 'Dataset 1', date: '2019-01-05T05:00:00.000Z', value: 65000 },
  { group: 'Dataset 1', date: '2019-01-08T05:00:00.000Z', value: null as unknown as number },
  { group: 'Dataset 1', date: '2019-01-13T05:00:00.000Z', value: 49213 },
  { group: 'Dataset 1', date: '2019-01-17T05:00:00.000Z', value: 51213 },
  { group: 'Dataset 2', date: '2019-01-02T05:00:00.000Z', value: 0 },
  { group: 'Dataset 2', date: '2019-01-06T05:00:00.000Z', value: 57312 },
  { group: 'Dataset 2', date: '2019-01-08T05:00:00.000Z', value: 27432 },
  { group: 'Dataset 2', date: '2019-01-15T05:00:00.000Z', value: 70323 },
  { group: 'Dataset 2', date: '2019-01-19T05:00:00.000Z', value: 21300 },
  { group: 'Dataset 3', date: '2019-01-01T05:00:00.000Z', value: 40000 },
  { group: 'Dataset 3', date: '2019-01-05T05:00:00.000Z', value: null as unknown as number },
  { group: 'Dataset 3', date: '2019-01-08T05:00:00.000Z', value: 18000 },
  { group: 'Dataset 3', date: '2019-01-13T05:00:00.000Z', value: 39213 },
  { group: 'Dataset 3', date: '2019-01-17T05:00:00.000Z', value: 61213 },
  { group: 'Dataset 4', date: '2019-01-02T05:00:00.000Z', value: 20000 },
  { group: 'Dataset 4', date: '2019-01-06T05:00:00.000Z', value: 37312 },
  { group: 'Dataset 4', date: '2019-01-08T05:00:00.000Z', value: 51432 },
  { group: 'Dataset 4', date: '2019-01-15T05:00:00.000Z', value: 25332 },
  { group: 'Dataset 4', date: '2019-01-19T05:00:00.000Z', value: null as unknown as number },
]

const base = createTimeSeriesLineOptions(data, {
  smooth: true,
  xAxisTitle: '2019 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
})

// Carbon Charts' `zoomBar.top` maps to an ECharts dataZoom slider.
export const option: EChartsOption = {
  ...base,
  grid: { ...(base.grid as object), top: 90 },
  dataZoom: [{ type: 'slider', top: 48, height: 20 }, { type: 'inside' }],
}
