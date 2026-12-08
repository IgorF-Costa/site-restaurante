# Receitas: como as imagens do Shari foram feitas

Todas as fotos do site (a barca, os recortes, as fotos das horas, o panorama do salão, os pratos do cardápio e as fotos do mural) foram geradas por IA a partir destes prompts. Aqui estão eles, na ordem em que foram feitos, para você refazer as imagens com os **seus** pratos e o **seu** salão. Os prompts estão em inglês porque os geradores entendem melhor; cada arquivo começa pelo parágrafo de estilo (`_estilo.txt`) e termina com o que muda de imagem para imagem.

Nenhuma IA de código troca o prato dentro de uma foto que já existe: para os seus pratos aparecerem, é preciso fotografar ou gerar fotos novas.

## Do que você precisa

- **Um gerador de imagem**: ChatGPT (imagens), Gemini, Midjourney ou outro. Cada imagem custa de nada (no plano de assinatura) a uns US$ 0,20, conforme a ferramenta; o conjunto todo são 26 imagens.
- Se quiser que os pratos se pareçam com os seus, anexe uma foto boa do prato como referência e diga "same dish as the attached photo".
- Para recortar a barca e os objetos do hero: `arquivos/fonte/recorte.swift` (macOS 14 ou mais novo) ou um removedor de fundo como remove.bg, Photoroom ou `rembg`.

## Passo a passo

1. **Estilo** (`_estilo.txt`): o jeito de fotografar que vale para tudo (câmera full-frame, cores reais, textura do arroz e do peixe, sem texto nem logo). Se o seu restaurante não é japonês de bairro em São Paulo, troque a primeira frase.
2. **Recortes do hero** (`barca`, `hashi`, `pratinho`, `shoyu`) e do fecho (`combinado`): sempre sobre fundo cinza-claro liso, o objeto inteiro no quadro, para o recorte sair limpo. A barca é a peça principal: descreva os seus itens no lugar dos da demo.
3. **O dia** (`06h-*`, `10h-*`, `12h-*`, `23h-*`): duas fotos verticais por hora. Se a rotina do seu restaurante é outra (abre só à noite, por exemplo), mude os horários no site e descreva as cenas da sua rotina.
4. **Panorama** (`panorama`): uma foto bem larga (3:1) do salão inteiro, lida da esquerda para a direita. Descreva o seu salão na mesma ordem em que a foto vai correr.
5. **Cardápio** (`prato-*`): quadradas, o prato no centro, em ângulo de cima, na mesma luz. As miniaturas das faixas saem destas mesmas fotos.
6. **Mural** (`mural-*`): fotos com cara de celular de cliente. No site de verdade, troque por fotos reais dos seus clientes (com autorização).

## Depois de gerar

Salve cada imagem como `fonte/<nome>.png` (o mesmo nome do prompt) e rode `node arquivos/fonte/assets.mjs` (precisa do `sharp`: `npm install -D -E sharp@0.35.5`). Ele recorta a barca, os hashis, o pratinho, o shoyu e o combinado (Vision, no macOS) e grava tudo em `public/img/` no tamanho certo, em WebP. O destino sai do nome do arquivo: `prato-<nome>` vira card do cardápio e miniatura das faixas, `<hh>h-<nome>` vira foto do dia, `mural-<nome>` vira polaroid e `recorte-<nome>` vira um recorte novo do hero; então um prato ou uma hora que a demo não tem entra só com o nome certo (depois, aponte o HTML para o arquivo novo). Em outro sistema, recorte antes com um removedor de fundo, salve o PNG transparente com o mesmo nome e rode o script com `--sem-recorte`.

## Sem fotos novas

O site funciona com as fotos da demo enquanto as suas não chegam. Com poucas fotos, dá para tirar uma hora do "dia", tirar cards do cardápio ou deixar o mural com menos polaroids.
