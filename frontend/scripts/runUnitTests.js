import { spawnSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const projectDirectory = realpathSync.native(process.cwd())
const vitestPath = join(projectDirectory, 'node_modules', 'vitest', 'vitest.mjs')
const { status } = spawnSync(process.execPath, [vitestPath, 'run', ...process.argv.slice(2)], {
  cwd: projectDirectory,
  stdio: 'inherit',
})

process.exitCode = status ?? 1
