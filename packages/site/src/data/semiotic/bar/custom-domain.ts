import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { simpleBarData as data } from '../../datasets/bar'

// yDomain fixes the value axis, like Carbon Charts axes.left.domain.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  yDomain: [-100000, 100000],
}
