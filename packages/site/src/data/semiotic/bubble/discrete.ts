import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

export { bubbleDiscreteData as data } from '../../datasets/bubble'

export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  sizeField: 'surplus',
  xLabel: '2023 Annual Sales Figures',
}
