import fs from 'node:fs';import assert from 'node:assert/strict';
for(const f of ['index.html','src/main.js','src/style.css','assets/logo.svg','capacitor.config.json','codemagic.yaml','src/data/catalog.js','public/illustration-list.json'])assert.ok(fs.existsSync(f),`Falta ${f}`);
const list=JSON.parse(fs.readFileSync('public/illustration-list.json','utf8'));assert.equal(list.length,410,'A galeria deve ter 410 imagens');
for(const f of list)assert.ok(fs.existsSync('public'+f),`Imagem ausente: ${f}`);
const js=fs.readFileSync('src/main.js','utf8');assert.match(js,/function startGame/);assert.match(js,/function chooseTile/);assert.match(js,/function gallery/);assert.match(js,/function sound/);
console.log('Testes aprovados: 410 ilustrações, ficheiros, galeria, jogo e áudio.');
