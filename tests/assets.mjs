import fs from 'node:fs'; import assert from 'node:assert/strict';
const list=JSON.parse(fs.readFileSync('public/illustration-list.json','utf8'));
assert.equal(list.length,410,'O catálogo deve conter exactamente 410 ilustrações');
for(const p of list){ const f='public'+p; assert.ok(fs.existsSync(f),`Asset ausente: ${f}`); assert.ok(fs.statSync(f).size>100,`Asset vazio: ${f}`); }
console.log(`OK: ${list.length} ilustrações verificadas.`);
