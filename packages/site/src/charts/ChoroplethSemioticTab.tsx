import React from 'react'
import { ChoroplethExampleList } from './ChoroplethExampleList'

/** Semiotic tab of the Choropleth page: the same examples as the ECharts tab, drawn with Semiotic. */
export function ChoroplethSemioticTab() {
  return <ChoroplethExampleList engine="semiotic" />
}
