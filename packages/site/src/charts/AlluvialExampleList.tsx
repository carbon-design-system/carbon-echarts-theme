import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/alluvial'
import { alluvialExamples, alluvialExtras } from './alluvialExamples'

/**
 * Every example from the Carbon Charts Alluvial page, in the same order, followed by the
 * engine's extras that have no Carbon equivalent. Both tabs of the Alluvial page render this list.
 */
export function AlluvialExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {alluvialExamples.map(({ variant, carbonExample, unsupported }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="alluvial"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
        />
      ))}
      {alluvialExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {alluvialExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="alluvial"
              variant={variant}
              extended
              height={height}
            />
          ))}
        </>
      )}
    </>
  )
}
