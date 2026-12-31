import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalHourlyData as data } from '../../datasets/line'

// Carbon Charts sets custom hourly tick formats via `timeScale.timeIntervalFormats`; Semiotic formats time-axis ticks automatically, so there is no equivalent option.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
