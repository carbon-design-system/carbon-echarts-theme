import React from 'react'
import { BubbleExampleList } from './BubbleExampleList'

/** Semiotic tab of the Bubble page: the same examples as the ECharts tab, drawn with Semiotic. */
export function BubbleSemioticTab() {
  return <BubbleExampleList engine="semiotic" />
}
