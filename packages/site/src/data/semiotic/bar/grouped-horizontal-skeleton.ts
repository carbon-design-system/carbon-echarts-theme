import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export const data: never[] = []

// Carbon Charts' `data: { loading: true }` maps to Semiotic's `loading`.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'grouped',
  horizontal: true,
  loading: true,
}
