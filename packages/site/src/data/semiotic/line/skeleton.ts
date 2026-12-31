import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: '2023 Annual Sales Figures',
  yLabel: 'Conversion rate',
  loading: true,
}
