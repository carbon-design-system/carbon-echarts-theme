import type { EChartsOption } from 'echarts'
import { createGroupedBarOptions } from '@carbon/echarts-theme/presets'
import { groupedBarCompactData as data } from '../../datasets/bar'

// Missing values are gaps; ECharts always keeps the space of a missing bar, so it cannot collapse
// them like Carbon's `preserveSpaceForMissingBars: false`.
export const option: EChartsOption = createGroupedBarOptions(data)
