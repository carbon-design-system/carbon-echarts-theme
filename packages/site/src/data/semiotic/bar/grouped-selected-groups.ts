import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { groupedBarData as data } from '../../datasets/bar'

// Carbon pre-selects Dataset 1 and 3; Semiotic has no initial selection, so every group shows and a
// legend click isolates one.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'grouped',
  legendInteraction: 'isolate',
}
