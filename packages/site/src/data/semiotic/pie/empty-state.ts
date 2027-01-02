import type { PiePresetOptions } from '@carbon/echarts-theme/semiotic'

// No rows: Semiotic shows its built-in empty state.
export const data: never[] = []

export const options: Omit<PiePresetOptions, 'themeKey'> = {}
