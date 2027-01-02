import type { DonutPresetOptions } from '@carbon/echarts-theme/semiotic'

export { donutData as data } from '../../datasets/donut'

// Carbon's `donut.center.label` and `legend.position: 'left'`.
export const options: Omit<DonutPresetOptions, 'themeKey'> = {
  centerLabel: 'Browsers',
  legendPosition: 'left',
}
