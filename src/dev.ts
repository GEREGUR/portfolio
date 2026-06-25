import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import app from './index.js'

app.use('/assets/*', serveStatic({ root: './public' }))

const port = Number(process.env.PORT ?? 3000)

serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`Hono SSR server running at http://127.0.0.1:${info.port}`)
  },
)
