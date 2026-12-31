import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalDailyData as data } from '../../datasets/line'

// Carbon Charts' `timeScale.showDayName` has no Semiotic equivalent; tick labels use Semiotic's default time formatting.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
