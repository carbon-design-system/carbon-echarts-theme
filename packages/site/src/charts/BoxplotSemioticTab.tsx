import React from 'react'
import { BoxplotExampleList } from './BoxplotExampleList'

/** Semiotic tab of the Boxplot page: the same examples as the ECharts tab, drawn with Semiotic. */
export function BoxplotSemioticTab() {
  return <BoxplotExampleList engine="semiotic" />
}
