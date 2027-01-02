import type { PiePresetOptions } from '@carbon/echarts-theme/semiotic'

export { pieData as data } from '../../datasets/pie'

export const options: Omit<PiePresetOptions, 'themeKey'> = {}
