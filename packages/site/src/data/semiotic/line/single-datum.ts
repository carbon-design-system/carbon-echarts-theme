import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalSingleDatumData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
