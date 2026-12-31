import type { EChartsOption } from 'echarts'
import {
  red60,
  yellow50,
  green60,
  magenta50,
  teal40,
  cyan50,
  purple50,
  teal50,
  red50,
} from '@carbon/colors'
import { createAlluvialOptions } from '@carbon/echarts-theme/presets'
import { alluvialData as data } from '../../datasets/alluvial'

/**
 * Links blend from the source node colour to the target node colour. The node colours are the
 * Carbon Charts `color.scale` for this example. (Carbon Charts' own example uses '#ee538b' for
 * Page Header, which is not a Carbon token; magenta50 '#ee5396' is used here.)
 */
export const option: EChartsOption = createAlluvialOptions(data, {
  gradient: true,
  colors: {
    Cards: red60,
    'About Modal': yellow50,
    'Create Flow': green60,
    'Page Header': magenta50,
    Notifications: teal40,
    'Data and AI, AI Apps': cyan50,
    'Data and AI, Info Architecture': purple50,
    Security: teal50,
    Automation: red50,
    'Public Cloud': green60,
  },
})
