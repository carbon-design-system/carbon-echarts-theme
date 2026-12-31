import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesZoomBarData as data } from '../../datasets/line'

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
