import type { EChartsOption } from 'echarts'
import { createPieOptions } from '@carbon/echarts-theme/presets'
import { pieDataMapsTo as data } from '../../datasets/pie'

export const option: EChartsOption = createPieOptions(data, { valueMapsTo: 'count' })
