import type { EChartsOption } from 'echarts'
import { magenta60, teal40, green30 } from '@carbon/colors'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialData as data } from '../../datasets/alluvial'

/**
 * Same colour scale as the Carbon Charts example. Its keys (A, B, C) do not match any node
 * name in this dataset, so no node gets an explicit colour.
 */
export const option: EChartsOption = createAlluvialOptions(data, {
  colors: {
    A: magenta60,
    B: teal40,
    C: green30,
  },
})
