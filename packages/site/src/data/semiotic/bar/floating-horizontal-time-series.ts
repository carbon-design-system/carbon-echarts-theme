import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { floatingHorizontalTimeSeriesData as data } from '../../datasets/bar'

// Floating bars: each row's value is a [base, end] tuple. Semiotic has no floating bar, so the preset draws a
// stacked bar whose first segment is transparent.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  floating: true,
  horizontal: true,
}
