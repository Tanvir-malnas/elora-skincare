import fs from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC_ROOT = path.resolve(__dirname, '../src')

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@/services/httpClient') {
      return {
        shortCircuit: true,
        url: 'data:text/javascript,export const isMockMode = true; export const httpClient = {};',
      }
    }

    if (specifier.endsWith('.webp')) {
      return {
        shortCircuit: true,
        url: `data:text/javascript,export default ${JSON.stringify(`/mock/${path.basename(specifier)}`)};`,
      }
    }

    if (specifier.startsWith('@/')) {
      let resolvedPath = path.join(SRC_ROOT, specifier.slice(2))
      if (!path.extname(resolvedPath) && fs.existsSync(`${resolvedPath}.js`)) {
        resolvedPath += '.js'
      }
      return {
        shortCircuit: true,
        url: pathToFileURL(resolvedPath).href,
      }
    }

    if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL) {
      const parentFile = fileURLToPath(context.parentURL)
      const candidate = path.resolve(path.dirname(parentFile), specifier)
      if (!path.extname(candidate) && fs.existsSync(`${candidate}.js`)) {
        return {
          shortCircuit: true,
          url: pathToFileURL(`${candidate}.js`).href,
        }
      }
    }

    return nextResolve(specifier, context)
  },
})
