import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'catmullRom',
  xLabel: '2023 Annual Sales Figures',
  loading: true,
}
