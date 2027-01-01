import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { stackedBarData as data } from '../../datasets/bar'

// Carbon Charts `tooltip.alwaysShowRulerTooltip` has no Semiotic equivalent; the tooltip shows on hover only.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  kind: 'stacked',
}
