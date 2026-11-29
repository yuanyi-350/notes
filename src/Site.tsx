import { App } from './App'
import { Home, Group } from './Home'
import type { SitePageData } from './types'

export function Site({ data }: { data: SitePageData }) {
  return data.kind === 'home' ? <Home data={data} /> : data.kind === 'group' ? <Group data={data} /> : <App data={data} />
}
