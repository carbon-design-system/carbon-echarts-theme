import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Arabic (ar-SA).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'ar-SA',
}
