import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import DonutMdx from '../content/donut.mdx'
import DonutEchartsNotesMdx from '../content/donut.echarts.mdx'
import DonutSemioticNotesMdx from '../content/donut.semiotic.mdx'
import { DonutExampleList } from './DonutExampleList'
import { DonutSemioticTab } from './DonutSemioticTab'

export function DonutPage() {
  return (
    <ChartPage
      title="Donut"
      description="Show part-to-whole relationships with a center cutout."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<DonutMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Donut chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <DonutEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="donut-echarts">
                <DonutExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <DonutSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="donut-semiotic">
                <DonutSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
