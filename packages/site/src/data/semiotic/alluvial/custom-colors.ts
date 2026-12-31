import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'
import { magenta60, teal40, green30 } from '@carbon/colors'

export { alluvialData as data } from '../../datasets/alluvial'

/**
 * Same colour scale as the Carbon Charts example. Its keys (A, B, C) do not match any node
 * name in this dataset, so the nodes keep the auto-palette.
 */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = {
  colors: {
    A: magenta60,
    B: teal40,
    C: green30,
  },
}
