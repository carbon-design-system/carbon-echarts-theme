import type { EChartsOption } from 'echarts'
import { createLineOptions } from '@carbon/echarts-theme/presets'
import { lineSelectedGroupsData as data } from '../../datasets/line'

// Dataset 1 + 3 visible on load; Dataset 2 + 4 start hidden, togglable via legend.
export const option: EChartsOption = createLineOptions(data, {
  xAxisTitle: '2023 Annual Sales Figures',
  yAxisTitle: 'Conversion rate',
  selectedGroups: ['Dataset 1', 'Dataset 3'],
})
