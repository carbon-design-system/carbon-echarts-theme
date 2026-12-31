import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalMinuteData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
