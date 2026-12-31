import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
  yDomain: [10000, 50000],
}
