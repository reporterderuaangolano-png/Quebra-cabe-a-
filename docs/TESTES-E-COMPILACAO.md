# Testes e compilação

## Testes locais
```bash
npm ci
npm test
npm run preflight
npm run build
```

## Android (Codemagic ou máquina com Android SDK)
```bash
npm ci
npm test
npm run build
npx cap add android   # apenas na primeira execução
npx cap sync android
cd android && ./gradlew assembleDebug
```

## iOS
Executar num Mac com Xcode instalado. `npm run ios:setup` na primeira execução e `npx cap sync ios` nas seguintes.

## Desktop
`npm run package:desktop`. O pacote deve ser construído no sistema operativo de destino para obter instaladores nativos e assinatura adequada.
