import type { EChartsOption } from 'echarts'
import { createScatterOptions } from '@carbon/echarts-theme/presets'
import { scatterLinearRowsData as data } from '../../datasets/scatter'

// Carbon Charts' `tooltip.alwaysShowRulerTooltip` has no ECharts equivalent; the tooltip appears on hover.
export const option: EChartsOption = createScatterOptions(data, {
  xAxisName: 'No. of employees',
  yAxisName: 'Annual sales',
})
