import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesFrenchLocaleData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  // Carbon formats ticks with the fr-FR locale; Semiotic uses the browser locale.
  timeSeries: true,
}
