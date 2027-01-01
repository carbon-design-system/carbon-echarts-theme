import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

export const options: Omit<BarPresetOptions, 'themeKey'> = {
  horizontal: true,
}
