# Site — Pizzaria e Restaurante Florenza (Massaguaçu, Caraguatatuba)

Site estático, sem framework e sem build. É só subir os arquivos para a
hospedagem. Um único CSS e um único JS, ambos com menos de 10 KB.

## Estrutura

```
/index.html            Home
/cardapio/index.html   Cardápio  (está com noindex — ver abaixo)
/delivery/index.html   Delivery e área de entrega
/sobre/index.html      Nossa história (desde 1995)
/contato/index.html    Endereço, horários, reservas
/404.html              Página de erro personalizada
/robots.txt
/sitemap.xml
/assets/style.css      CSS único
/assets/main.js        Status aberto/fechado, mapa sob demanda, eventos GA4
/img/                  Imagens (ver img/LEIA-ME.txt)
```

## ANTES DE PUBLICAR — checklist

1. **Domínio.** Todos os arquivos usam o texto `DOMINIO-A-DEFINIR.com.br`.
   Substitua em todos eles pelo domínio real (canonical, Open Graph, schema,
   sitemap e robots). `pizzariaflorenza.com.br` pertence à marca homônima de
   Santa Catarina — verifique disponibilidade de algo como
   `florenzacaragua.com.br` ou `florenzamassaguacu.com.br`.

2. **Imagens.** Salve as fotos em `/img/` com os nomes exatos listados em
   `img/LEIA-ME.txt`. Sem isso as páginas abrem, mas ficam sem foto.

3. **Coordenadas.** Em `index.html`, no bloco de schema, troque
   `"latitude": "PREENCHER"` e `"longitude": "PREENCHER"` pelas coordenadas
   reais (clique com o botão direito no ponto exato dentro do Google Maps).

4. **Avaliações.** Na Home, na seção "O que dizem nossos clientes", troque as
   duas citações por três avaliações atuais copiadas do Perfil da Empresa no
   Google, com o primeiro nome e o mês de cada uma.
   **Não** adicione `aggregateRating` ao schema: a avaliação é de terceiro e
   marcação autorreferente de review viola as diretrizes do Google.

5. **Cardápio.** A página `/cardapio/` está com
   `<meta name="robots" content="noindex,follow">` de propósito, porque os
   itens e preços ainda não existem. Depois de preencher todos os blocos
   marcados com a caixa vermelha `PREENCHER`:
   - troque o noindex por `index,follow,max-image-preview:large`;
   - ative o bloco de schema `Menu` que está comentado no fim do arquivo;
   - acrescente a URL ao `sitemap.xml`.

6. **HTTPS obrigatório** e redirecionamento 301 de http para https e de
   www para sem-www (ou o contrário — escolha um e mantenha).

7. **404.** Configure a hospedagem para servir `/404.html` com status HTTP 404.

## Analytics

O `main.js` já dispara os eventos de conversão. Basta colar o snippet do
Google Analytics 4 antes de `</head>` em cada página. Eventos enviados:

| Evento | Quando |
|---|---|
| `clique_whatsapp` | qualquer link `wa.me` (com o parâmetro `contexto` do bloco) |
| `clique_telefone` | qualquer link `tel:` |
| `clique_rota` | links do Google Maps |
| `abrir_cardapio` | links para `/cardapio/` |

Marque os quatro como conversão no GA4. E coloque **UTM nos links do Perfil
da Empresa no Google** (site, publicações e botão de pedido) para separar o
tráfego do GBP do orgânico comum.

## Regras de conteúdo deste projeto

- **Nunca publicar taxa de entrega** em nenhuma página. Valores de entrega são
  tratados apenas no WhatsApp, no momento do pedido. (Decisão do cliente.)
- **Não afirmar tempo médio de entrega** enquanto não houver um número real.
- **Fundação confirmada pelo cliente: novembro de 1995.** Em dezembro de 2005 o
  comando passou para o pizzaiolo principal da casa. Use "desde 1995" e "mais de
  30 anos" — nunca os "26/27 anos de tradição" que aparecem na busca, porque
  esses vídeos são das Florenzas homônimas de Santa Catarina.
- **Mais de 90 sabores** de pizzas e esfihas, confirmado pelo cliente.
- O rodapé traz a frase de desambiguação de entidade em todas as páginas.
  Ela é pequena, mas é o que ensina o Google e os mecanismos de IA a separarem
  esta casa das homônimas de outros estados. **Não remover.**

## Páginas ainda não construídas

| Página | Falta |
|---|---|
| `/almoco/` | informações da operação do almoço (prato feito, self-service, marmita, prato do dia) |
| `/blog/` | fase 2, só depois de 90 dias de dados no Search Console |

## Ações no Perfil da Empresa no Google (independem do site)

1. Corrigir o horário: está 23:30 / entrega até 23:00. O correto é **00:00**.
2. Trocar o campo "Site" — hoje aponta para o Instagram — pelo domínio novo.
3. Subir as fotos do forno e das pizzas doces, categorizadas.
4. Avaliar adicionar categoria secundária "Restaurante", já que a operação de
   almoço existe e hoje não é sinalizada.
