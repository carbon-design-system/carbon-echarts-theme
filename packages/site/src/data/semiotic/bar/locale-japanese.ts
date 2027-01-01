import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Japanese (ja-JP).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'ja-JP',
}
