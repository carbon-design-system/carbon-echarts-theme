import type { EChartsOption } from 'echarts'
import { createDonutOptions } from '@carbon/echarts-theme/presets'
import { donutDataMapsTo as data } from '../../datasets/donut'

export const option: EChartsOption = createDonutOptions(data, { valueMapsTo: 'count' })
