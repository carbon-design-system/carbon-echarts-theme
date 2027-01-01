import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Iranian (fa-IR).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'fa-IR',
}
