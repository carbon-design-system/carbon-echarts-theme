import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarData as data } from '../../datasets/bar'

export const options: Omit<BarPresetOptions, 'themeKey'> = {
  horizontal: true,
}
