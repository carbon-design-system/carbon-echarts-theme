import type { DonutPresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<DonutPresetOptions, 'themeKey'> = {
  centerLabel: 'Browsers',
  loading: true,
}
