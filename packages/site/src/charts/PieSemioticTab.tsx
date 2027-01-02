import React from 'react'
import { PieExampleList } from './PieExampleList'

/** Semiotic tab of the Pie page: the same examples as the ECharts tab, drawn with Semiotic. */
export function PieSemioticTab() {
  return <PieExampleList engine="semiotic" />
}
