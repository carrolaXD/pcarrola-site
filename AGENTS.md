# pcarrola.com

- Página inicial em HTML, CSS e um pequeno `crane.js`, em inglês e sem build. Por agora está em construção e mostra só o Study Pomodoro e o Worth.
- Publicação no GitHub Pages a partir da raiz de `main`: cada push atualiza o site. Manter `CNAME` e `.nojekyll`.
- As capturas em `assets/` vêm dos sites públicos. A do Worth usa a demo com valores fictícios. Nunca usar dados reais.
- Para ver localmente, correr `python3 -m http.server 8000` na raiz.
- O nome e a grua são um único SVG em `index.html`, com as letras em curvas. `crane.js` só faz balançar o "a" pendurado.
- `assets/share.png` (1200x630) é a imagem de pré-visualização dos links. Se o topo mudar, gerar outra e atualizar as meta `og:`.
- O GitHub Pages guarda CSS e JS em cache. Ao alterar `styles.css` ou `crane.js`, subir o número `?v=` em `index.html`, senão aparece a página nova com o estilo antigo.
- O ícone do separador está em `assets/icon.svg`. `icon-96.png` e `apple-touch-icon.png` são gerados a partir dele: se mudar, gerar os dois outra vez e subir o `?v=`.
