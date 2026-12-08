# Shari: restaurante japonês com cara de cartaz pop, a barca de sushi caindo sobre o nome gigante e o dia da casa contado em horários

## Antes de começar: pergunte

Antes de escrever qualquer código, faça estas perguntas, uma por vez e em linguagem simples (a pessoa pode não ser programadora):

1. **O que você quer fazer com este site?**
   - **Montar a demo como ela é**, para ver funcionando e trocar depois.
   - **Fazer o site do meu restaurante** com esta estrutura e estas animações. Serve a japonês e a qualquer outra cozinha (pizzaria, hamburgueria, padaria, café, bar, açaí...): a estrutura é de restaurante, e o que é japonês (o katakana, as pétalas de cerejeira, o nigiri da abertura, o "Itadakimasu!") troca por equivalentes da cozinha dela.
   - **Usar só algumas peças** (a abertura com o desenho que se monta, o nome gigante com o prato por cima e as pétalas, as faixas que correm, o dia em horários, o panorama do salão, o cardápio em cards, o mural de polaroids, a comanda do rodapé) num site que já tenho.
2. Se for o restaurante dela: o nome, o tipo de cozinha, os pratos com preço, os horários, o endereço, os contatos e os links (delivery, reserva, Instagram, WhatsApp), as cores da marca (se tiver) e **que material já tem** (fotos dos pratos, do salão, da equipe, logo). Avise desde já:
   - todas as fotos mostram os pratos e o salão da demo, e nenhuma IA de código troca o prato dentro de uma foto: para os dela aparecerem, as fotos precisam ser feitas por ela ou geradas pelas receitas de `arquivos/receitas/LEIA.md`; até lá, o site funciona com as fotos da demo;
   - o prato grande do topo (a barca) e os objetos em volta dele são **recortes com fundo transparente**: uma foto dela serve se for de cima, sobre um fundo liso, com o prato inteiro no quadro;
   - o salão corre de lado a partir de **uma foto bem larga** (3 × 1); sem ela, a seção sai ou fica com a da demo.
3. Se forem peças: quais, e onde está o site que vai recebê-las.

Depois, em qualquer caminho, **monte primeiro a demo completa como descrita abaixo** e confira que ela roda: é o caminho testado e fica de referência. Só então aplique a marca ou extraia as peças, seguindo a seção "Personalizar" do guia. Termine com uma lista curta do que ainda é da demo e do que falta a pessoa mandar.

## A demo

Construa a landing page do **Shari** (marca fictícia), um restaurante japonês de bairro em São Paulo (Liberdade), com balcão de sushiman, rodízio à noite e delivery. Leia antes o guia do projeto desta pasta (`CLAUDE.md`, ou `AGENTS.md` no Codex e outros agentes: arquitetura, design system, regras de movimento e do celular, como conferir e como personalizar) e olhe as imagens em `arquivos/conceito/`: são prints do site pronto, o alvo de cada momento, em `-desktop` e `-mobile` (`00-loader`, `01-hero`, `02-dia-06h`, `02-dia-10h`, `02-dia-12h`, `02-dia-23h`, `03-panorama`, `04-cardapio`, `05-mural`, `06-fecho`, `07-rodape`).

**Tudo o que o site usa já vem pronto em `arquivos/`:** o `index.html`, o `vite.config.js` (com o plugin que monta as seções), o código inteiro em `arquivos/src/` (onze seções em HTML, as folhas de estilo e os treze módulos de movimento) e as fotos, os recortes e a fonte japonesa em `arquivos/public/`. Use tudo isso como está: não gere imagem nova, não reescreva os módulos e não troque nada por uma versão "mais simples". O trabalho é montar o projeto, instalar as dependências com as versões certas, copiar os arquivos para o lugar e conferir.

A ideia da página: **um cartaz japonês retrô, alegre e saturado, com comida de verdade recortada por cima**. Cores chapadas que trocam a cada seção, títulos numa gótica pesada com sombra dura deslocada, fotos ultra-realistas de pratos soltas sobre a cor e o dia do restaurante contado em horários. A comida é sempre o centro. A régua: cada seção tem um gesto (o desenho da abertura se montando, a barca caindo, as faixas correndo, as horas trocando, o salão correndo de lado, os cards atravessando, as polaroids caindo, a comanda imprimindo). Seção que vira bloco parado ainda não está pronta.

---

## Parte 1 — O site

### Marca e tom
- Público: quem pede japonês toda semana, casais e grupos no rodízio, delivery de domingo.
- Tom de balcão: frases curtas, número e fato ("O peixe chega às 6h", "Catorze lugares", "R$ 119 por pessoa"). Nada de "experiência gastronômica", "excelência", "sabores únicos".
- **Cores em papéis**, nunca pelo nome (`src/styles/tokens.css`), com o apelido do sushi: `--cor-hero` atum `#E5322B` (hero e fecho), `--cor-papel` arroz `#F7EEDB` (creme: texto sobre cor, papel), `--cor-tinta` nori `#16181B` (sombra dura, texto, botão), `--cor-fria` índigo `#1E3A8A` (abertura, cardápio, 6h, etiqueta), `--cor-quente` salmão `#FF8A5C` (mural, palavras gigantes), `--cor-acento` wasabi `#A8C83A` (selo, foco, 12h), `--cor-destaque` `#FFE14A` (o selo "Fresh!"). As horas do dia, as pétalas e as sombras projetadas saem desses papéis, então **a paleta inteira troca num lugar só**: `?tema=matcha` e `?tema=rosa` mostram duas outras paletas prontas.
- Tipos (Google Fonts, licença OFL, pelo Fontsource): **Dela Gothic One** nos títulos e palavras gigantes, sempre com **sombra dura** em `--cor-tinta` deslocada 0,055em para baixo e para a direita (nunca contorno); também no japonês decorativo (シャリ, すし, いただきます), que vem de um recorte da fonte só com esses caracteres (`public/fonts/dela-gothic-jp.woff2`). **Zen Kaku Gothic New** 400/500/700 nos textos e botões.
- Forma: botões em pílula com borda de 2,5 px e sombra dura de 5 px; cards com raio 22 px e borda creme de 6 px; selo redondo girando; papel picotado na comanda.

### 00 — Abertura
Tela índigo cheia. No centro, um **nigiri desenhado em SVG** (traço grosso, estilo cartaz) se monta em quatro passos com legenda em Dela Gothic One: o arroz sobe e assenta ("Lavando o arroz…"), o wasabi estala ("Ralando o wasabi…"), o salmão cai quicando em cima ("Cortando o salmão…") e a faixa de nori desce ("Itadakimasu!"); o nigiri balança. Cada parte do desenho diz no HTML a ordem e o jeito de entrar (`data-passo`, `data-jeito`: sobe, estala, cai ou desce), e as legendas são os `<span>` da legenda: trocar o desenho por outro (uma pizza montando, um hambúrguer empilhando, o logo) não mexe no JS. Quando as fontes e os recortes do hero estão prontos (mínimo ~2,6 s), a tela sobe com uma **borda de baixo em onda**. Rolagem travada durante a abertura.

### 01 — Hero (atum)
- Nav fixa: à esquerda o logo em pílula vermelha ("SHARI" + シャリ pequeno em wasabi); no centro três pílulas creme (Cardápio, Rodízio, Visitar); à direita o botão escuro "Reservar mesa". No celular, só logo e botão.
- **"SHARI" de borda a borda** (95% da largura, medido pela fonte: `data-fit`), creme com sombra.
- **A barca de sushi recortada** (vista de cima, inclinada −7°) na frente da metade de baixo das letras, com sombra projetada. Dois hashis iguais (o mesmo recorte, um espelhado): um vaza pela direita na frente do "I" (−14°), o outro à esquerda (+14°), junto do pratinho de gengibre e wasabi. O shoyu fica embaixo, à direita da barca.
- **Os hashis são arrastáveis** (só com mouse; qualquer recorte com `data-arrasta`): com o mouse em cima ele cresce um pouco (1,04); clicar e segurar levanta o hashi (escala 1,08, sombra mais longa, cursor de mão fechada) e ele segue o ponteiro; o centro não sai da hero. **Ele não muda de camada**: passa por trás do que já estava na frente dele durante o arraste e continua lá ao soltar. **Ao soltar, freia**: segue na direção e na velocidade do arraste e desacelera até parar.
- **Moldura de cartaz**: duas linhas verticais finas em creme translúcido, a ~2,2vw das bordas; nas margens, legendas verticais pequenas: à esquerda "01 — 06" no alto e 寿司 · シャリ · 酢飯 embaixo; à direita "Sushi, balcão e rodízio" no alto e "Liberdade · São Paulo" embaixo. Some no celular.
- Etiqueta índigo inclinada "Arroz temperado na casa" colada no pé do nome, à esquerda (a posição é medida do nome, então acompanha um nome mais curto ou mais comprido); selo wasabi girando "RODÍZIO TODA NOITE • DELIVERY ATÉ 23H •" com すし no meio, à direita da barca.
- Embaixo à esquerda: "Peixe que chega às 6h, arroz temperado às 10h e um balcão que só fecha depois do último temaki."; à direita, um ponto pulsando com "Hoje, das 11h30 às 23h" e o botão creme "Pedir delivery".
- **Pétalas de cerejeira caindo** em três camadas de canvas: atrás do "SHARI", pequenas e lentas, na cor do hero um pouco mais escura (quase sombra); entre o nome e a barca, em salmão; na frente da comida, poucas, maiores e mais rápidas, em creme. Cada pétala gira e vira, mostrando o verso mais escuro. As cores vêm da paleta; `data-forma` no hero troca o desenho (pétala, folha ou confete). No celular, cerca de metade; com movimento reduzido, nenhuma; param quando o hero sai da tela.
- Entrada depois da abertura: as letras sobem uma a uma, a barca cai girando de −40° com mola, os recortes entram pelas bordas, etiqueta e selo estalam. Na rolagem, cada recorte tem uma velocidade e um giro (parallax). A entrada e o parallax de cada peça são uma linha numa tabela do `hero.js`: tirar um recorte é só apagar o `<img>`.

### 02 — Faixas cruzadas
Duas faixas inclinadas em sentidos opostos (escura −4°, creme +3°) cruzando a passagem do hero para a seção seguinte, correndo sozinhas em sentidos contrários: Nigiri · Temaki · Uramaki · Sashimi · Hot roll · Gyoza · Joe · Hossomaki, com uma miniatura redonda do prato depois de cada nome. Os itens estão no HTML, uma vez só; o JS repete o bastante para emendar, e a faixa de volta usa os mesmos itens na ordem inversa.

### 03 — O dia no Shari (seção presa)
A seção fica presa e conta o dia em quatro horários. À esquerda a **hora gigante** com sombra dura, o título e duas linhas de texto, num bloco centrado na altura; à direita **duas fotos verticais inclinadas** com borda creme; embaixo, pílulas com as horas (a ativa preenchida; clicar leva à hora). As pílulas saem das próprias horas, e cada hora diz no HTML o fundo e o texto pelo nome do papel (`data-cor="fria"`, `data-texto="papel"`): qualquer número de horas funciona.
1. **06h — O peixe chega** (fundo índigo). "Salmão, atum e peixe branco direto da Ceagesp, no gelo. O sushiman escolhe peça por peça antes de a cidade acordar."
2. **10h — O arroz descansa** (creme). "Doze quilos de arroz por dia, temperado com vinagre de arroz e abanado na tina de madeira até ficar morno."
3. **12h — O balcão abre** (wasabi). "Catorze lugares de frente para os sushimen. No almoço, executivo com missoshiru e oito peças por R$ 49."
4. **23h — Último temaki** (escuro; enquanto ela está atrás da nav, o botão escuro "Reservar mesa" ganha borda creme para não sumir no fundo). "O rodízio vai até as 23h e a cozinha só apaga a luz depois do último pedido do delivery."

**Descendo, uma hora por gesto**: com roda ou trackpad, cada gesto leva exatamente à hora seguinte numa animação de ~0,9 s, e a inércia que sobra do mesmo gesto é ignorada. Quem chega de cima rolando rápido para na primeira hora. **Subindo, a rolagem é livre**, para ninguém ficar preso na volta ao topo. No toque, a seção encaixa na hora mais próxima.

Na troca: o fundo interpola de cor, a hora velha sobe e some, a nova sobe de baixo, e as fotos velhas **giram para fora desfocando** enquanto as novas entram girando ao contrário.

### 04 — Panorama do salão (seção presa)
No lugar de um vídeo: **uma foto 3:1 do salão à noite** (cozinha aberta → balcão com três sushimen → mesas de rodízio com lanternas vermelhas), na altura da tela, que **corre da direita para a esquerda** enquanto a seção fica presa (a distância de rolagem é a sobra da foto). Por cima, um degradê escuro embaixo, いただきます em wasabi, **"Itadakimasu!"** gigante em salmão com sombra e a legenda "É o "bom apetite" de lá. Aqui, a gente diz no balcão, no salão e na sua casa." Três etiquetas creme presas em pontos da foto estalam quando entram na tela: "A tábua · Salmão cortado na hora", "O balcão · 3 sushimen, 14 lugares", "O salão · Rodízio das 18h às 23h".

### 05 — Cardápio (índigo, seção presa)
A seção índigo sobe por cima do panorama com a **borda de cima em arco**. "SUSHI" gigante em salmão ao fundo; seis cards inclinados atravessam da direita para a esquerda na frente da palavra, balançando no caminho (no celular o primeiro já entra inteiro). Cada card: foto quadrada, nome, preço, quantidade, descrição curta, e a cor dele num dos quatro tons (creme, salmão, wasabi, atum), alternando para dois vizinhos não repetirem. O primeiro tem o selo "Mais pedido". Qualquer número de cards funciona: a distância da rolagem é medida da fila.
1. Combinado — R$ 129 — 32 peças · serve 2 — Nigiri, sashimi, uramaki, hossomaki e joe de salmão.
2. Nigiri — R$ 18 — 2 peças — Arroz morno, salmão cortado na hora e um toque de wasabi.
3. Temaki — R$ 34 — 1 cone — Nori crocante, salmão em cubos, cream cheese e cebolinha.
4. Filadélfia — R$ 39 — 8 peças — Salmão, cream cheese e gergelim por fora.
5. Hot roll — R$ 36 — 10 peças — Empanado na hora, molho tarê e cebolinha.
6. Gyoza — R$ 32 — 6 unidades — Recheio de porco e legumes, fundo crocante na chapa.

Botão wasabi "Ver o cardápio inteiro" embaixo, no centro.

### 06 — Mural do balcão (salmão)
"Mural do balcão" grande em creme com sombra, e à direita "As fotos que vocês mandam ficam aqui. Arraste para mexer." Seis **polaroids** espalhadas e inclinadas (foto de cliente com cara de celular + frase curta + nome e bairro) caem girando quando o mural entra, só depois de as fotos estarem carregadas (senão o card cai vazio e a foto pisca no meio da queda). Com mouse, cada polaroid **se arrasta** e vem para a frente; ao soltar, assenta com um giro novo. No celular viram duas colunas desencontradas, sem arrastar.

### 07 — Faixa e fecho (atum)
Uma faixa escura inclinada correndo: "Shoyu à vontade · Wasabi ralado na hora · Rodízio toda noite · Marque @sharisushi". Depois o fecho: à esquerda o combinado recortado na pedra, entrando girando; à direita a **comanda de rodízio** em papel creme com a borda de baixo picotada, que **sai da impressora** (revela de cima para baixo) conforme o fecho entra: "SHARI" vermelho e "MESA 07", endereço, horários com linha pontilhada até o valor (Seg a qui 11h30 às 23h; Sex e sáb 11h30 à 0h; Domingo 12h às 22h; Rodízio R$ 119 por pessoa), links Cardápio, Rodízio, Delivery e o telefone, botão escuro "Reservar mesa", "Arigatô! Volte com fome." e "© 2026 Shari · @sharisushi". Embaixo, **"SHARI" gigante** creme, cortado pelo pé da página, subindo com a rolagem.

### Interações, movimento reduzido e celular
- Botões: com mouse, sobem 2 px e a sombra dura cresce; no clique afundam sobre a sombra; foco pelo teclado com anel wasabi. As pílulas da nav ficam inclinadas em repouso (−4°, 3°, −2°) e, com o mouse em cima, endireitam e crescem um pouco. Os hovers só existem com mouse (`@media (hover: hover)`): no toque, nada fica "grudado".
- Selo "Fresh!" amarelo que segue o cursor sobre as fotos do dia, os cards e as polaroids (só com mouse).
- `prefers-reduced-motion`: sem a montagem da abertura nem a entrada do hero, sem pétalas, sem parallax e sem a comanda imprimindo; as faixas param. As seções presas continuam (andam com a rolagem da pessoa).
- Celular (390 px): nada rola para o lado; alvos de toque de 44 px; o hero com o nome, a barca e os recortes recompostos para a tela em pé.

---

## Parte 2 — Como construir (stack)

- **Vite sem framework**: HTML, CSS e JS puros. Crie o arquivo `package.json` escrevendo-o direto (não use `npm init` nem um template do `npm create`, que trazem campos e arquivos a mais), com `"type": "module"`, `"private": true` e os scripts `"dev": "vite"`, `"build": "vite build"` e `"preview": "vite preview"` (nome e versão à sua escolha), e instale com versão travada, escrito por extenso (`npm install`, não `npm i`), um comando por linha:
  - `npm install -E gsap@3.15.0 lenis@1.3.27 @fontsource/dela-gothic-one@5.3.0 @fontsource/zen-kaku-gothic-new@5.3.1`;
  - `npm install -E -D vite@8.3.5` (dependência de desenvolvimento).

  O npm pode avisar de vulnerabilidades em dependências internas do Vite (as ferramentas de desenvolvimento, que não vão para o site publicado). Não rode `npm audit fix --force`: ele troca o Vite de versão e o projeto deixa de bater com o testado.
- Crie um `.gitignore` com `node_modules/`, `dist/` e `_teste/`.
- **Copie os arquivos** com `cp` (as pastas inteiras de uma vez, um comando por linha, sem encadear com `&&`: em sessões com permissões restritas, comando composto pede aprovação):

  | de | para |
  |---|---|
  | `arquivos/index.html` | a raiz |
  | `arquivos/vite.config.js` | a raiz (o plugin `secoes` troca cada `<!-- @secao nome -->` do `index.html` por `src/sections/nome.html`; `base: './'`: o `dist/` abre em qualquer pasta da hospedagem; o servidor de desenvolvimento e o `preview` abrem na porta 5193; se ela estiver ocupada, passe outra: `npm run preview -- --port 5194`) |
  | `arquivos/src/` (a pasta inteira) | `src/` |
  | `arquivos/public/` (a pasta inteira) | `public/` |

  Os comandos, da raiz do projeto: `cp arquivos/index.html .`, `cp arquivos/vite.config.js .`, `cp -R arquivos/src src` e `cp -R arquivos/public public` (sem barra no fim do nome da pasta). Copie antes de existir uma pasta `src/` ou `public/` na raiz (senão o `cp -R` cria `src/src/`); se alguma já existir de uma tentativa anterior, apague-a antes de copiar. A pasta `arquivos/` continua onde está: não entra no site nem no `dist/`.

  Confira depois da cópia: `src/main.js`; `src/motion/` com 13 módulos (`cardapio.js`, `cores.js`, `dia.js`, `faixas.js`, `fecho.js`, `fit.js`, `fresco.js`, `hero.js`, `loader.js`, `mural.js`, `panorama.js`, `petalas.js`, `smooth.js`); `src/sections/` com 11 HTML (`loader`, `nav`, `hero`, `faixas`, `dia`, `panorama`, `cardapio`, `mural`, `avisos`, `fecho`, `fresco`) e 10 folhas CSS; `src/styles/` com 4 folhas (`site.css`, `fonts.css`, `tokens.css`, `base.css`); `public/favicon.svg`; `public/fonts/` com `dela-gothic-jp.woff2` e a licença; `public/img/` com 32 imagens (`barca`, `hashi`, `pratinho`, `shoyu` e `combinado` na raiz, `panorama`, e as pastas `dia/` com 8, `cardapio/` com 6, `mini/` com 6 e `mural/` com 6).
- **CSS numa folha só, por `<link>`**: o `arquivos/index.html` já traz, no `<head>`, o script que escolhe a paleta (`?tema=`) e pinta o fundo da abertura antes de qualquer arquivo, o estilo crítico inline (as partes do desenho da abertura nascem escondidas, a legenda mostra só o primeiro passo) e depois `<link rel="stylesheet" href="/src/styles/site.css">` (as fontes, os tokens, a base e as seções por `@import`). Mantenha assim e nunca importe CSS pelo JS: no dev do Vite ele chega depois dos módulos e a página aparece crua por um instante a cada recarregamento.
- Leia o cabeçalho dos módulos antes de mexer em qualquer coisa: `src/main.js` espera as fontes das palavras gigantes, mede cada uma (`data-fit`), cria as animações presas à rolagem, roda a abertura com a rolagem parada e só então libera a rolagem e toca a entrada do hero. O mapa de cada arquivo está no guia.
- `arquivos/conceito/` e `arquivos/receitas/` não entram no site; `arquivos/fonte/` só serve para recortar e converter fotos novas (ver o guia).
- No fim:
  - `npm run build` passa sem erro e sem aviso de arquivo faltando;
  - `npm run preview` abre o site em `http://localhost:5193/` (rodando em segundo plano, o PID do servidor é o do processo `node` do Vite, não o do `npm`): o primeiro quadro já é a tela índigo (recarregar nunca mostra a página sem estilo nem o desenho inteiro antes de se montar); o nigiri se monta em quatro passos com as legendas; a tela sobe com a onda; as letras de "SHARI" sobem, a barca cai girando, os recortes entram pelas bordas, as pétalas caem em três camadas; o console fica limpo; `?pronto` abre com tudo já no lugar e `?tema=matcha` troca a paleta inteira (fundos, horas, cards, pétalas);
  - rolando devagar e depressa, e de volta: as duas faixas correm em sentidos contrários com as miniaturas; no dia, cada gesto para baixo leva a uma hora (06h, 10h, 12h, 23h), a cor muda, as fotos giram e desfocam na troca e a pílula ativa acompanha; subindo, a rolagem é livre; o panorama corre até o fim sem sobrar faixa escura à direita e as três etiquetas estalam; a borda em arco do cardápio sobe por cima do panorama e os seis cards atravessam na frente de "SUSHI"; as polaroids caem com a foto já carregada; a comanda imprime de cima para baixo e "SHARI" sobe pelo pé;
  - com o mouse: os dois hashis crescem um pouco com o mouse em cima, crescem mais ao segurar, se arrastam e freiam ao soltar; as polaroids se arrastam e vêm para a frente; o selo "Fresh!" aparece sobre as fotos; o Tab passa por tudo com o anel wasabi visível;
  - no celular (390 × 844) nada rola para o lado (`document.documentElement.scrollWidth` igual à largura da tela): o hero recomposto em pé, o dia em coluna, o mural em duas colunas;
  - o `dist/` sobe em qualquer hospedagem estática, inclusive numa subpasta. Confira com um servidor estático de verdade, não com o `vite preview` (ele devolve o `index.html` para qualquer caminho e esconde arquivo faltando): crie uma pasta de teste dentro do projeto (`mkdir -p _teste`), copie o `dist/` para dentro dela com o nome `shari/` (`cp -R dist _teste/shari`), rode `python3 -m http.server 8765 --directory _teste` (ou outra porta, se essa estiver ocupada), abra `http://localhost:8765/shari/` e confira o console sem nenhum 404, a abertura, os recortes do hero, as miniaturas das faixas e as fotos de todas as seções. Sem navegador, faça essa parte pelo terminal: peça com `curl -I` cada arquivo que o `index.html` e o CSS do `dist/` citam (fontes, imagens, o JS e o CSS) e confira que todos respondem 200. Só arquivo conta: `url(#…)`, `href="#…"` (âncoras e o caminho do texto do selo), `tel:` e `https://wa.me/…` não são arquivos e não entram na lista. Depois derrube o servidor e apague a pasta `_teste/`;
  - as conferências de tela (a abertura, a rolagem, o mouse, o celular) pedem um navegador. Se você não tiver como ver a página, abra o site para a pessoa e confira com ela, item por item, em vez de dar por conferido; se não houver ninguém para olhar, termine dizendo com todas as letras o que ficou sem conferir.
