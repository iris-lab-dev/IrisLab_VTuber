import { cpSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const outDir = join(root, 'out')
const docsDir = join(root, 'docs')

if (!existsSync(outDir)) {
  throw new Error('Static export output directory "out" was not found.')
}

if (existsSync(docsDir)) {
  rmSync(docsDir, { recursive: true, force: true })
}

cpSync(outDir, docsDir, { recursive: true })
