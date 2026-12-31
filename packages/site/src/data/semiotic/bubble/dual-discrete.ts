import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

export { bubbleDualDiscreteData as data } from '../../datasets/bubble'

export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  sizeField: 'value',
  dualDiscrete: { xField: 'problem', yField: 'product' },
  xLabel: 'Problems',
  yLabel: 'Products',
}
