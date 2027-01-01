import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarTimeSeriesData as data } from '../../datasets/bar'

// Date labels and values are formatted in Bangla (bn-BD).
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  locale: 'bn-BD',
}
