const { spawnSync } = require('node:child_process');
const path = require('node:path');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

for (const dir of ['server', 'client']) {
  const target = path.join(__dirname, '..', dir);
  console.log(`\nInstal dependensi di ${dir}/...`);
  const res = spawnSync(npmCmd, ['install'], {
    cwd: target,
    stdio: 'inherit',
    shell: isWin,
  });
  if (res.status !== 0) {
    process.exit(res.status || 1);
  }
}

console.log('\nSemua dependensi selesai diinstal!');
