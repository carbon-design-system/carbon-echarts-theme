import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedAreaDeltaData as data } from '../../datasets/area'

// `deltaTooltip` adds a row with the difference between the largest and smallest value at the
// hovered date (Carbon `tooltip.showTotal` + `customTotalCalculation`).
export const options: Omit<AreaPresetOptions, 'themeKey'> & {
  stacked: true
  deltaTooltip?: string
} = {
  stacked: true,
  timeSeries: true,
  curve: 'monotoneX',
  deltaTooltip: 'Delta',
}
