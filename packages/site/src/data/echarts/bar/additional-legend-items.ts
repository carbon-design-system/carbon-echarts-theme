import type { EChartsOption } from 'echarts'
import { createBarOptions } from '@carbon/echarts-theme/presets'
import { simpleBarData as data } from '../../datasets/bar'

// Carbon Charts `legend.additionalItems` (extra line/area/quartile entries) has no ECharts equivalent;
// the bar renders with its standard legend.
export const option: EChartsOption = createBarOptions(data)
