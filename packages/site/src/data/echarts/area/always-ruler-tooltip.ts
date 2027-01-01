import type { EChartsOption } from 'echarts'
import { createAreaOptions } from '@carbon/echarts-theme/presets'
import { areaTimeSeriesData as data } from '../../datasets/area'

// ECharts has no equivalent of Carbon Charts' `tooltip.alwaysShowRulerTooltip`: the axis tooltip
// only shows on hover, so this renders as the standard time-series area.
export const option: EChartsOption = createAreaOptions(data, {
  timeSeries: true,
  yAxisLabel: 'Conversion rate',
  xAxisTitle: '2023 Annual Sales Figures',
})
