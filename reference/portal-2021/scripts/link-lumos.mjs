#!/usr/bin/env node
// Local-demo helper for @lumos/core (DXC's private, UNLICENSED UI library).
//   npm run lumos:link -- "<path to an installed node_modules/@lumos/core>"
// keeps a copy in .local/lumos-core (git-ignored) and installs it into node_modules/@lumos/core,
// with the packages it depends on (not saved to package.json). postinstall re-applies it,
// because npm removes packages it does not know about. Never commit or ship @lumos/core.
import { cpSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const ifPresent = process.argv.includes('--if-present');
const from = process.argv.slice(2).find((a) => !a.startsWith('--')) || process.env.LUMOS_CORE_DIR;
const keep = path.resolve('.local/lumos-core');
const target = path.resolve('node_modules/@lumos/core');

if (from) {
  if (!existsSync(path.join(from, 'package.json'))) {
    console.error(`No package.json in ${from} — point this at node_modules/@lumos/core of a project that has it installed.`);
    process.exit(1);
  }
  rmSync(keep, { recursive: true, force: true });
  cpSync(from, keep, { recursive: true, dereference: true, filter: (p) => !p.slice(from.length).includes('node_modules') });
}
if (!existsSync(path.join(keep, 'package.json'))) {
  if (ifPresent) process.exit(0);
  console.error('Usage: npm run lumos:link -- "<path to node_modules/@lumos/core>"');
  process.exit(1);
}
rmSync(target, { recursive: true, force: true });
cpSync(keep, target, { recursive: true });

const pkg = JSON.parse(readFileSync(path.join(keep, 'package.json'), 'utf8'));
const want = { ...pkg.peerDependencies, ...pkg.dependencies };
const missing = Object.entries(want).filter(([n]) => !existsSync(path.join('node_modules', n, 'package.json')));
console.log(`[demo] @lumos/core ${pkg.version} installed locally (not saved, never committed).`);
if (missing.length) {
  const specs = missing.map(([n, v]) => `"${n}@${v}"`).join(' ');
  console.log(`[demo] installing its dependencies: ${specs}`);
  execSync(`npm install --no-save --ignore-scripts ${specs}`, { stdio: 'inherit' });
  cpSync(keep, target, { recursive: true }); // npm may have pruned it while installing
}
