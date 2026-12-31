import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineLogAxisData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  logScale: true,
}
