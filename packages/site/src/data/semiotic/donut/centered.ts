import type { DonutPresetOptions } from '@carbon/echarts-theme/semiotic'

export { donutData as data } from '../../datasets/donut'

// Carbon's `legend.position: 'right'`. Carbon's `donut.alignment: CENTER` centres the donut in its
// container; a Semiotic donut is always centred, so it needs no option.
export const options: Omit<DonutPresetOptions, 'themeKey'> = {
  centerLabel: 'Browsers',
  legendPosition: 'right',
}
