import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarData as data } from '../../datasets/bar'

// Carbon Charts `legend.additionalItems` (extra line/area/quartile entries) has no Semiotic equivalent;
// the bar renders with its standard legend.
export const options: Omit<BarPresetOptions, 'themeKey'> = {}
