# Quebra-Cabeça Angola

**Versão do pacote: 1.2.1**  
Jogo de quebra-cabeça com ilustrações vectoriais inspiradas em Angola. Interface em português, galeria pesquisável, níveis de dificuldade e recordes locais.

## Conteúdo incluído

- Aplicação web/PWA: `index.html`, `src/` e `public/`.
- Catálogo com **410 ilustrações SVG**, em nove categorias.
- Identidade gráfica original em `assets/` e cópias de publicação em `public/assets/`.
- Ícones PNG de 192, 512 e 1024 px e imagem de abertura.
- Configuração Capacitor para Android e iOS.
- Aplicação desktop Electron para Windows, macOS e Linux.
- Workflow Codemagic para gerar APK Android de depuração.
- Servidor HTTP simples para servir a versão web compilada, com endpoint `/health`.
- Dockerfile, Docker Compose, testes e documentação.

## Requisitos

- Node.js 20 ou superior e npm.
- Android: JDK 17, Android SDK e Gradle (o Gradle Wrapper é gerado pelo Capacitor).
- iOS: macOS e Xcode compatível.
- Desktop: ambiente de compilação correspondente ao sistema-alvo.

## Executar em desenvolvimento

```bash
npm install
npm run dev
```

Abra o endereço local indicado pelo Vite.

## Testes e compilação web

```bash
npm test
npm run preflight
npm run build
npm run serve
```

A versão de produção é gerada na pasta `www/`. O servidor local usa a porta `4173` por padrão; pode ser alterada com `PORT=8080 npm run serve`. O endpoint `/health` permite verificar se o servidor está activo.

## Android

```bash
npm install
npm test
npm run build
npm run android:setup   # apenas na primeira preparação
npx cap sync android
cd android
./gradlew assembleDebug
```

APK de depuração esperado em `android/app/build/outputs/apk/debug/`. Para publicar na Play Store é necessário configurar assinatura de lançamento e credenciais próprias; este pacote não contém chaves privadas.

## iOS

Num Mac com Xcode:

```bash
npm install
npm run build
npm run ios:setup       # apenas na primeira preparação
npx cap sync ios
npx cap open ios
```

A assinatura, provisioning profiles e submissão à App Store exigem a conta Apple Developer do responsável.

## Windows, macOS e Linux

```bash
npm install
npm run build
npm run package:desktop
```

Os instaladores são produzidos na pasta `release/`. A compilação deve ser executada num ambiente compatível com cada sistema operativo; a assinatura de código não está incluída.

## Codemagic

O ficheiro `codemagic.yaml` contém um workflow Android de depuração. Ligue o repositório GitHub ao Codemagic e seleccione o workflow `android-debug`. O workflow instala dependências, executa testes, compila a web, prepara o Capacitor e tenta gerar o APK.

## Docker

```bash
docker compose up --build -d
```

A aplicação fica disponível na porta `4173`.

## Estrutura

```text
assets/                 identidade gráfica original
public/                 assets públicos, PWA e 410 ilustrações
src/                    código-fonte da aplicação
scripts/                verificações e ferramentas
 tests/                 testes automatizados
electron/               entrada desktop
www/                    saída de produção (gerada pelo build)
android/ e ios/         plataformas nativas (geradas pelo Capacitor)
docs/                   documentação técnica
deploy/                 notas de publicação e operação
```

## Limites conhecidos

Esta entrega organiza e prepara o projecto para builds multiplataforma. Não inclui serviços online, contas, sincronização cloud, ranking global nem multiplayer. Os recordes permanecem locais ao dispositivo. As 410 imagens são ilustrações vectoriais estilizadas; não devem ser tratadas como fotografias ou reproduções históricas rigorosas. Não está incluído APK/IPA pré-compilado nem instalador desktop nesta entrega.

Consulte `docs/CORRECCAO-CODEMAGIC-1.2.1.md` e `docs/ESTADO-DA-ENTREGA.md` para o resultado real dos testes e limitações do ambiente de construção.
