import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'

const require = createRequire(import.meta.url)
const nextCli = require.resolve('next/dist/bin/next')
const port = process.env.PORT || '3000'

const child = spawn(process.execPath, [nextCli, 'dev', '--port', port, '--hostname', '0.0.0.0'], {
  env: {
    ...process.env,
    NODE_OPTIONS: [process.env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' '),
  },
  stdio: 'inherit',
})

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal)
  process.exit(code ?? 1)
})
