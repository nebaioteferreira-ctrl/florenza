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
