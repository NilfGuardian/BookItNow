import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const targets = ['server.js', 'config', 'controllers', 'middleware', 'models', 'routes', 'utils'];

const files = [];

const walk = (p) => {
  const fullPath = join(root, p);
  const stat = statSync(fullPath);

  if (stat.isFile() && fullPath.endsWith('.js')) {
    files.push(fullPath);
    return;
  }

  if (stat.isDirectory()) {
    const entries = readdirSync(fullPath);
    for (const entry of entries) {
      walk(join(p, entry));
    }
  }
};

for (const target of targets) {
  walk(target);
}

for (const file of files) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

console.log(`Checked ${files.length} files successfully.`);
