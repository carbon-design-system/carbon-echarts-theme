import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  sizeField: 'surplus',
  xLabel: 'No. of employees',
  yLabel: 'Annual sales',
  loading: true,
}
