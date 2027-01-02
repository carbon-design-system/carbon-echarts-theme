import React from 'react'
import { DonutExampleList } from './DonutExampleList'

/** Semiotic tab of the Donut page: the same examples as the ECharts tab, drawn with Semiotic. */
export function DonutSemioticTab() {
  return <DonutExampleList engine="semiotic" />
}
