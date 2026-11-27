# LP: Pequenos do Axé, Gibis dos Orixás (nome provisório)

Montada em 23/11/2026 pelo Webdesigner.
- **Mecânica** copiada de `funis/caminho-mesa-croche`: preço num lugar só, botões, back redirect (index → promo.html), carrossel e depoimentos escondidos.
- **Visual** é próprio: gibi infantil, borda grossa, sombra chapada, cores dos orixás. Fontes Fredoka, Nunito e Caveat, todas locais em `fonts/`.
- **Rodar local:** `node servidor.cjs` → http://localhost:4245
- **Conferir:** `node conferir.cjs` e `node conferir.cjs promo.html`
- **Estudo:** `entregaveis/orixas-kids/landing/ESTUDO.md`

## Arquivos
- `index.html`: página principal. Tudo o que troca está no topo: `window.PRECO`, `PRECO_DE`, `CHECKOUT`, `PIXEL_META_ID`, `UTMIFY_ID`.
- `promo.html`: oferta de saída (back redirect), com preço e checkout próprios no topo.
- `conferir.cjs`: confere arquivos que faltam, ids, ícones, lugares de imagem ainda provisórios (`TROCAR-IMG`), outros `TROCAR`, preço escrito à mão e o seletor do back redirect.
- `servidor.cjs` e `vercel.json`: iguais aos do Caminho de Mesa (cleanUrls, cache de img e fonts).

## Ordem das seções
Faixa (PDF · e-mail · preço) · Hero ("A Galinha Pintadinha que o seu filho de axé nunca teve") · faixa das 12 saudações ·
Dor ("Sempre sentiu falta de algo infantil da nossa religião?") · O que é (frase + lista ✅) · Os 12 gibis ("Qual é o orixá do seu pequeno?") ·
Por dentro (carrossel + 4 partes + imprimir/grampear/celular) · "Mas tem no YouTube, né?" · Para que idade (3 a 10) · Bônus Erês ·
Para presentear (tia, madrinha, avó) · "Cada casa tem seu fundamento" · Depoimentos (escondidos) · Oferta (de R$ 67 por R$ 19,90 + 3 passos) ·
Garantia 7 dias · FAQ (10) · Final ("Na próxima gira, ele chega sabendo a história do orixá dele").

## Imagens que faltam (nenhuma foi gerada)
Hoje cada lugar tem um **desenho provisório em CSS** e uma etiqueta laranja com o código `TROCAR-IMG-…`, para o Heitor ver a página inteira no localhost.

As imagens saem das **páginas reais do gibi** quando o estilo do piloto for aprovado: capa e páginas do Entregador, e mockups feitos a partir delas no ChatGPT, um pedido por imagem, com a página real anexada.

| Código | Onde | O que é | De onde vem |
|---|---|---|---|
| `TROCAR-IMG-hero` | Hero | Gibi de Oxum **impresso** e aberto na mesa, com a página de colorir pintada por criança e lápis ao lado (quadrado, ~940×940) | Mockup a partir das páginas reais do piloto |
| `TROCAR-IMG-capa-<orixá>` ×12 (exu, ogum, oxossi, ossain, obaluae, oxumare, xango, iansa, oxum, iemanja, nana, oxala) | Grade "Qual é o orixá do seu pequeno?" | Capa real de cada gibi (proporção ~0,72, retrato) | Capas do Entregador |
| `TROCAR-IMG-pag-01` … `pag-08` | Carrossel "Por dentro" | 4 pares de página de história + página de colorir (Oxum, Ogum, Iemanjá, Xangô), em proporção A4 | Páginas reais do PDF |
| `TROCAR-IMG-crianca-pintando` | "Tem no YouTube?" | Criança negra de 3 a 7 anos pintando a página **impressa**, com o gibi grampeado ao lado (4:5) | **Foto real** (o ideal) ou UGC no Flow muito crível. É a resposta visual ao "é IA?" |
| `TROCAR-IMG-bonus-eres` | Bônus | Capa do gibi dos Erês (Cosme e Damião) | Entregador (ainda precisa ser feito) |
| `TROCAR-IMG-presente` | Para presentear | Gibis impressos e grampeados, amarrados com fita (quadrado) | Mockup com as capas reais |
| `TROCAR-IMG-oferta-kit` | Oferta | Montagem com as 12 capas + a dos Erês em leque | Montagem com as capas reais |
| `TROCAR-IMG-promo-capa` e `TROCAR-IMG-promo-vitrine` | promo.html | Capa (~220 px) e vitrine de capas ou páginas | Capas reais |
| `TROCAR-IMG-og` | `<head>` | `img/og.jpg` de 1200×630 para a prévia no WhatsApp | Montagem com as capas |
| Selo de garantia | Garantia | Desenhado em CSS. **Não precisa de imagem** | — |

## Falta
- [ ] **Preço: confirmar com o Heitor.**
  - Está **PROVISÓRIO R$ 19,90, de R$ 67** (index) e **R$ 9,90** (saída).
  - A ficha OFERTA.md sugeria Essencial R$ 10 / Completo R$ 17,90–25,90. A página tem **1 plano só**, como no corpo validado do nicho cristão.
  - Se ele quiser 2 planos, o bloco de planos do Caminho de Mesa entra no lugar da `.caixa`.
- [ ] **Checkout:** `TROCAR-CHECKOUT-PRINCIPAL` e `TROCAR-CHECKOUT-SAIDA` (o Cadastrador faz na Wiapy).
- [ ] **Pixel Meta e UTMify:** `TROCAR-PIXEL-META` e `TROCAR-UTMIFY-ID` (index e promo).
- [ ] **Imagens:** as 25 da index e as 2 da promo (tabela acima).
- [ ] **Gibi dos Erês:** está prometido como bônus e precisa existir antes de vender (fila do Entregador).
- [ ] **Depoimentos:** a seção fica escondida até ter print real (`?previa=1` mostra a estrutura). Nada inventado.
- [ ] **Headline:** cita a Galinha Pintadinha, que é marca de terceiro. É o ângulo nº 1 da pesquisa e está numa comparação, mas, se o Heitor preferir evitar, a alternativa pronta é **"Os orixás contados do jeito que o seu pequeno entende"**.
- [ ] **Linha das férias** ("As férias estão chegando") na oferta: é a urgência honesta de dezembro. Trocar em janeiro.
- [ ] **Nome do produto:** "Pequenos do Axé" é provisório. Ele aparece no `<title>`, na tag do hero, na frase "O que é", na caixa da oferta, na promo e no rodapé.
- [ ] **Publicar:** é a primeira publicação, então **só com o ok do Heitor**. Depois disso, criar o repo, subir na Vercel, gravar `.url-no-ar` e rodar `node scripts/publicar-site.cjs funis/orixas-kids "..."`.
