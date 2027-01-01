import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { groupedBarTimeSeriesDenseData as data } from '../../datasets/bar'

export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'grouped',
}
