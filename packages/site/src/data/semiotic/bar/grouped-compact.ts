import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { groupedBarCompactData as data } from '../../datasets/bar'

// Carbon's `preserveSpaceForMissingBars: false` collapses the gap left by a missing bar. Semiotic lays out
// the bars that exist in each category.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'grouped',
}
