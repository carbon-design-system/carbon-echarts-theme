import type { EChartsOption } from 'echarts'
import { createPieOptions } from '@carbon/echarts-theme/presets'
import { pieData as data } from '../../datasets/pie'

export const option: EChartsOption = createPieOptions(data, { alignment: 'center' })
