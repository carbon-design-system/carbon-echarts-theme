import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesDenseData as data } from '../../datasets/bar'

// Carbon formats ticks and tooltips in Turkish (tr-TR). Dates on a category axis, so the bars are evenly spaced.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'tr-TR',
}
