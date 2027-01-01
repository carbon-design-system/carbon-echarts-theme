import type { BarPresetOptions } from '@carbon/echarts-theme/semiotic'
import { magenta70, cyan70 } from '@carbon/colors'

export { simpleBarData as data } from '../../datasets/bar'

// colors overrides the palette for the named groups, like Carbon Charts color.scale.
export const options: Omit<BarPresetOptions, 'themeKey'> = {
  colors: { Qty: magenta70, Misc: cyan70 },
}
