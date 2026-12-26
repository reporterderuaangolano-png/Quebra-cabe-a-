# Arquitectura

## Cliente

A interface é uma aplicação web servida pelo Vite. O código principal está em `src/main.js`, os estilos em `src/style.css` e o catálogo de dados em `src/data/catalog.js`. As ilustrações e os recursos PWA são servidos a partir de `public/`.

## Distribuição

- Web: Vite produz os ficheiros estáticos em `www/`.
- Android/iOS: Capacitor empacota a saída `www/` nas plataformas nativas.
- Desktop: Electron carrega `www/index.html` com isolamento de contexto e sem Node.js exposto à página.
- Servidor: `server.mjs` serve os ficheiros compilados e disponibiliza `/health`.

## Dados e privacidade

O jogo mantém os recordes localmente. Não existe nesta versão uma API de contas, pagamentos, multiplayer ou ranking centralizado. O servidor incluído não armazena dados de jogadores.
