import { Route, Switch } from 'wouter'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Layout } from '@/components/Layout'
import Palette from '@/pages/Palette'
import Contrast from '@/pages/Contrast'
import Typography from '@/pages/Typography'
import Preview from '@/pages/Preview'
import Export from '@/pages/Export'

export default function App() {
  return (
    <ThemeProvider>
      <Switch>
        <Layout>
          <Route path="/" component={Palette} />
          <Route path="/contrast" component={Contrast} />
          <Route path="/typography" component={Typography} />
          <Route path="/preview" component={Preview} />
          <Route path="/export" component={Export} />
        </Layout>
      </Switch>
    </ThemeProvider>
  )
}
