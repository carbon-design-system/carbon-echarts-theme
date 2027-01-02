import React from 'react'
import { ExampleEmbed } from '../components/ExampleEmbed'
import type { ExampleEngine } from '../components/ExampleEmbed'
import { chartTypes } from '../data/carboncharts/pie'
import { pieExamples, pieExtras } from './pieExamples'

/**
 * Every example from the Carbon Charts Pie page, in the same order, followed by the engine's
 * extras that have no Carbon equivalent. Both tabs of the Pie page render this list.
 */
export function PieExampleList({ engine }: { engine: ExampleEngine }) {
  return (
    <>
      {pieExamples.map(({ variant, carbonExample, unsupported, showLoading }) => (
        <ExampleEmbed
          key={variant}
          engine={engine}
          title={String(carbonExample.options.title)}
          example="pie"
          variant={variant}
          carbonExample={carbonExample}
          chartClass={chartTypes.vanilla}
          unsupported={unsupported?.[engine]}
          showLoading={showLoading}
        />
      ))}
      {pieExtras[engine].length > 0 && (
        <>
          <div className="chart-page__overview">
            <h2>Additional examples</h2>
            <p>These examples have no Carbon Charts equivalent.</p>
          </div>
          {pieExtras[engine].map(({ variant, title, height }) => (
            <ExampleEmbed
              key={variant}
              engine={engine}
              title={title}
              example="pie"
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
