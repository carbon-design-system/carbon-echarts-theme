import type { EChartsOption } from 'echarts'
import { createTimeSeriesLineOptions } from '@carbon/echarts-theme/presets'
import { lineTimeSeriesData as data } from '../../datasets/line'

// Carbon Charts' `tooltip.alwaysShowRulerTooltip` has no ECharts equivalent; the tooltip appears on hover.
export const option: EChartsOption = createTimeSeriesLineOptions(data, {
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
})
