import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'

export { longLabelData as data } from '../../datasets/bar'

// Long labels keep their start and end with an ellipsis in the middle, like Carbon's mid_line truncation.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  horizontal: true,
  truncateLabels: 120,
}
