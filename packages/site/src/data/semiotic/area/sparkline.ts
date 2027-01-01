import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { areaSparkLineData as data } from '../../datasets/area'

// `sparkline` hides axes, grid, legend and points and uses a gradient fill (Carbon `color.gradient`).
export const options: Omit<AreaPresetOptions, 'themeKey'> = {
  timeSeries: true,
  sparkline: true,
  height: 150,
}
