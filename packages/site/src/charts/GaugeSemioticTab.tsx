import React from 'react'
import { GaugeExampleList } from './GaugeExampleList'

/** Semiotic tab of the Gauge page: the same examples as the ECharts tab, drawn with Semiotic. */
export function GaugeSemioticTab() {
  return <GaugeExampleList engine="semiotic" />
}
