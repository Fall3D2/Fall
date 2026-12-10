# Fallspace · nova interface

## Publicar (Firebase Hosting)
A pasta `public/` já está pronta: é o site inteiro.

1. Copie o conteúdo de `public/` para a pasta de hosting do seu projeto Firebase
   (a que aparece em `"public"` no seu `firebase.json`).
2. Rode `firebase deploy --only hosting`.

Seu progresso não se perde: a chave do navegador (`olimpo-uerj-2028-v1`), o formato
dos dados e a sincronização com a conta Google (`sync.js`) continuam os mesmos.

## Editar
- `src/styles.css`: todo o visual (tokens de cor no topo; temas `estoa` = Horizonte claro, `hades` = Cometa escuro)
- `src/app.js`: planejador + interface (os dados do cronograma ficam na primeira linha)
- `src/motion.js`: animações (transições de tela, confete, pop ao marcar)
- `src/index.html`: estrutura da página

Depois de editar: `npm i -D esbuild` e `node tools/build.mjs` (gera `public/` de novo).
