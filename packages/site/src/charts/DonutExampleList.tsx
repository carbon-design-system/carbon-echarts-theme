import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/donut'
import { donutExamples, donutExtras } from './donutExamples'

/**
 * Every example from the Carbon Charts Donut page, in the same order, followed by the engine's
 * extras that have no Carbon equivalent. Both tabs of the Donut page render this list.
 */
export function DonutExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {donutExamples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="donut"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
      {donutExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {donutExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="donut"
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
