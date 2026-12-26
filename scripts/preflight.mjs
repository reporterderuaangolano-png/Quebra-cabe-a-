import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const checks = ['package.json','index.html','src/main.js','src/style.css','assets/logo.svg','public/illustration-list.json','capacitor.config.ts','codemagic.yaml','electron/main.cjs'];
let failed = false;
for (const f of checks) { const ok = fs.existsSync(f); console.log(`${ok?'OK':'FALTA'} ${f}`); if(!ok) failed = true; }
for (const cmd of ['node','npm','java','adb','xcodebuild']) { const r=spawnSync(cmd, cmd==='node'?['--version']:['--version'], {encoding:'utf8'}); console.log(`${r.status===0?'DISPONÍVEL':'NÃO DISPONÍVEL'} ${cmd}${r.status===0?': '+(r.stdout||r.stderr).trim().split('\n')[0]:''}`); }
if(failed) process.exit(1);
