import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineTimeSeriesDualAxesRowsData as data } from '../../datasets/line'

export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
  curve: 'monotoneX',
  xLabel: 'Date',
  yLabel: 'Temperature (°C)',
  secondaryGroups: ['Rainfall'],
  secondaryLabel: 'Rainfall (mm)',
}
