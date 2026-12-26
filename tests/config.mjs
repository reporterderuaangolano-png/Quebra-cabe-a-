import fs from 'node:fs'; import assert from 'node:assert/strict';
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
assert.equal(pkg.name,'quebra-cabeca-angola'); assert.ok(pkg.scripts.build); assert.ok(pkg.scripts.test);
const cap=JSON.parse(fs.readFileSync('capacitor.config.json','utf8'));
assert.equal(cap.appId,'ao.quebracabeca.angola'); assert.equal(cap.webDir,'www');
assert.ok(!fs.existsSync('capacitor.config.ts'),'Não deve existir configuração TypeScript que exija dependência extra');
const electron=JSON.parse(fs.readFileSync('electron-builder.json','utf8')); assert.equal(electron.appId,'ao.quebracabeca.angola');
console.log('OK: metadados, scripts e identificadores coerentes.');

const workflow=fs.readFileSync('codemagic.yaml','utf8'); assert.match(workflow,/java: 21/); assert.doesNotMatch(workflow,/java: 17/);
