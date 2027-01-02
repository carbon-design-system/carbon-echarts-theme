import { magenta70 } from '@carbon/colors'
import type { SemioticMeterPresetOptions } from '@carbon/echarts-theme/semiotic'

export { meterData as data } from '../../datasets/gauge'

export const options: Omit<SemioticMeterPresetOptions, 'themeKey'> = {
  total: 100,
  peak: 70,
  barColor: magenta70,
  statusRanges: [
    { range: [0, 40], status: 'success' },
    { range: [40, 60], status: 'warning' },
    { range: [60, 100], status: 'danger' },
  ],
}
