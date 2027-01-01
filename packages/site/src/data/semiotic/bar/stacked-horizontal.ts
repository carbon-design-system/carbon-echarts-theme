import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedBarData as data } from '../../datasets/bar'

export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'stacked',
  horizontal: true,
}
