import type { EChartsOption } from 'echarts'
import { createBubbleOptions } from '@carbon/echarts-theme/presets'
import { bubbleTimeSeriesData as data } from '../../datasets/bubble'

// Carbon Charts' `tooltip.alwaysShowRulerTooltip` has no ECharts equivalent; the tooltip appears on hover.
export const option: EChartsOption = createBubbleOptions(data, {
  timeSeries: true,
  sizeField: 'surplus',
  xAxisName: '2023 Annual Sales Figures',
})
