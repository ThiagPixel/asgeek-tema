# ASGeek: tema pixel/neon para a Montink

Tudo aqui entra pelo **Editor de Temas** (admin.montink.com/editor). Nada depende de mexer no HTML gerado.

| Arquivo | Onde vai |
|---|---|
| `asgeek-tema.css` | Configs → Scripts & CSS Personalizados → **CSS Personalizado** |
| `asgeek-tema.js` | Configs → Scripts & CSS Personalizados → **Script Head** |
| `assets/*.webp` | Hospedar num endereço público (veja o passo 3) |

O CSS usa as classes do tema3 (`.cabecalho`, `.anuncio`, `.nome`, `.titulo`, `.botao`, `.produto`, `.valor`, `.desconto`, `.parcela-badge`, `.favoritar`, `.servico`, `.rodape`). As regras são escopadas em `:is(#render-mode, #display-mode)`, que são o container do site gerado e o do preview do editor, então não vazam para o painel.

> O campo de CSS não roda no preview do editor, só no site publicado. Para conferir o resultado, publique o tema ou cole o CSS no DevTools do preview.

---

## 1. Aparência (paleta do tema "Teste/Janeiro")

| Grupo | Campo | Cor |
|---|---|---|
| Interface | Botões | `#1F8BFF` |
| | Conteúdo de Botões | `#FFFFFF` |
| | Ícones | `#29C4FF` |
| | Bordas | `#1E2A52` |
| Fundo | Cor de fundo | `#070B16` |
| | Cor de fundo secundária | `#0D1124` |
| Texto | Título do Elemento | `#E8EEFF` |
| | Subtítulos | `#29C4FF` |
| | Descrições | `#9AA6C8` |
| Rodapé | Cor de fundo do rodapé | `#05070F` |
| | Textos do Rodapé | `#9AA6C8` |
| | Fundo da faixa inferior | `#070B16` |
| | Texto do copyright | `#6B7698` |
| Carrinho | Fundo do Carrinho | `#0D1124` |
| | Texto do Carrinho | `#E8EEFF` |

Com a paleta no editor, o carrinho, os modais e as páginas que o CSS não alcança já ficam escuros. O CSS fica só com os efeitos: fundo estrelado, fonte pixel, brilho neon e cards.

Acentos de destaque: roxo `#7B61FF` e rosa `#FF4FD8`.

**Fontes:** Silkscreen nos títulos, no menu e nos botões, e Chakra Petch no texto corrido. Evitei a Press Start 2P porque ela não tem as maiúsculas acentuadas: "ANÚNCIO" quebra.

## 2. Página inicial: ordem das seções (todas nativas)

1. **Carrossel**: 3 banners, cada um com link (versões desktop e mobile)
   - Coleção dos mascotes → coleção "Personagens"
   - Frete grátis acima de R$ 199 → loja
   - Lançamento / nova coleção → coleção nova
2. **Escolha seu personagem**: o `asgeek-tema.js` cria esse bloco antes do 1º catálogo. Se o **Mosaico** nativo aceitar 5 imagens com link, prefira o Mosaico e mude `SO_NA_HOME`/`SQUAD` no JS (ou não cole o JS).
3. **Vitrine em destaque**: lançamentos
4. **Cards de Informação**: Entrega rápida · Compra segura · Parcele sem juros · Suporte
5. **Catálogo**: mais vendidos
6. **Slider infinito** ou **Faixa de Texto**: "MAGNI ★ RADAR ★ FOFOCA ★ SHARKO ★ COCO"
7. **Catálogo** por personagem (um por mascote, ou só os principais)

**Anúncio do cabeçalho:** o seu letreiro atual já combina. O CSS aplica o degradê azul → roxo → rosa.

## 3. Imagens dos mascotes

`assets/` tem os 5 mascotes em pixel (360×360, WebP ~12 KB e PNG), além do ícone "A" (512 e 180, para favicon/Apple touch) e o wordmark.

Duas formas de hospedar:
- **GitHub Pages** (recomendado): repositório `asgeek-tema` → `assets/` → ajuste `BASE_IMG` no JS.
- **Pela Montink**: suba as imagens numa seção "Imagem livre", copie o endereço e cole no `SQUAD`.

Crie as coleções `/magni`, `/radar`, `/fofoca`, `/sharko` e `/coco` (ou ajuste os `href` no JS).

## 4. Mockups dos produtos

Os mockups atuais têm fundo branco e destoam do tema escuro. Use **1080×1080, fundo escuro `#0B1120`, entre 120 e 250 KB**, como os do styleboard.
