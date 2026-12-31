import React from 'react'
import { AlluvialExampleList } from './AlluvialExampleList'

/** Semiotic tab of the Alluvial page: the same examples as the ECharts tab, drawn with Semiotic. */
export function AlluvialSemioticTab() {
  return <AlluvialExampleList engine="semiotic" />
}
