import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

// No rows: Semiotic shows its built-in empty state.
export const data: never[] = []

export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2019 Annual Sales Figures',
}
