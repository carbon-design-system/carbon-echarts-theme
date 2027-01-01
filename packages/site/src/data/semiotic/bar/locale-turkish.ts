import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Turkish (tr-TR).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'tr-TR',
}
