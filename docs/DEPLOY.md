# Publicação

## Hospedagem web

Execute `npm install && npm run build` e publique o conteúdo de `www/` num alojamento estático com HTTPS. Configure fallback de rotas para `index.html` se o alojamento exigir.

## Servidor Node/Docker

Execute `docker compose up --build -d`. Use proxy reverso HTTPS na frente do serviço e monitorize `/health`.

## Android / Codemagic

Ligue o repositório ao Codemagic e execute `android-debug`. O artefacto é um APK de depuração, destinado a testes. Para distribuição comercial, criar workflow de release com keystore protegida em variáveis seguras.

## Lojas

A publicação na Play Store/App Store exige contas de programador, política de privacidade publicada, classificação etária, ícones/screenshots finais, assinatura e testes em dispositivos. Não inserir credenciais no repositório.
