// docker-server.js
//
// A small node server for the docker image, so it doesn't need `vc dev`
// (or a Vercel token). It serves the same two routes as vercel.json:
//   /         -> index.html
//   /graphql  -> api/graphql.js

import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

// use the env block from vercel.json, unless already set...
const config = JSON.parse(await readFile('./vercel.json', 'utf8'))
Object.entries(config.env ?? {}).forEach(([key, value]) => {
  process.env[key] ??= value
})

// NOTE:  import after the env is set, the resolvers read it on load...
const { default: graphql } = await import('./api/graphql.js')
const index = await readFile('./index.html')

const port = process.env.PORT || 8182

const server = createServer(async (req, res) => {
  // the handler expects express style res.status()...
  res.status = (code) => {
    res.statusCode = code
    return res
  }

  const { pathname } = new URL(req.url, 'http://localhost')

  try {
    if (pathname === '/graphql') {
      await graphql(req, res)
    } else if (pathname === '/') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(index)
    } else {
      res.status(404).end('Not Found')
    }
  } catch (err) {
    console.error(err)
    if (!res.headersSent) res.status(500)
    res.end()
  }
})

server.listen(port, () => {
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`)
})

// as pid 1 in docker, node ignores these unless we handle them...
const shutdown = () => process.exit(0)
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
