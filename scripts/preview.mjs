import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

await import('./build.mjs');
const port = process.env.PORT || '4173';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const server = spawn('python3', ['-m', 'http.server', port, '--bind', '127.0.0.1', '--directory', dist], { stdio: 'inherit' });
server.once('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
server.once('exit', (code) => { process.exitCode = code ?? 0; });
