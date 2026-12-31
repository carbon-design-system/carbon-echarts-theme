import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import LineMdx from '../content/line.mdx'
import LineEchartsNotesMdx from '../content/line.echarts.mdx'
import { LineExampleList } from './LineExampleList'
import { LineSemioticTab } from './LineSemioticTab'

export function LinePage() {
  return (
    <ChartPage
      title="Line"
      description="Display trends or changes over time."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<LineMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Line chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <LineEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="line-echarts">
                <LineExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <ExpandAllGroup id="line-semiotic">
                <LineSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
