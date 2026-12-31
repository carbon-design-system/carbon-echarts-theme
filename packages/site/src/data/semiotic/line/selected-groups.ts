import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineSelectedGroupsData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
  // Carbon pre-selects groups; Semiotic isolates a series when its legend swatch is clicked.
  legendInteraction: 'isolate',
}
