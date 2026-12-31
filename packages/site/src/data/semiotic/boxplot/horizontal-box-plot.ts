import type { BoxplotPresetOptions } from '@carbon/echarts-theme/semiotic'

export { boxplotData as data } from '../../datasets/boxplot'

export const options: Omit<BoxplotPresetOptions, 'themeKey'> = {
  horizontal: true,
}
