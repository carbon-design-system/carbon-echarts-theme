import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

export { bubbleLinearRowsData as data } from '../../datasets/bubble'

export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  sizeField: 'surplus',
  xLabel: 'No. of employees',
  yLabel: 'Annual sales',
}
