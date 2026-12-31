import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalMonthlyData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
