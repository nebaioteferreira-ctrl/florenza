# LEIA-ME — Site Florenza (reconstrução com psicologia das cores)

## O que é isto
Site estático completo (5 páginas), reconstruído com uma paleta de cores pensada
para o negócio — ver rationale completo no chat / seção "Paleta" abaixo.
Sem framework, sem build, sem requisição externa. CSS + JS = ~15KB juntos.

## Estrutura
```
/index.html            Home
/cardapio/index.html   Cardápio — 91 sabores de pizza + esfihas + lanches (dados reais)
/delivery/index.html   Delivery e área de entrega
/sobre/index.html      Nossa história
/contato/index.html    Endereço, horários, reservas
/404.html
/robots.txt
/sitemap.xml
/assets/style.css
/assets/main.js
/img/                  17 fotos reais do Instagram, já em WebP + AVIF
```

## Antes de publicar
1. **Domínio** — trocar `DOMINIO-A-DEFINIR.com.br` (canonical, OG, schema, sitemap, robots).
2. **Coordenadas** — trocar `"PREENCHER"` no schema da Home (latitude/longitude).
3. **Avaliações da Home** — a seção "O que dizem nossos clientes" está de propósito
   sem depoimentos. Cole 3 avaliações reais do Google (nome + mês) no lugar do
   comentário `<!-- CONFIRMAR COM O CLIENTE -->` em `index.html`. Nunca inventar.
4. **Cardápio → noindex** — a página está com `noindex,follow` até confirmar:
   - a regra exata do "pizza de dois sabores" (o flyer diz que não cobra o valor
     do sabor mais caro, mas não diz qual valor cobra);
   - se os preços de esfiha (flyer de 09/02/2024) ainda valem — são bem mais
     antigos que os de pizza (dez/2025) e lanches (mar/2026).
   Depois de confirmar os dois pontos, trocar `noindex,follow` por `index,follow`
   no `<meta name="robots">` de `cardapio/index.html`.
5. **Facebook URL** — o `sameAs` do schema da Home está com um link placeholder
   do Facebook. Trocar pela URL real da página "Pizzaria Florenza | Caraguatatuba SP".
6. **GA4** — colar o snippet antes de `</head>` nas 5 páginas. Os eventos
   (`clique_whatsapp`, `clique_telefone`, `clique_rota`, `abrir_cardapio`) já
   disparam via `dataLayer.push` em `main.js` — é só marcar como conversão no GA4.
7. **HTTPS + 301** — como já estava no checklist original.
8. **Fotos que ainda faltam** (nenhuma das novas cobre isso): salão/mesas
   externas, fachada externa, fotos do almoço, broto fechado na caixa.

## Paleta (psicologia das cores) — resumo técnico
| Token | Hex | Papel | Por quê |
|---|---|---|---|
| `--brasa` | `#C1440E` | CTA primário (Pedir no WhatsApp) | Laranja-brasa, não vermelho de fast-food — apetite e urgência, tirado da cor real das brasas do forno da casa |
| `--chama` | `#E8A33D` | Selo aberto/fechado, destaques | Âmbar de chama — acolhimento, calor, "tá aberto" |
| `--pinheiro` | `#1F4A38` | Nav, CTA secundário (ligar/rota) | Verde da própria marca Florenza — confiança, tradição |
| `--forno` | `#201811` | Fundo escuro, texto, rodapé | Interior do forno à noite — deixa o fogo das fotos ser o único elemento saturado |
| `--massa` | `#FAF3E7` | Fundo geral | Cor de massa crua — artesanal, nunca branco de e-commerce |

Elemento-assinatura: o selo "aberto agora" pulsa como uma brasa (respeitando
`prefers-reduced-motion`), e o hero da Home nasce de dentro de um arco escuro
(referência direta ao arco de tijolos do forno a lenha da casa).
