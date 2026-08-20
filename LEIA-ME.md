# Site Mestre SEO — Pizzaria e Restaurante Florenza - Caraguatatuba
Etapa: arquitetura, SEO local/semântico, intenção de busca, interlinking e conversão.

## Arquitetura entregue (10 URLs)
```
/                          Home — hub da entidade
/pizzaria-massaguacu/      Intenção: pizzaria / pizza / jantar
/restaurante-massaguacu/   Intenção: restaurante / onde comer
/almoco-massaguacu/        Intenção: almoço (público e horário distintos)
/pizza-forno-a-lenha/      Intenção: diferencial / processo
/cardapio/                 Cardápio (H1 revisado + introdução)
/delivery/                 Delivery e área de entrega
/sobre/                    História desde 1995 + desambiguação
/contato/                  Endereço, telefones, horários, reservas
/blog/                     Estrutura pronta, 7 pautas listadas
```

## Auditoria final (executada, tudo verde)
- 10/10 páginas respondendo 200; URL inexistente devolve 404 real.
- Exatamente **1 H1 por página**, com hierarquia H2/H3 abaixo.
- **10 titles e 10 meta descriptions únicos** — nenhuma duplicidade.
- **Zero links internos quebrados**, **zero páginas órfãs** (todas com 10 links de entrada).
- **Zero parágrafos longos repetidos** entre páginas.
- Todas as imagens com `alt` descritivo.
- Zero erro de JavaScript no console.
- Navegação desktop em linha única (8 itens) e **menu mobile funcional**
  (antes o menu simplesmente sumia no celular — era um bug real).
- Barra fixa inferior só no mobile, com "Pedir agora" + "Como chegar".

## Itens 1, 2, 3, 4 e 12 — o que ficou de fora, conforme pedido
Não foram configurados nesta etapa: domínio próprio, Search Console, GA4,
schema avançado, monitoramento de consultas.

**Ressalva honesta:** `sitemap.xml`, `robots.txt`, `canonical`, geo meta tags e
o schema básico (`Restaurant`, `FAQPage`, `Menu`) **já existiam** da etapa
anterior. Não removi — apagar o que já funciona seria um retrocesso. O que fiz
foi apenas manter a consistência: as páginas novas usam o mesmo template de
`<head>` e entraram no sitemap. Nenhum schema novo ou avançado foi adicionado.
Se preferir que essa camada seja removida até a etapa própria, é rápido.

## Duplicidades identificadas no cardápio (não apagadas, item 6)
1. **Aliche Nacional / Aliche Importado** — descrição idêntica no encarte
   ("tomate, aliche e parmesão"). A diferença é a origem do aliche, mas isso
   não aparece na descrição. Sugestão: explicitar "aliche nacional" e
   "aliche importado" no texto do item. **Requer validação.**
2. **Corrigi 2 erros da minha própria transcrição anterior** (conferidos contra
   o encarte): *Atum III* era "atum, palmito e requeijão" (não cebola) e
   *Caiçara I* era "...cebola e requeijão" (não mussarela). Agora Atum III/IV e
   Caiçara I/II estão corretamente diferenciados.

## Pendências
- Domínio (`DOMINIO-A-DEFINIR.com.br` ainda no canonical/OG/sitemap).
- Avaliações reais na Home (o espaço está preparado, sem texto inventado).
- Fotos que faltam: salão/mesas externas, fachada externa, almoço.
- Artigos do blog (estrutura pronta, 7 pautas locais já listadas).
- Horário: o Google mostra segunda fechada e 23h30; o site usa o horário que
  você confirmou (todos os dias, 18h30–00h00). Vale alinhar os dois.

## Conversão — atualização
- **Cardápio clicável**: os 110 "Consultar valores" viraram links diretos para o
  WhatsApp, cada um com o sabor já preenchido na mensagem
  (ex.: "Oi! Quero consultar o valor da pizza Marguerita."). O cliente chega na
  conversa já dizendo o que quer, sem precisar digitar.
- **Botão flutuante do WhatsApp** em todas as 11 páginas (inclusive a 404).
  No mobile ele sobe para 84px do rodapé, para não colidir com a barra fixa —
  testado, não há sobreposição.
- Todos os novos links já são rastreados pelo evento `clique_whatsapp` do
  `main.js`, com o parâmetro `contexto` (`item_cardapio`, `botao_flutuante`).

### Ponto de atenção: CTA duplicado no mobile
No celular, o botão flutuante e o "Pedir agora" da barra fixa levam ao mesmo
lugar, e o flutuante passa por cima do conteúdo ao rolar. Funciona, mas é
redundante. Se quiser deixar só a barra no celular, basta adicionar em
`assets/style.css`:

```css
@media (max-width: 900px) { .wpp-flutuante { display: none; } }
```

## Logo da marca — integrado
O logo oficial foi recortado do arquivo enviado (fundo removido, círculo com
antialias) e aplicado em:
- **Cabeçalho** de todas as 11 páginas, ao lado do nome e do descritor
  "Massaguaçu · Caraguatatuba".
- **Rodapé**, junto ao nome completo da empresa.
- **Favicon** (`/favicon.ico` multi-tamanho 16/32/48) e **apple-touch-icon**
  (180px), para o ícone na aba do navegador e na tela inicial do celular.
- **Campo `logo` do schema** `Restaurant` (antes apontava para uma foto de pizza).

Arquivos gerados em `/img/`: `logo-florenza-512/256/128` em PNG e WebP,
`apple-touch-icon.png`, `favicon-32.png`. O WebP de 128px tem 8,5 KB.

### Paleta ajustada às cores reais da marca
Amostrei as cores diretamente do logo e corrigi dois tokens que estavam
"de ouvido":
- `--pinheiro` era `#1F4A38` (verde azulado). Agora `#35573A`, derivado do verde
  real do logo (`#3E633A`), levemente escurecido para garantir contraste.
- Novo token `--vinho: #730506`, o bordô do logo — agora usado na borda do
  cabeçalho, no lugar do laranja, para o logo assentar no topo escuro.
- `--chama` (`#E8A33D`) já coincidia com o dourado do logo, então ficou.
- `--brasa` segue no CTA: laranja converte melhor em botão que o bordô, que é
  escuro demais para superfície de ação.

Contraste verificado: verde sobre creme **7,39:1** e vinho sobre creme
**10,86:1** — ambos acima do mínimo AA (4,5:1), com folga para AAA.
