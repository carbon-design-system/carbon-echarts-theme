import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

// No rows: Semiotic shows its built-in empty state.
export const data: never[] = []

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
}
