import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_JSON_PATH = path.resolve(__dirname, 'src/data.json')
const MAX_BODY_BYTES = 2 * 1024 * 1024

// Runs ONLY during `vite dev` — never included in production builds.
function portfolioEditorPlugin() {
  return {
    name: 'portfolio-editor-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__portfolio-editor/save', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        let body = ''
        let totalBytes = 0
        let aborted = false

        req.on('data', (chunk) => {
          totalBytes += chunk.length
          if (totalBytes > MAX_BODY_BYTES) {
            aborted = true
            res.statusCode = 413
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'Payload too large' }))
            req.destroy()
            return
          }
          body += chunk.toString('utf8')
        })

        req.on('end', () => {
          if (aborted) return
          try {
            const parsed = JSON.parse(body)
            if (
              !parsed ||
              typeof parsed !== 'object' ||
              Array.isArray(parsed) ||
              !parsed.personalInfo ||
              !Array.isArray(parsed.projects)
            ) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(
                JSON.stringify({
                  ok: false,
                  error: 'Invalid portfolio data format',
                })
              )
              return
            }

            fs.writeFileSync(
              DATA_JSON_PATH,
              JSON.stringify(parsed, null, 2) + '\n',
              'utf8'
            )

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true }))
          } catch (err) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                error: err instanceof Error ? err.message : 'Failed to save',
              })
            )
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), portfolioEditorPlugin()],
})
