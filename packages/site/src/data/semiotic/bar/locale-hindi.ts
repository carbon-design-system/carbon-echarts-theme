import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Hindi (hi-IN).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'hi-IN',
}
