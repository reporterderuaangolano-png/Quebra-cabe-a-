import fs from 'node:fs'; import assert from 'node:assert/strict';
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
assert.equal(pkg.name,'quebra-cabeca-angola'); assert.ok(pkg.scripts.build); assert.ok(pkg.scripts.test);
const cap=fs.readFileSync('capacitor.config.ts','utf8'); assert.match(cap,/ao\.quebracabeca\.angola/); assert.match(cap,/webDir: 'www'/);
const electron=JSON.parse(fs.readFileSync('electron-builder.json','utf8')); assert.equal(electron.appId,'ao.quebracabeca.angola');
console.log('OK: metadados, scripts e identificadores coerentes.');
