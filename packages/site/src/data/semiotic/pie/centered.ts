import type { PiePresetOptions } from '@carbon/echarts-theme/semiotic'

export { pieData as data } from '../../datasets/pie'

// Carbon's `pie.alignment: CENTER` and `legend.alignment: CENTER` position the pie and legend in
// its container. A Semiotic pie is always centred in its container, so no option is needed and the
// result matches the Carbon chart.
export const options: Omit<PiePresetOptions, 'themeKey'> = {}
