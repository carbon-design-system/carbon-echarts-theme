import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// No rows: Semiotic shows its built-in empty state.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'stacked',
  horizontal: true,
}
