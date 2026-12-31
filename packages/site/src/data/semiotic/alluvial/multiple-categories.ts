import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'

export { alluvialMultipleCategoriesData as data } from '../../datasets/alluvial'

/** Titanic survival: class, sex, age and survival as four stages. */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = {}
