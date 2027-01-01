import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaCurvedData as data } from '../../datasets/area'

// Semiotic has no natural cubic spline; `catmullRom` is the closest smooth curve through every point.
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'catmullRom',
  xLabel: '2023 Annual Sales Figures',
}
