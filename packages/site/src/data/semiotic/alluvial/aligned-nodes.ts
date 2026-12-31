import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'

export { alluvialAlignedData as data } from '../../datasets/alluvial'

/** Carbon's `nodeAlignment: 'left'`. */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = { nodeAlign: 'left' }
