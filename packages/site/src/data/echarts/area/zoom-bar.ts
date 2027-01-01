import type { EChartsOption } from 'echarts'
import { createBoundedAreaOptions } from '@carbon/echarts-theme/presets'
import { areaBoundedData as data } from '../../datasets/area'

// Carbon Charts' `zoomBar.top` maps to an ECharts dataZoom slider.
export const option: EChartsOption = createBoundedAreaOptions(data, {
  timeSeries: true,
  smooth: true,
  xAxisTitle: '2023 Annual Sales Figures',
  showLegend: false,
  dataZoom: true,
  highlights: [
    { start: '2023-01-03', end: '2023-01-08', label: 'Custom formatter' },
    { start: '2023-01-13', end: '2023-01-14', label: 'Custom formatter' },
  ],
})
