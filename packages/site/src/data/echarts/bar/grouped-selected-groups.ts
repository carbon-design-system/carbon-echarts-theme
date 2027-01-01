import type { EChartsOption } from 'echarts'
import { createGroupedBarOptions } from '@carbon/echarts-theme/presets'
import { groupedBarData as data } from '../../datasets/bar'

// Dataset 1 and 3 are visible on load; Dataset 2 and 4 start hidden and can be toggled in the legend.
export const option: EChartsOption = createGroupedBarOptions(data, {
  selectedGroups: ['Dataset 1', 'Dataset 3'],
})
