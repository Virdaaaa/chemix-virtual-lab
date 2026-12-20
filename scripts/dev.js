const { spawn } = require('node:child_process');
const path = require('node:path');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

function startProcess(label, args, cwd) {
  const proc = spawn(npmCmd, args, {
    cwd,
    stdio: 'inherit',
    shell: isWin,
  });

  proc.on('error', (err) => {
    console.error(`[${label}] Gagal dijalankan:`, err.message);
  });

  return proc;
}

const serverDir = path.join(__dirname, '..', 'server');
const clientDir = path.join(__dirname, '..', 'client');

console.log('Memulai CHEMIX Backend (http://localhost:3001) & Frontend (http://localhost:5173)...');

const server = startProcess('BACKEND', ['run', 'dev'], serverDir);
const client = startProcess('FRONTEND', ['run', 'dev'], clientDir);

function shutdown() {
  server.kill();
  client.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
