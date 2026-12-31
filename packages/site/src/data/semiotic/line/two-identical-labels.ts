import type { LinePresetOptions } from '@carbon/echarts-theme/semiotic'

export { lineIntervalTwoIdenticalLabelsData as data } from '../../datasets/line'

// Carbon Charts' `timeScale.addSpaceOnEdges` has no Semiotic equivalent.
export const options: Omit<LinePresetOptions, 'themeKey'> = {
  timeSeries: true,
}
