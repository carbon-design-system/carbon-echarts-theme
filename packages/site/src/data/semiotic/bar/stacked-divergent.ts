import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedBarNegativeData as data } from '../../datasets/bar'

// Dataset 4 has negative values, which stack below the axis.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'stacked',
}
