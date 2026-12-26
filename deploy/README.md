# Operação e deploy

A saída publicável é `www/`. Para servidor próprio, `npm run serve` inicia o servidor HTTP na porta 4173 (configurável por `PORT`). Para Docker, usar `docker compose up --build -d`. Recomenda-se HTTPS via proxy reverso e monitorização de `/health`.
