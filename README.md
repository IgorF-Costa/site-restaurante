# Shari — site de restaurante

Página de um restaurante japonês de bairro, feita para rolar de cima a baixo. A abertura monta um nigiri peça por peça, o nome gigante aparece com uma barca de sushi caindo em cima, o dia da casa passa em quatro horários trocando a cor da tela, a foto do salão corre de lado, os pratos atravessam a palavra "SUSHI", as polaroids do mural caem e a comanda do rodapé imprime.

**O restaurante "Shari" é inventado.** O site é a demonstração, e serve de base para qualquer cozinha: pizzaria, hamburgueria, padaria, café ou bar.

No ar em **https://igorf-costa.github.io/site-restaurante/**

## Como rodar na sua máquina

```
npm install
npm run dev
```

O endereço é `http://localhost:5193`.

Dois atalhos no endereço: `?pronto` abre sem a animação de abertura, e `?tema=matcha` ou `?tema=rosa` trocam a paleta inteira.

## Como publicar

```
npm run build
```

A pasta `dist/` é o site pronto, e sobe em qualquer hospedagem. Aqui ela vai para o galho `gh-pages`, que é o que o GitHub Pages serve.

## Como é feito por dentro

Vite sem framework: HTML, CSS e JavaScript puros, com GSAP para o movimento e Lenis para a rolagem suave. Cada seção é um arquivo em `src/sections/`, cada movimento é um módulo em `src/motion/`, e as cores ficam todas em `src/styles/tokens.css`.

O guia completo, com o que trocar para virar o site de outro restaurante, está em `CLAUDE.md` (o `AGENTS.md` é o mesmo arquivo com outro nome).

As fontes são Dela Gothic One e Zen Kaku Gothic New, as duas do Google Fonts sob licença OFL, que libera uso comercial.
