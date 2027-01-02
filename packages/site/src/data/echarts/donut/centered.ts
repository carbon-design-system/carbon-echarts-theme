import type { EChartsOption } from 'echarts'
import { createDonutOptions } from '@carbon/echarts-theme/presets'
import { donutData as data } from '../../datasets/donut'

export const option: EChartsOption = createDonutOptions(data, {
  centerLabel: 'Browsers',
  alignment: 'center',
})
