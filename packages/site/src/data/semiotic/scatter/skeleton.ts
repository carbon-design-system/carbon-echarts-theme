import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  timeSeries: true,
  xLabel: '2019 Annual Sales Figures',
  loading: true,
}
