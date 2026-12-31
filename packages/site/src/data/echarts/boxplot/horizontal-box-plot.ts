import type { EChartsOption } from 'echarts'
import { createBoxplotOptions } from '@carbon/echarts-theme/presets'
import { boxplotData as data } from '../../datasets/boxplot'

export const option: EChartsOption = createBoxplotOptions(data, { horizontal: true })
