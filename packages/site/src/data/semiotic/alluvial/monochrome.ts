import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'

export { alluvialMonochromeData as data } from '../../datasets/alluvial'

/** Single-colour nodes and links, with Carbon's `nodePadding: 33`. */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = {
  monochrome: true,
  nodePadding: 33,
}
