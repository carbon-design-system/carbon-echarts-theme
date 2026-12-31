import type { BubblePresetOptions } from '@carbon/echarts-theme/semiotic'

// No rows: Semiotic shows its built-in empty state.
export const data: never[] = []

export const options: Omit<BubblePresetOptions, 'themeKey'> = {
  sizeField: 'surplus',
  xLabel: 'No. of employees',
  yLabel: 'Annual sales',
}
