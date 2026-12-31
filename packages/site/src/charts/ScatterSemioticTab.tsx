import React from 'react'
import { ScatterExampleList } from './ScatterExampleList'

/** Semiotic tab of the Scatter page: the same examples as the ECharts tab, drawn with Semiotic. */
export function ScatterSemioticTab() {
  return <ScatterExampleList engine="semiotic" />
}
