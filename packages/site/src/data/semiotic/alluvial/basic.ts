import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'

export { alluvialData as data } from '../../datasets/alluvial'

/** Auto-palette: every node that is the source of a link gets one palette colour. */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = {}
