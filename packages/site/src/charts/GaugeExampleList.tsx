import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/gauge'
import { gaugeExamples, gaugeExtras } from './gaugeExamples'

/**
 * Every example from the Carbon Charts Gauge page, in the same order, followed by the engine's
 * extras that have no Carbon equivalent. Both tabs of the Gauge page render this list.
 */
export function GaugeExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {gaugeExamples.map(({ variant, carbonExample, unsupported }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="gauge"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
        />
      ))}
      {gaugeExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {gaugeExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="gauge"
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
