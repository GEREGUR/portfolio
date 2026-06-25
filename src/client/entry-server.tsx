import { renderToString } from 'react-dom/server'
import App from './App.js'

export function renderApp(pathname: string) {
  return renderToString(<App initialPath={pathname} />)
}
