import type { EChartsOption } from 'echarts'
import { createStackedBarOptions } from '@carbon/echarts-theme/presets'
import { stackedBarData as data } from '../../datasets/bar'

// Carbon Charts `tooltip.alwaysShowRulerTooltip` has no ECharts equivalent; the tooltip shows on hover only.
export const option: EChartsOption = createStackedBarOptions(data)
