# Blog Florenza — o que foi feito

## Escopo respeitado
Alterados apenas 3 arquivos:
1. `blog/index.html` — refeito do zero
2. `assets/style.css` — **somente acréscimo** de 68 linhas no fim, todas com
   prefixo `.blog-*`
3. `sitemap.xml` — inclusão dos 6 artigos (exigência do item 13)

Criados: 6 diretórios novos em `/blog/<slug>/`.

### Prova técnica de que nada mais mudou
- **Hash SHA-256** de todos os arquivos comparado antes/depois: 12 arquivos
  inalterados (Home, Pizzaria, Restaurante, Almoço, Forno a lenha, Cardápio,
  Delivery, Sobre, Contato, 404, robots.txt, main.js).
- **CSS**: removendo o bloco novo do fim, o hash bate exatamente com o original
  (`57409b2d21c5d584`) — prova de que nenhuma regra anterior foi tocada.
- **Comparação pixel a pixel** (full-page, 390px) das 10 páginas existentes
  antes e depois: **todas idênticas**, `getbbox()` retornou `None` em todas.
- Header, footer e menu não foram alterados. O blog usa os mesmos componentes,
  sem modificá-los. `/blog/` já existia no rodapé, então nem isso mudou.

## Artigos publicados (6)
| URL | Categoria | Palavras |
|---|---|---|
| `/blog/escolher-onde-comer-praia-massaguacu/` | Massaguaçu | ~666 |
| `/blog/pizza-artesanal-forno-a-lenha-diferencas/` | Pizza e Gastronomia | ~629 |
| `/blog/massaguacu-o-que-fazer-depois-da-praia/` | Massaguaçu | ~560 |
| `/blog/como-escolher-sabores-de-pizza-para-dividir/` | Dicas e Curiosidades | ~558 |
| `/blog/pizza-esfiha-ou-lanche-qual-pedir/` | Dicas e Curiosidades | ~525 |
| `/blog/pedido-de-pizza-delivery-alta-temporada-litoral/` | Caraguatatuba | ~671 |

## Auditoria SEO (tudo verde)
- 7/7 páginas com **exatamente 1 H1**, hierarquia H2/H3 correta.
- **7 titles e 7 meta descriptions únicos** — nenhuma duplicidade.
- **Canonical autorreferente** correto em todas.
- **Breadcrumbs** visuais + `BreadcrumbList` em todas.
- **BlogPosting** em todos os artigos (headline, description, image,
  datePublished, dateModified, author, publisher, mainEntityOfPage,
  articleSection). `Blog` + `blogPost[]` no índice.
- `og:type` trocado para `article` **apenas nos artigos**, com `og:image` própria.
- FAQPage **não** foi adicionado (conforme item 12).
- Zero links internos quebrados. Zero erro de JavaScript.
- Nenhuma frase longa repetida entre artigos.

## Canibalização — verificado
Nenhum H1 ou title coincide com as 6 intenções vetadas. Os títulos foram
construídos para intenções distintas das páginas comerciais:
- forno a lenha → o artigo explica **o processo**, não vende "pizza no forno a lenha em Massaguaçu";
- delivery → o artigo trata de **planejamento na alta temporada**, não de "delivery em Caraguatatuba";
- Massaguaçu → os dois artigos locais tratam de **critério de escolha** e **o que fazer depois da praia**, não de "restaurante em Massaguaçu".

## Densidade de termos locais (sem stuffing)
| Artigo | Massaguaçu | Caraguatatuba |
|---|---|---|
| escolher-onde-comer-praia | 5x (0,8%) | 1x |
| massaguacu-depois-da-praia | 4x (0,7%) | 1x |
| delivery-alta-temporada | 3x (0,4%) | 1x |
| pizza-artesanal-forno | 1x (0,2%) | 0x |
| escolher-sabores / pizza-esfiha-lanche | 0x | 0x |

Dois artigos não citam a localidade nenhuma vez — é intencional: a intenção
deles é puramente informacional e forçar o termo seria stuffing.

## Âncoras internas — variadas, sem repetição
`/cardapio/` recebe 6 links com 3 textos diferentes; `/restaurante-massaguacu/`
recebe 4 com 4 textos diferentes; `/delivery/` 4 com 4 textos diferentes.
Também há links entre artigos ("Leia também"), com 2 relacionados por artigo.

## Categorias
As 5 categorias aparecem como **rótulo visual** nos cards e no `articleSection`
do schema, mas **não foram criadas páginas de categoria** — conforme item 5,
já que ainda há pouco conteúdo por categoria.

## Conteúdo
Todos os fatos sobre a Florenza citados nos artigos já constavam no site:
forno a lenha, desde 1995, massa fina feita diariamente, 90+ opções, esfihas
abertas no mesmo forno, bairros do delivery, horários dos dois períodos,
salão/mesas externas/Wi-Fi/jogos, Pix/cartão/dinheiro, reservas. Nada inventado.

## Pendência
Data de publicação está como 2026-08-20 em todos os artigos. Se quiser
escalonar as publicações ao longo de semanas, é só ajustar `DATA_PUB` por artigo.
