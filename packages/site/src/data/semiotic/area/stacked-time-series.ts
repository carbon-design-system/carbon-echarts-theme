import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedAreaData as data } from '../../datasets/area'

export const options: Omit<AreaPresetOptions, 'themeKey'> & {
  stacked: true
  deltaTooltip?: string
} = {
  stacked: true,
  timeSeries: true,
  curve: 'monotoneX',
}
