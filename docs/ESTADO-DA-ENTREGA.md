# Estado técnico da entrega — Quebra-Cabeça Angola 1.2.0

## Incluído
- Aplicação web em módulos ES, com cinco dificuldades e 410 ilustrações SVG locais.
- Galeria pesquisável com filtros por categoria.
- Puzzle por troca de peças, selecção por toque/clique e suporte a arrastar e largar em computador.
- Temporizador, movimentos, pontuação e recordes locais por imagem/dificuldade.
- Efeitos sonoros com opção de silenciar; pré-visualização da imagem; modo PWA e cache offline.
- Configurações Capacitor, Electron, Codemagic e Docker; documentação e testes automatizados.

## Verificações executadas neste ambiente
- `npm test`: aprovado.
- `npm run preflight`: aprovado; Node, npm e Java detectados.
- `node --check src/main.js`: aprovado.
- Catálogo: 410/410 ficheiros presentes e não vazios.

## Não confirmado
- Build Vite de produção: não executado com sucesso neste ambiente porque as dependências npm não estão instaladas localmente.
- APK: não compilado; Android SDK/ADB não disponível neste ambiente.
- IPA: não compilado; Xcode não disponível (requer macOS).
- Instaladores Electron: não compilados.
- Testes em dispositivos físicos: não realizados.

## Nota sobre o tamanho
O ZIP contém código-fonte, ilustrações SVG e assets de identidade. O tamanho comprimido não é um indicador de qualidade: SVG e JavaScript comprimem muito bem. Não são incluídos `node_modules`, SDKs, APKs, nem pastas de build geradas, para evitar inflacionar o pacote com dependências e binários de ambiente. A compilação é reproduzível através dos scripts e do workflow Codemagic após instalação das dependências.
