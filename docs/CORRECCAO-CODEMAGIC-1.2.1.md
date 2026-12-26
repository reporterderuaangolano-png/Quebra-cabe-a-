# Correcção Codemagic — versão 1.2.1

## Erro observado
O Codemagic não conseguia preparar a plataforma Android porque o projecto continha
`capacitor.config.ts`, mas não tinha TypeScript instalado.

## Correcção aplicada
- Substituído `capacitor.config.ts` por `capacitor.config.json`.
- Mantidos o mesmo `appId`, nome da aplicação e directório `www`.
- Removida a secção `publishing.email` vazia do `codemagic.yaml`.
- Actualizados os testes e a documentação para validar a configuração JSON.
- Não foi adicionada dependência TypeScript.

## Validação local executada
- `node tests/run.mjs` — aprovado.
- `node tests/config.mjs` — aprovado.
- `node tests/assets.mjs` — aprovado; 410 ilustrações verificadas.
- `node --check src/main.js` — aprovado.

## Limitação
Este ambiente não contém `node_modules` nem `package-lock.json`, portanto não foi
possível executar `npm run build`, `npx cap sync android` ou gerar APK aqui.
O workflow Codemagic continuará a instalar as dependências antes da compilação.
