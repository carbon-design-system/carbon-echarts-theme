import { orange20 } from '@carbon/colors'
import type { SemioticGaugePresetOptions } from '@carbon/echarts-theme/semiotic'

export { gaugeDataNoDelta as data } from '../../datasets/gauge'

export const options: Omit<SemioticGaugePresetOptions, 'themeKey'> = {
  unit: '%',
  type: 'full',
  customColor: orange20,
}
