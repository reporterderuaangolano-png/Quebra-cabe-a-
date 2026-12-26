import { spawnSync } from 'node:child_process';
for (const file of ['server.mjs','src/main.js','src/data/catalog.js','electron/main.cjs','scripts/preflight.mjs']) {
  const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  if(r.status!==0){ process.stderr.write(r.stderr); process.exit(r.status||1); }
  console.log(`OK sintaxe: ${file}`);
}
