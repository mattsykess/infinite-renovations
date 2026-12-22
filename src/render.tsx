import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Pages } from './Pages'

export function render(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <Pages />
    </StaticRouter>,
  )
}
