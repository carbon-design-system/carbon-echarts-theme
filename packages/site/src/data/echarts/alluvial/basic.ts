import type { EChartsOption } from 'echarts'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialData as data } from '../../datasets/alluvial'

/** Auto-palette node colours: source nodes use the N-colour categorical palette. */
export const option: EChartsOption = createAlluvialOptions(data)
