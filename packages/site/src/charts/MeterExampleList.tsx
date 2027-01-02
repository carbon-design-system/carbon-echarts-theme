import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/meter'
import { meterExamples, meterExtras } from './meterExamples'

/**
 * Every example from the Carbon Charts Meter page, in the same order, followed by the engine's
 * extras that have no Carbon equivalent. Both tabs of the Meter page render this list.
 */
export function MeterExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {meterExamples.map(({ variant, carbonExample, unsupported }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="meter"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
        />
      ))}
      {meterExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {meterExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="meter"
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
