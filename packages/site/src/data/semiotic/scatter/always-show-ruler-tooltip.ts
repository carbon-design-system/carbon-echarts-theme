import type { ScatterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { scatterLinearRowsData as data } from '../../datasets/scatter'

// Carbon Charts' `tooltip.alwaysShowRulerTooltip` has no Semiotic equivalent; the tooltip appears on hover.
export const options: Omit<ScatterPresetOptions, 'themeKey'> = {
  xLabel: 'No. of employees',
  yLabel: 'Annual sales',
}
