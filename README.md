# m-r-albuquerque.github.io

Portal profissional de Marcelo Albuquerque, publicado com Jekyll nativo do
GitHub Pages. Sem Node, sem GitHub Actions, sem analytics: editar, commitar
no GitHub Desktop, push — o Pages constrói e publica sozinho.

## Estrutura

- `index.html` — home (hero, trajetória, cases, lab, método, caderno,
  estudos, escritos, currículo, contato)
- `_cases/` — 6 cases de destaque, um arquivo Markdown por case
  (URL `/cases/<slug>/`)
- `_frentes/` — 19 frentes do caderno, um arquivo por frente
  (URL `/frentes/<slug>/`)
- `lab/historia.html` — história em 20 minutos (`/lab/historia/`),
  com `lab/historia.pdf` para download
- `_layouts/`, `_includes/` — moldura única de todas as páginas
- `assets/css/portal.css` — CSS único; `assets/js/portal.js` — JS mínimo
  progressivo; `assets/img/` — foto, favicon e imagem de compartilhamento

## Como atualizar

1. Editar o arquivo do case/frente (campos `problema`, `metodo`, `decisao`,
   `resultado`, `limite`, `prova_hoje` no topo do arquivo) ou a home.
2. Revisar o diff no GitHub Desktop.
3. Commit com mensagem clara e Push origin.
4. Aguardar ~1 minuto e conferir a página publicada.

## Regras

- Link externo abre em nova aba (`target="_blank" rel="noopener noreferrer"`);
  link interno, na mesma aba.
- Números só defensáveis, com a ressalva colada; projetado nunca é realizado.
- Nenhum dado de empregador, cliente ou pessoa; repositório público.
- Slug publicado não muda sem redirecionamento.
