import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import PieMdx from '../content/pie.mdx'
import PieEchartsNotesMdx from '../content/pie.echarts.mdx'
import PieSemioticNotesMdx from '../content/pie.semiotic.mdx'
import { PieExampleList } from './PieExampleList'
import { PieSemioticTab } from './PieSemioticTab'

export function PiePage() {
  return (
    <ChartPage
      title="Pie"
      description="Show part-to-whole relationships as proportional slices."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<PieMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Pie chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <PieEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="pie-echarts">
                <PieExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <PieSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="pie-semiotic">
                <PieSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
