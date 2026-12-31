import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/scatter'
import { scatterExamples } from './scatterExamples'

/**
 * Every example from the Carbon Charts Scatter page, in the same order. Both tabs of the
 * Scatter page render this list.
 */
export function ScatterExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {scatterExamples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="scatter"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
    </>
  )
}
