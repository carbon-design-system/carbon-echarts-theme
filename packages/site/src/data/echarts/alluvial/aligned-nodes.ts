import type { EChartsOption } from 'echarts'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialAlignedData as data } from '../../datasets/alluvial'

/** Carbon's `nodeAlignment: 'left'`. */
export const option: EChartsOption = createAlluvialOptions(data, { nodeAlign: 'left' })
