import { spawnSync } from 'node:child_process';
for (const file of ['tests/config.mjs','tests/assets.mjs','tests/syntax.mjs','tests/smoke-test.mjs']) { const r=spawnSync(process.execPath,[file],{stdio:'inherit'}); if(r.status!==0) process.exit(r.status||1); }
console.log('SUCESSO: bateria de testes concluída.');
