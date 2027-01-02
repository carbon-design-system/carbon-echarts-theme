import React from 'react'
import { MeterExampleList } from './MeterExampleList'

/** Semiotic tab of the Meter page: the same examples as the ECharts tab, drawn with Semiotic. */
export function MeterSemioticTab() {
  return <MeterExampleList engine="semiotic" />
}
