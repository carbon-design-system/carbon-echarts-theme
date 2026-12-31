import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/line'
import { lineExamples, lineExtras } from './lineExamples'

/**
 * Every example from the Carbon Charts Line page, in the same order, followed by the engine's
 * extras that have no Carbon equivalent. Both tabs of the Line page render this list.
 */
export function LineExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {lineExamples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="line"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
      {lineExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {lineExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="line"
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
