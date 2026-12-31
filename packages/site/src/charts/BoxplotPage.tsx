import React from 'react'
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '@carbon/react'
import { ChartPage } from '../components/ChartPage'
import { ExpandAllGroup } from '../components/ExpandAllGroup'
import BoxplotMdx from '../content/boxplot.mdx'
import BoxplotEchartsNotesMdx from '../content/boxplot.echarts.mdx'
import BoxplotSemioticNotesMdx from '../content/boxplot.semiotic.mdx'
import { BoxplotExampleList } from './BoxplotExampleList'
import { BoxplotSemioticTab } from './BoxplotSemioticTab'

export function BoxplotPage() {
  return (
    <ChartPage
      title="Boxplot"
      description="Display the statistical distribution of datasets across categories."
      expandAllPerTab
      libraries={[
        { label: 'Carbon Charts', status: 'supported' },
        { label: 'Apache ECharts', status: 'supported' },
        { label: 'Semiotic', status: 'supported' },
      ]}
      overview={<BoxplotMdx />}
      examples={
        <Tabs>
          <TabList aria-label="Boxplot chart libraries" contained fullWidth>
            <Tab>ECharts</Tab>
            <Tab>Semiotic</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="chart-page__overview">
                <BoxplotEchartsNotesMdx />
              </div>
              <ExpandAllGroup id="boxplot-echarts">
                <BoxplotExampleList engine="echarts" />
              </ExpandAllGroup>
            </TabPanel>
            <TabPanel>
              <div className="chart-page__overview">
                <BoxplotSemioticNotesMdx />
              </div>
              <ExpandAllGroup id="boxplot-semiotic">
                <BoxplotSemioticTab />
              </ExpandAllGroup>
            </TabPanel>
          </TabPanels>
        </Tabs>
      }
    />
  )
}
