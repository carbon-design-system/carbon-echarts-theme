import type { DonutPresetOptions } from '@carbon/echarts-theme/semiotic'

// No rows: Semiotic shows its built-in empty state.
export const data: never[] = []

export const options: Omit<DonutPresetOptions, 'themeKey'> = {
  centerLabel: 'Browsers',
}
