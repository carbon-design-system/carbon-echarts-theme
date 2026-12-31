import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalHourlyData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
