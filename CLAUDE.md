# Guia do projeto — Shari

(Salve como `CLAUDE.md` na raiz do projeto se você usa o Claude Code, ou como `AGENTS.md` se usa o Codex, o Cursor ou outro agente. O conteúdo é o mesmo.)

Landing page do Shari, um restaurante japonês fictício de bairro, com balcão, rodízio e delivery. Vite sem framework, GSAP (ScrollTrigger) e Lenis, fontes Dela Gothic One e Zen Kaku Gothic New. A cara vem de um **cartaz japonês retrô**: cores chapadas que trocam por seção, gótica pesada com sombra dura, fotos ultra-realistas de comida recortadas soltas sobre a cor. O código já vem pronto em `arquivos/src/`, a página no `arquivos/index.html` e as imagens em `arquivos/public/`: o trabalho é montar, conferir e, depois, personalizar. A régua: cada seção tem um gesto (o desenho da abertura se montando, a barca caindo, as faixas correndo, as horas trocando, o salão correndo de lado, os cards atravessando, as polaroids caindo, a comanda imprimindo). Se uma seção virou bloco parado, ainda não está pronta.

O site foi feito para ser mudado: os textos e os dados estão no HTML das seções, as cores num bloco só, e o JS lê o que o HTML tem (quantas horas, quantos pratos, quantos recortes, que desenho na abertura). Quase toda mudança que a pessoa pedir é editar HTML ou CSS, sem tocar nos módulos.

## Arquitetura
- **Uma seção por arquivo.** O `index.html` só tem o `<head>` e a ordem das seções (`<!-- @secao hero -->` etc.); o plugin `secoes` do `vite.config.js` troca cada marca pelo `src/sections/<nome>.html` no dev e no build. Mudar a ordem das seções ou tirar uma é mexer nessa lista (ver "Tirar, repetir ou trocar seções").

  | seção (`src/sections/`) | o que tem | estilo | movimento |
  |---|---|---|---|
  | `loader.html` | o desenho da abertura (SVG do nigiri) e as legendas | `loader.css` | `loader.js` |
  | `nav.html` | logo, três pílulas, botão "Reservar mesa" | `nav.css` | — |
  | `hero.html` | o nome gigante, a barca e os recortes, a moldura, a etiqueta, o selo, a frase, o horário de hoje, os três `<canvas>` das pétalas | `hero.css` | `hero.js`, `petalas.js` |
  | `faixas.html` | os pratos das duas faixas cruzadas | `faixas.css` | `faixas.js` |
  | `dia.html` | as horas do dia (texto, cores, duas fotos cada) | `dia.css` | `dia.js` |
  | `panorama.html` | a foto larga do salão, as três etiquetas, o título | `panorama.css` | `panorama.js` |
  | `cardapio.html` | a palavra gigante e os cards dos pratos | `cardapio.css` | `cardapio.js` |
  | `mural.html` | as polaroids (foto, frase, nome e bairro) | `mural.css` | `mural.js` |
  | `avisos.html` | a faixa de avisos antes do fecho | `faixas.css` | `faixas.js` |
  | `fecho.html` | o combinado, a comanda (endereço, horários, links, telefone), o nome do rodapé | `fecho.css` | `fecho.js` |
  | `fresco.html` | o selo "Fresh!" que segue o cursor | `fresco.css` | `fresco.js` |

- **O CSS é uma folha só**, `src/styles/site.css` (por `@import`, nesta ordem: `fonts.css`, `tokens.css`, `base.css` e uma folha por seção), ligada por `<link>` no `<head>`. Antes dela, inline: o script que escolhe a paleta (`?tema=`) e pinta o fundo da abertura, e o estilo crítico (as partes do desenho da abertura nascem escondidas; a legenda mostra só o primeiro passo). Nunca importe CSS pelo JS: no dev do Vite ele chega depois dos módulos e a página pinta crua por um instante a cada recarregamento.
- **Módulos** (`src/motion/`; cada um explica o que faz no cabeçalho):

  | arquivo | o que faz |
  |---|---|
  | `src/main.js` | a ordem: faixas, arrastar e selo; espera as fontes de tudo que tem `data-fit` ou é japonês e mede as palavras gigantes; cria as animações presas à rolagem; roda a abertura com a rolagem parada; libera a rolagem e toca a entrada do hero. `?pronto` pula a abertura e a entrada |
  | `smooth.js` | o Lenis no relógio do GSAP (`lerp` 0,1) e os links internos (`href="#..."`) rolando por ele |
  | `fit.js` | a palavra que ocupa uma fração exata da largura (`data-fit="0.95"` no HTML) |
  | `cores.js` | lê as cores dos tokens para o JS (as horas do dia e as pétalas seguem a paleta sem repetir valor) |
  | `loader.js` | a abertura: monta as partes com `data-passo` na ordem, do jeito de `data-jeito` (`sobe`, `estala`, `cai`, `desce`), trocando a legenda; depois a tela sobe com a onda |
  | `hero.js` | duas tabelas no topo: `ENTRADA` (de onde cada peça vem e quando) e `PARALLAX` (onde termina quando o hero sai). Peça que não existe no HTML é pulada. E o arrastar dos recortes com `data-arrasta` |
  | `petalas.js` | as pétalas em três camadas, com as cores da paleta; `data-forma` no `.hero`: `petala`, `folha` ou `confete` |
  | `faixas.js` | repete os itens de cada faixa para o letreiro emendar; a faixa `data-volta` usa os itens da anterior, na ordem inversa |
  | `dia.js` | a linha do tempo presa: uma troca por hora (fundo, número, textos, fotos), as pílulas feitas a partir das horas, uma hora por gesto descendo, rolagem livre subindo, encaixe no toque, a borda clara do botão da nav sobre fundo escuro |
  | `panorama.js` | a foto correndo de lado (a distância é a sobra da foto) e as etiquetas estalando |
  | `cardapio.js` | a fila de cards atravessando a palavra (a distância é medida da fila) |
  | `mural.js` | a queda das polaroids depois de as fotos carregarem, e o arrastar |
  | `fecho.js` | a comanda imprimindo, o combinado entrando, o nome subindo |
  | `fresco.js` | o selo que segue o cursor sobre as fotos |

## Design system
- **Cores em papéis**, nunca pelo nome, em `src/styles/tokens.css`: `--cor-hero` (o fundo do hero e do fecho, o logo), `--cor-papel` (creme: texto sobre cor, comanda, cards claros), `--cor-tinta` (sombra dura, texto, botão escuro), `--cor-fria` (abertura, cardápio, etiqueta), `--cor-quente` (mural, palavras gigantes), `--cor-acento` (selo, foco, botão de destaque, o ponto de "aberto"), `--cor-destaque` (o "Fresh!") e `--cor-sombra` (a sombra projetada, calculada do hero). Três paletas: `shari` (padrão: atum `#E5322B`, arroz `#F7EEDB`, nori `#16181B`, índigo `#1E3A8A`, salmão `#FF8A5C`, wasabi `#A8C83A`), `matcha` e `rosa` (`?tema=matcha`, `?tema=rosa`). Nenhuma cor solta no CSS das seções: transparência é `color-mix(in srgb, var(--cor-papel) 32%, transparent)`.
- **Contraste**: texto creme só sobre `--cor-hero`, `--cor-fria`, `--cor-tinta` ou foto escurecida; texto escuro sobre `--cor-papel`, `--cor-quente` e `--cor-acento`. A sombra dura é sempre `--cor-tinta`: por isso o hero e a cor fria precisam ser médios ou escuros, mas não pretos (sombra preta em fundo preto some).
- Sequência de fundos: fria (abertura) → hero → fria, papel, acento, tinta (as horas) → foto (panorama) → fria (cardápio) → quente (mural) → hero (fecho).
- **Tipos**: Dela Gothic One (`--ff-display`: títulos, palavras gigantes, preços, katakana) sempre com `text-shadow: var(--sombra)` (0,055em); Zen Kaku Gothic New (`--ff-texto`) 400/500/700 nos textos e botões. Pelo Fontsource (OFL: uso comercial liberado). O katakana não usa o arquivo japonês inteiro (1 MB): é um recorte com só os caracteres da demo em `public/fonts/dela-gothic-jp.woff2`, licença ao lado. Caractere japonês novo pede um recorte novo da mesma fonte.
- **Palavras gigantes** ("SHARI" do hero e do rodapé, "SUSHI", "Itadakimasu!"): `data-fit` com a fração da largura; o texto pode mudar e o tamanho acompanha.
- **Forma**: botão em pílula (`.botao`, variantes `--tinta`, `--papel`, `--acento`) com borda de 2,5 px e sombra dura; cards com `--raio` 22 px e `--borda` creme de 6 px; etiquetas inclinadas; selo redondo girando; cards do cardápio em quatro cores (`prato--papel`, `--quente`, `--acento`, `--hero`).
- **Recortes** (barca, hashi, pratinho, shoyu, combinado): WebP com fundo transparente e a sombra feita no CSS (`drop-shadow`), nunca sombra dentro da foto.

## Regras de movimento
- Lenis no relógio do GSAP; um laço só para a rolagem suave e o ScrollTrigger.
- Seções presas (dia, panorama, cardápio) usam `pin` no palco interno (`.dia__palco`, `.panorama__palco`, `.cardapio__palco`) e `scrub` curto (0,4–0,6). As distâncias do panorama e do cardápio saem da largura real da foto e da fila (`invalidateOnRefresh`): nunca escreva distância fixa.
- O dia é uma linha do tempo só: o fundo é a variável `--bg` da seção, interpolada entre as cores das horas. A rolagem anda uma hora por gesto só descendo (`virtualScroll` do Lenis); subindo é livre, porque travar a volta deixa a página presa e lenta para voltar ao topo. Devolver `false` ali só tira o evento do Lenis: é preciso chamar `event.preventDefault()` junto. A trava entre uma hora e outra é por tempo, não pelo `onComplete` do `scrollTo`, que nem sempre dispara com o pin.
- As pétalas são três `<canvas class="petalas">` em camadas de `z-index` (0 atrás do nome, 1 entre o nome e a barca, 3 na frente dos recortes); o nome tem `z-index: 1`, o texto e os botões `4`.
- O arrastar dos recortes usa a propriedade CSS `translate`, que o arraste reescreve a cada movimento; o GSAP move pelo `transform` dele (entrada e parallax). Ao animar um elemento, o GSAP guarda no `transform` o espelho e a escala que o CSS deu (`scale`, `rotate`) e zera essas propriedades: escala ou giro novo de um recorte animado vai pelo GSAP (o crescer do hover e do segurar é `cresce()` no `hero.js`), nunca por `scale` ou `rotate` no CSS. Um recorte com `data-arrasta` não pode usar `translate` para se posicionar (a barca, que se centra com `translate: -50% -50%`, não é arrastável).
- Entradas com mola (`back.out`) nos objetos; textos entram subindo, sem efeito de digitação nem brilho. Peça nova entra com as curvas que já existem.
- Nada de vídeo: o panorama é uma foto. Se a pessoa pedir vídeo, é outra peça (e tem custo de geração).
- `prefers-reduced-motion`: sem abertura animada, sem entrada do hero, sem pétalas, sem parallax, sem comanda imprimindo; faixas paradas. As seções presas continuam.

## Celular: regras que não se quebram
- **Nunca rolar para o lado.** Se algo vazar, conserte a origem; o `overflow-x: clip` do `html` e do `body` é só a rede de segurança (`clip`, não `hidden`, que quebra o pin).
- O hero tem composição própria abaixo de 760 px (o bloco `@media (max-width: 760px)` no fim de `hero.css`): o nome no alto, a barca larga, os recortes menores e reposicionados, a moldura some. Recorte novo precisa de posição nos dois blocos.
- Hover só com mouse: todo `:hover` fica dentro de `@media (hover: hover)`. Arrastar (hashis, polaroids) só com ponteiro fino; no toque, o mural vira duas colunas.
- Alvos de toque de 44 px (as pílulas das horas, os links da comanda). Texto de leitura de no mínimo 12 px (as legendas verticais da moldura, decorativas, são a exceção, e somem no celular).
- No celular, com a rolagem, o pratinho e o selo passam por cima da frase do hero por um instante (parallax): é de propósito; parado, nada cobre a frase.
- No toque, a rolagem é a do aparelho; o dia encaixa nas horas pelo `snap` do ScrollTrigger.

## Como checar
1. `npm run build` sem erro e sem aviso de arquivo faltando; `npx vite preview` (porta 5193).
2. Recarregar: o primeiro quadro já é a tela da abertura, nunca a página crua; o desenho se monta com as legendas; a tela sobe com a onda; as letras sobem, a barca cai girando, os recortes entram pelas bordas, as pétalas caem.
3. Hero em 1456 × 840 e 390 × 844: o nome legível (o prato cobre só a metade de baixo das letras); nada cobre a frase nem o botão; no celular os recortes não cobrem o nome.
4. Faixas: correm em sentidos contrários, com as miniaturas carregadas.
5. Dia: cada hora com a sua cor; as fotos giram e desfocam na troca; a pílula ativa acompanha; clicar numa pílula leva à hora; subindo, nada prende.
6. Panorama: a foto corre até o fim sem sobrar faixa escura à direita; as etiquetas estalam.
7. Cardápio: a borda em arco sobe por cima do panorama; os cards atravessam na frente da palavra e o último termina visível.
8. Mural: as polaroids caem com a foto já carregada; com mouse, arrastar e soltar; no celular, duas colunas.
9. Fecho: a comanda imprime de cima para baixo; o nome gigante sobe pelo pé.
10. `?tema=matcha`: a paleta troca em toda a página (fundos, horas, cards, pétalas, sombras). `?pronto`: abre sem abertura.
11. No celular, `document.documentElement.scrollWidth` igual à largura da tela. Console sem erros.
12. O `dist/` numa subpasta, com um servidor estático de verdade (o `vite preview` esconde arquivo faltando): `cp -R dist _teste/site`, `python3 -m http.server 8765 --directory _teste`, abrir `http://localhost:8765/site/` e ver o console sem 404 (sem navegador: `curl -I` em cada arquivo que o `index.html` e o CSS do `dist/` citam). Depois derrubar o servidor e apagar `_teste/`.

## Personalizar

Vale sempre que a pessoa pedir uma mudança, hoje ou daqui a meses: trocar a marca, um texto, uma foto, um prato, a cozinha inteira, ou levar uma peça para outro site.

### As três perguntas
Se ainda não sabe, pergunte (uma por vez, em linguagem simples):
1. É **a demo**, **o restaurante da pessoa** (japonês ou de outra cozinha) ou **peças soltas** num site que já existe?
2. Que material ela já tem (fotos dos pratos, do salão, da equipe, logo, cores) e o que falta? Nome, pratos com preço, horários, endereço, telefone, links (delivery, reserva, Instagram, WhatsApp): pergunte o que não sabe, sem pedir tudo de uma vez.
3. O que ela quer manter da demo (a abertura desenhada, as pétalas, o arrastar dos hashis, o dia em horários, o panorama, o mural, a comanda)?

Diga com clareza o que muda só com texto e o que depende de foto nova (tabela abaixo). As fotos mostram os pratos, a equipe e o salão da demo: nenhuma IA de código troca o prato dentro de uma foto.

Para peças soltas: leia o código do site de destino antes. Se for React, Next ou outro framework, leve o HTML da seção, a folha dela (com os tokens que ela usa) e o módulo de `src/motion/`, adaptados ao framework (o módulo vira um efeito que roda depois de o componente montar e se desfaz ao desmontar), em vez de colar esta página inteira.

### O que muda e onde
| o quê | onde | precisa de material novo? |
|---|---|---|
| Nome, textos, horários, endereço, telefone, links | o HTML da seção (tabela da Arquitetura); o `<title>` e a `description` no `index.html` | não |
| Palavra gigante (o nome no hero, no logo, na comanda e no rodapé; "SUSHI"; "Itadakimasu!") | `hero.html` (`.hero__palavra`: uma letra por `<span>`, o espaço também é um `<span> </span>`, e o `aria-label`), `nav.html` (`.nav__logo`), `fecho.html` (`.comanda__marca`, `.fecho__palavra`), `cardapio.html`, `panorama.html`. O tamanho se ajusta sozinho (`data-fit`) e a etiqueta acompanha o pé do nome. 4 a 7 letras ficam melhor no hero: com um nome mais comprido as letras ficam mais baixas e o prato deixa de cobrir a metade de baixo delas. Saídas: a palavra mais forte do nome no hero ("BRASA") e o nome inteiro no logo, na comanda e no rodapé; ou subir o prato (`top` de `.hero__barca` em `hero.css`) e conferir que a frase de baixo continua livre | não |
| Cores | `tokens.css`: troque os valores dos papéis (ou escolha `matcha`/`rosa` e passe os valores dela para o `:root`); no `index.html`, o par de cores do tema padrão (`shari`) no script do `<head>` (a `--cor-fria`, fundo da abertura, e a `--cor-hero`, cor do navegador no celular) e o `theme-color`. Os temas de exemplo podem sair (o bloco em `tokens.css` e a linha no script). Confira o contraste da seção "Design system" | não |
| Fontes | `fonts.css` (todos os `@import` antes de qualquer `@font-face`, senão o navegador ignora os imports) e `--ff-display`/`--ff-texto` em `tokens.css`. A palavra gigante pede uma fonte bem pesada; o `main.js` espera a fonte que o CSS usa, sozinho. Sem japonês no site, o `@font-face` do recorte `dela-gothic-jp.woff2` pode sair (ele só baixa se houver caractere japonês) | não |
| Katakana decorativo (logo, selo, moldura, panorama) | os trechos com `lang="ja"` nos HTML. Outra cozinha: troque por um detalhe dela (italiano no "Buon appetito!", o nome do bairro, um número de fundação) ou tire | não |
| Desenho da abertura e legendas | `loader.html`: o SVG (cada parte com `data-passo` e `data-jeito`) e os `<span>` da legenda; cores do desenho no topo de `loader.css` | não para trocar as legendas; um SVG novo (desenhado por você em formas simples, como o nigiri) ou o logo da pessoa |
| Pratos das faixas | `faixas.html` (`.faixa__item`: nome + miniatura); `avisos.html` (os avisos) | miniatura nova para prato que não é da demo |
| Horas do dia | `dia.html`: uma `<article class="hora">` por horário (hora com minutos: `23h<small>30</small>`, os minutos saem na metade do tamanho; na pílula, `data-rotulo="23h30"`), com `data-cor` (fundo), `data-texto` (texto), `data-num` e `data-num-sombra` (o número gigante e a sombra dele), pelo nome do papel (`fria`, `papel`, `acento`, `tinta`, `hero`, `quente`) ou uma cor; as pílulas saem sozinhas (o texto de `.hora__num`, ou `data-rotulo`) | duas fotos verticais por hora que não é da demo |
| Pratos do cardápio | `cardapio.html` (`.prato`: foto, nome e preço; a quantidade `.prato__info`, a descrição `.prato__desc` e o selo `.prato__selo` são opcionais e podem sair; a cor `prato--papel/quente/acento/hero`, alternando) | foto quadrada por prato que não é da demo |
| Depoimentos do mural | `mural.html` (`.polaroid`: posição em `--x`, `--y` e giro em `--r`) | foto do cliente, com autorização |
| Barca e recortes do hero | `hero.html` (os `<img>`), as posições em `hero.css` (computador e celular), a entrada e o parallax nas tabelas do `hero.js` | sim |
| Pétalas | `data-forma` no `<section class="hero">` (`petala`, `folha`, `confete`); as cores seguem a paleta; sem pétalas, apague os três `<canvas class="petalas">` | não |
| Panorama do salão | `public/img/panorama.webp` (3:1, pelo menos 2172 × 724; quanto mais larga, mais longa a rolagem), o `aspect-ratio` de `.panorama__trilho` e a posição das etiquetas (`--x`, `--y`) | sim |
| Combinado do fecho | `public/img/combinado.webp` (fundo transparente) | sim |
| Detalhes de cartaz | a moldura do hero ("01 — 06" no alto, à esquerda, é um número de edição decorativo; as legendas verticais dizem o que a casa é e onde fica), o "MESA 07" da comanda (decorativo), o ponto pulsando ao lado de "Hoje, das..." (é texto fixo, não sabe se a casa está aberta: para uma casa que fecha algum dia, escreva os dias, "Ter a dom, das 18h às 23h30") | não |

### Outra cozinha
A estrutura é de restaurante; o que é japonês está em pontos marcados. Para uma pizzaria, uma hamburgueria, uma padaria, um café, um bar:
- **Textos e nomes**: o nome gigante, "SUSHI" no cardápio (vira "PIZZA", "BURGER", "PÃES"...), "Itadakimasu!" no panorama (vira a frase da casa: "Buon appetito!", "Bom apetite!", "Saúde!") com a legenda, o selo girando, a etiqueta do hero, a comanda ("MESA 07", "Arigatô! Volte com fome.").
- **Katakana**: troque ou tire (tabela acima). A Dela Gothic One continua servindo para títulos em português; se trocar de fonte, escolha outra bem pesada.
- **Abertura**: um desenho da cozinha em 3 a 5 partes, no mesmo traço grosso (pizza: massa `sobe`, molho `estala`, queijo `cai`, manjericão `estala`; hambúrguer: pão de baixo `sobe`, carne `cai`, queijo `desce`, pão de cima `cai`), com as legendas do preparo; ou o logo da pessoa com um passo só.
- **Pétalas**: `data-forma="folha"` (manjericão, chá, café) ou `confete` (bar, festa), ou nenhuma.
- **Paleta**: a da marca dela, nos papéis.
- **O dia**: os horários da rotina dela (a massa que fermenta às 8h, o forno que acende às 18h).
- **Fotos**: todas novas, pelas receitas (`arquivos/receitas/LEIA.md` diz o que trocar na frase de estilo). Enquanto não chegam, o site continua mostrando sushi, e isso contradiz um pedido de "nada de japonês": diga à pessoa sem rodeio. O que dá para fazer sem foto nova: tirar os recortes que mais denunciam (hashis, shoyu, pratinho: apague os `<img>`), trocar as miniaturas das faixas pela bolinha (`<span class="faixa__bola"></span>` no lugar da `<img>`), tirar o panorama, e oferecer gerar as fotos pelas receitas, que é o caminho que resolve.

### Tirar, repetir ou trocar seções
- **Tirar uma seção**: apague a linha `<!-- @secao nome -->` do `index.html`. Cada módulo confere se a seção dele existe e, sem ela, não faz nada: não é preciso mexer no JS. Confira se algum link `href="#..."` apontava para ela (a nav e a comanda usam `#cardapio`, `#dia`, `#visitar`, `#topo`), se a folha dela não for mais usada tire o `@import` do `site.css`, e veja as passagens: as faixas pintam a metade de cima com a cor da seção de antes (`--antes` no HTML da faixa: `faixas.html` usa o hero, `avisos.html` usa o mural). Tirou o mural? Em `avisos.html`, `--antes` vira a cor da seção que ficou antes (o cardápio: `var(--cor-fria)`).
- **Mudar a ordem**: mova as linhas `<!-- @secao -->` no `index.html`. As faixas cruzadas foram feitas para a passagem do hero (fundo do hero em cima, cor da primeira hora embaixo) e a borda em arco do cardápio sobe por cima do panorama: ao mudar a ordem perto delas, confira essas passagens.
- **Mais ou menos itens**: horas, cards, polaroids, itens das faixas e etiquetas do panorama aceitam qualquer quantidade. Horas: 3 a 6 ficam bem (cada uma é uma tela de rolagem). Cards: 4 a 10. Polaroids: 4 a 8 no computador, cada uma com `--x`, `--y` e `--r` sem cobrir a outra inteira.
- **Seção nova no mesmo estilo** (preços do rodízio, perguntas, reservas): um arquivo `src/sections/<nome>.html`, uma folha `<nome>.css` importada no `site.css`, fundo de um dos papéis, título em `--ff-display` com `var(--sombra)`, botões `.botao`, e, se tiver movimento, as curvas que já existem (objetos com `back.out`, textos subindo). Nada de componente de outra linguagem visual.

### Material da pessoa
Para cada peça visual, ofereça estes caminhos, do mais simples para o mais trabalhoso, e deixe a pessoa escolher:
1. **Manter as fotos da demo por enquanto** e trocar o resto. O site fica pronto hoje.
2. **Usar fotos que ela já tem.** Pratos do cardápio: quadradas, o prato centralizado, de cima em ângulo, na mesma luz. Prato do hero e recortes: de cima, sobre fundo liso claro, o objeto inteiro no quadro. Horas: verticais. Panorama: uma foto bem larga do salão (o modo panorama do celular serve, na horizontal e sem pessoas borradas no meio).
3. **Gerar com IA** seguindo `arquivos/receitas/LEIA.md`: os prompts que fizeram cada imagem da demo e o que trocar para a cozinha dela.
4. **Sem foto nova de um prato**: tire o card dele ou repita uma foto parecida, avisando que é ilustrativa.

**Toda imagem nova passa pelo `arquivos/fonte/assets.mjs`** (rode uma vez `npm install -D -E sharp@0.35.5`): salve em `fonte/<nome>.png` na raiz do projeto e rode `node arquivos/fonte/assets.mjs`. O destino sai do nome: `prato-<nome>` vira o card e a miniatura das faixas, `<hh>h-<nome>` vira foto do dia, `mural-<nome>` vira polaroid, `recorte-<nome>` vira recorte do hero, e `barca`, `hashi`, `pratinho`, `shoyu`, `combinado` e `panorama` substituem os da demo. Os recortes perdem o fundo pelo `recorte.swift` (macOS 14+, Vision); em outro sistema, use um removedor de fundo (remove.bg, Photoroom, `rembg`) e rode com `--sem-recorte`. Depois, aponte o HTML para o arquivo novo. Nunca solte um JPG ou PNG grande direto em `public/img/`.

### Regras ao trocar
- A sombra dura nos títulos e o contraste das cores ficam (seção "Design system").
- Fato nunca se inventa: preço, número, horário, endereço, telefone, tamanho de porção, área de entrega e depoimento que a pessoa não deu ficam `[preencher]` (nunca na palavra gigante nem no nome) e entram na lista do fim. Depoimento só com nome real e autorização. Texto que não é fato (a descrição de uma Margherita, a frase de uma hora do dia, a legenda do panorama) pode ser escrito no tom da casa a partir do que ela contou, avisado como provisório na lista do fim.
- O mural sem depoimento real: deixe as polaroids da demo avisando que são de exemplo, ou tire a seção até chegarem fotos e frases de clientes.
- Os botões da demo levam a âncoras da página e ao telefone fictício: troque pelo link de delivery, pela reserva, pelo WhatsApp (`https://wa.me/55...`) da pessoa, e diga isso a ela.
- Todo botão novo usa `.botao` (hover, clique e foco já vêm prontos).
- Depois de cada troca, rode o "Como checar" nos trechos que mudaram e, no fim, liste para a pessoa o que ainda é da demo (fotos, textos, telefone, endereço, links) e o que falta ela mandar.
