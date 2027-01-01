import type { AreaPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedAreaUnevenData as data } from '../../datasets/area'

// Dates missing from a group are padded with 0, as Carbon Charts does.
export const options: Omit<AreaPresetOptions, 'themeKey'> & {
  stacked: true
  deltaTooltip?: string
} = {
  stacked: true,
  timeSeries: true,
  curve: 'monotoneX',
}
