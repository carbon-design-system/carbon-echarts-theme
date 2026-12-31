import type { AlluvialPresetOptions } from '@carbon/echarts-theme/semiotic'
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

export { alluvialData as data } from '../../datasets/alluvial'

/**
 * Carbon Charts' `color.scale` for this example.
 *
 * Known difference: Carbon blends each link from its source node colour to its target node
 * colour (`color.gradient.enabled`). Semiotic's `SankeyDiagram` cannot do that (its
 * `edgeColorBy: 'gradient'` fills links with a flat grey), so each link is drawn in the colour
 * of its source node. Target node colours have no effect here, because Semiotic draws every
 * node bar in the text colour. (Carbon Charts' own example uses '#ee538b' for Page Header,
 * which is not a Carbon token; magenta50 '#ee5396' is used here.)
 */
export const options: Omit<AlluvialPresetOptions, 'themeKey'> = {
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
}
