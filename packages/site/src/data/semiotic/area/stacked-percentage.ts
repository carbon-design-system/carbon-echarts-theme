import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedAreaData as data } from '../../datasets/area'

// `percentage` normalises every x to 100% and formats the y axis as a percentage.
export const options: Omit<AreaPresetOptions, 'themeKey'> & {
  stacked: true
  deltaTooltip?: string
} = {
  stacked: true,
  timeSeries: true,
  curve: 'monotoneX',
  percentage: true,
}
