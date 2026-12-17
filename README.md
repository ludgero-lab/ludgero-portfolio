# LRA · Portfólio — Ludgero Ricardo Abilino

Portfólio de Product Design implementado a partir do arquivo Figma
**Portfolio_Ludgero026** (`a53P25kAwAGVJPiE0gDIl1`), com tema claro/escuro,
navegação entre home e cases e camada de interação própria.

## Como rodar

Não há build nem dependências. Basta abrir `index.html` no navegador.

Para servir por HTTP (recomendado — evita restrições de `file://`):

```bash
powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 5173
```

Depois acesse `http://localhost:5173`.

No macOS, sem PowerShell, o servidor do próprio Python faz o mesmo:

```bash
python3 -m http.server 5173 --bind 127.0.0.1
```

## Ao publicar: trocar o `?v=`

O `index.html` carrega o CSS e os quatro scripts com um parâmetro de versão:

```html
<link rel="stylesheet" href="assets/css/styles.css?v=20261006f">
<script src="assets/js/app.js?v=20261006f"></script>
```

**São cinco ocorrências, e todas precisam do mesmo valor.** Sempre que
`styles.css` ou qualquer `.js` mudar, o valor muda junto — data da publicação
mais uma letra, para o caso de duas no mesmo dia.

O motivo: o GitHub Pages serve tudo com `Cache-Control: max-age=600`. Sem a
versão, quem visitou o site nos últimos dez minutos recebia o HTML novo com o
CSS e o JS antigos, e a página quebrava sem avisar — a faixa de Tecnologia sem
as regras de flex, as capas dos cards ainda alinhadas ao topo. Aconteceu duas
vezes antes de o parâmetro existir.

O que a versão **não** faz é tornar a publicação instantânea: o próprio HTML
continua em cache por até dez minutos. O que ela garante é que HTML e assets
andem juntos — cada HTML só pede os arquivos da sua própria safra. Passados os
dez minutos, tudo chega novo de uma vez, em vez de misturado.

## Estrutura

```
index.html              Shell da aplicação + markup da home
serve.ps1               Servidor estático mínimo (PowerShell, sem dependências)
assets/
  css/styles.css        Design system: tokens, temas, componentes, responsivo
  js/cases.js           Conteúdo dos 3 cases, de Outros Projetos e do Percurso, descrito como dados
  js/app.js             Roteador, tema, scrollspy, reveal, lightbox, vídeo
  img/                  Imagens dos cases (JPEG otimizado; 1 PNG com recorte)
  logos/                Logotipos SVG, versões negativa e positiva
  cv/                   Currículo em PDF
```

## Logotipos e tema

Cada marca tem duas versões — `*-neg.svg` (arte branca) e `*-pos.svg` (cores
institucionais). O CSS mostra a que combina com o tema ativo, em vez de
inverter por filtro, o que distorceria as cores das marcas.

Os logotipos dos clientes do case Benkyou seguem o mesmo padrão — todas as
sete marcas do site têm o par `-neg` / `-pos`:

| Marca | Escuro (`-neg`) | Claro (`-pos`) |
|---|---|---|
| Grupo Boticário | cinza | cor da marca |
| Cielo | cinza | azul da marca |
| Ibema | cinza | preto |
| Norton | cinza | amarelo da marca |

O logo colorido do Grupo Boticário foi reconstruído a partir do *Brand Book
2022*: o nome já estava no cinza oficial (`#6E6E6E`); as seis faixas de cinza
do símbolo foram mapeadas para as cores da marca comparando o render do SVG
com o render da página 75 do PDF, pixel a pixel.

| cinza | cor |
|---|---|
| `#A5A7AA` | `#F5821F` |
| `#E5E6E7` | `#D6DF22` |
| `#BABCBE` | `#3B9CD6` |
| `#CFD1D2` | `#8DC53E` |
| `#919396` | `#F05A21` |
| `#808083` | `#1074AB` |

**Atenção ao limpar SVGs exportados**: retângulos dentro de `<defs>/<clipPath>`
são a máscara de recorte e não podem ser removidos — só os retângulos de fundo
no nível do documento (o Figma exporta o fundo da página junto).

### Telas de origem no Figma

| Rota | Nó no Figma | Tela |
|---|---|---|
| `#/` | `8:2` | Home Page Portfolio |
| `#/case/votorantim` | `19:4` | Case Votorantim — Desktop |
| `#/case/stefani` | `31:4` | Case Stefani — Desktop |
| `#/case/benkyou-game` | `44:4` | Case Benkyou Game — Desktop |

## Ícone de favoritos

`apple-touch-icon.png`, na raiz: 180 × 180px, o desenho do favicon (LRA em
Barlow 900, branco sobre preto), de ponta a ponta, porque o sistema arredonda
os cantos. É o que aparece nos Favoritos do Safari e na tela de início.

No `<head>`, o ícone de favoritos vem antes do favicon, com o endereço
completo, e o `manifest.webmanifest` (na raiz) aponta para o mesmo PNG: o
Safari do iPhone chegou a mostrar nos Favoritos uma foto da página no lugar
do ícone, e o quadrado preto era a página antes de o conteúdo aparecer.

O mesmo PNG de 180px também é declarado como favicon (`rel="icon"`): os
Favoritos do Safari usam o favicon quando ele é grande o bastante, e o de 32px
não era (um site de referência com favicon de 64px e sem apple-touch-icon
aparece com a imagem).

O favicon da aba também é PNG (`favicon-32.png`, com os cantos arredondados).
Ele era um SVG com o LRA em texto: num ícone a fonte da página não carrega, e
o Safari do iPhone, que preferia o SVG, mostrava só o quadrado preto. Os dois
PNG foram desenhados num canvas da própria página, com a Barlow carregada; se
o desenho mudar, os dois precisam ser refeitos.

## Sistema de temas

O tema é controlado por `data-theme` no `<html>` e todo o CSS consome tokens
semânticos (`--bg`, `--fg`, `--line`, `--accent`…), definidos em `:root` para o
escuro e sobrescritos em `[data-theme="light"]`.

**Sem preferência salva o site abre no escuro**, que é o tema em que ele foi
desenhado. O seletor no header tem **dois estados**, claro e escuro, e a escolha
de quem visita passa a valer nas visitas seguintes. A preferência fica em
`localStorage` (`lra-theme`).

Já houve um terceiro estado, *seguir o sistema*, retirado. Quem o tinha escolhido
ainda guarda `auto`: esse valor é convertido no tema que o sistema indica no
momento da visita e regravado como `light` ou `dark`, para a pessoa não ver o
site mudar de cara de repente. Um script inline no `<head>` aplica o tema
antes da primeira pintura, então não há flash ao carregar — o padrão
desse script e o do `app.js` precisam continuar iguais, senão o tema troca
depois da primeira pintura.

Decisão de design: os logotipos de marca são artes brancas, então no tema claro
eles recebem uma placa escura (`--logo-plate`) em vez de serem invertidos — o que
distorceria as cores das marcas.

Atalho: tecla **T** alterna claro/escuro.

## Interações

- Roteamento por hash com transição de view e restauração de scroll ao voltar
- Barra de progresso de leitura no topo
- Header que se recolhe ao descer e reaparece ao subir
- Hero preso à tela na home enquanto a composição encolhe e os números sobem
  (seção própria abaixo)
- Imagem do hero presa à tela, que permanece e apaga aos poucos conforme os
  blocos sobem — em qualquer largura (seção própria abaixo). Substituiu o
  parallax antigo: com a imagem parada o efeito de profundidade já está no
  limite, e o que sobrou de deslocamento é bem menor
- Contadores animados nos números da home
- *Reveal* progressivo por `IntersectionObserver`
- Scrollspy no menu do topo (home) e na sidebar (cases). Na home, "Projetos"
  fica aceso em qualquer uma das três seções do bloco (ver *Bloco de Projetos*)
- Lightbox nas imagens dos cases, com teclado (`←` `→` `Esc`) e foco preso no diálogo
- Paginador de duas direções ao final de cada case
- Copiar e-mail com feedback em toast
- Todo o movimento respeita `prefers-reduced-motion`


## Envolvimento por case

Todo case tem a seção **"Meu envolvimento"** em segundo lugar: sete frentes,
sempre as mesmas, agrupadas por nível. Os dados ficam em `involvement`, dentro
de cada case; as frentes e os níveis, em `ENVOLVIMENTO` (`cases.js`). A seção é
montada pelo `app.js` e inserida em `c.sections` logo depois da primeira seção,
para entrar junto na coluna de navegação, no contador do menu flutuante e no
scrollspy.

**Ordem narrativa dos cases:** problema → meu papel → solução → resultados, com
a ficha técnica sempre por último. Por isso a primeira seção de cada case no
`cases.js` tem de ser a que apresenta o problema ("O desafio" ou "O contexto"):
é depois dela que o envolvimento entra. Até setembro de 2026 o envolvimento
abria o case, e quem lia precisava entender a contribuição antes de saber do
que se tratava o projeto.

**Agrupado, e não listado com rótulo repetido.** A primeira versão era uma
tabela: uma linha por frente, o nível numa coluna com três traços e uma legenda
em cima explicando os traços. Funcionava, mas pedia decodificação e repetia o
mesmo rótulo sete vezes. Agora o nome do nível é o título do grupo e a
definição vem ao lado dele — a legenda deixou de ser necessária, e a hierarquia
da página faz o trabalho que os traços faziam: o que foi liderado é o bloco
maior e vem primeiro. Grupo vazio não aparece.

| Nível | Quer dizer |
|---|---|
| Liderei | decidi ou conduzi |
| Contribuí | participei ativamente, com decisão ou execução dividida |
| Acompanhei | outra pessoa conduziu |

**Nunca percentual**: nota que a pessoa dá a si mesma não convence quem avalia.
Cada frente vem com uma evidência, e é ela que sustenta o nível. O peso do tipo
acompanha o grupo, mas só reforça o que o título já diz — nada de significado
preso a cor ou a marca.

O id da seção é `meu-envolvimento`, e **não** `envolvimento`: as duas views
ficam no documento ao mesmo tempo, uma delas escondida, então id repetido faria
o menu do case pular para a seção errada.

Na home, cada card traz a versão curta: `Liderei` seguido das frentes em que o
nível é esse, escritas com o campo `curto` de cada frente. É uma linha, não um
quadro comparativo — fora do contexto do projeto, uma tabela de níveis lê como
autoavaliação; junto do case, cada nível vem colado à evidência.

## Hero preso à tela

Na home, em tela larga (≥861px) e alta (≥640px) e com movimento permitido, o
hero não sai de cena de imediato: ele fica preso no topo enquanto uma pista de
rolagem passa.

O que acontece nesse trecho é **um movimento só**: a faixa de números sobe do
rodapé e vai empurrando a composição do nome, que encolhe na mesma medida em
que é empurrada. Não são duas animações em sequência — o encolhimento não tem
tempo próprio, ele é função de quanto a faixa já subiu. Por isso não há vão
nenhum entre o hero e a faixa: qualquer distância ali viraria uma espera entre
as duas coisas, e o movimento deixaria de ler como um bloco contínuo.

Depois da pausa, o bloco inteiro sobe embora — mas a imagem fica.

| Trecho | O que acontece |
|---|---|
| 0 → altura da faixa | a faixa sobe e encaixa; a composição encolhe junto |
| + `--curso` (25svh) | tudo parado, a composição inteira à vista |
| + 70svh | texto e números sobem embora; a imagem fica e apaga |

Numa tela de 800px: 273px de subida, 200px de pausa, 560px de saída.

### O fundo que fica — a parte que vale em qualquer largura

As três camadas de fundo (imagem, véu e véu de base) vivem num invólucro que
passa a `fixed`. Conforme os blocos sobem, ele fica onde está e apaga aos
poucos, até sumir de vez. Isso **não** depende do tamanho da tela: no desktop
é a saída do hero preso, no mobile é o efeito inteiro — lá não há prisão nem
encolhimento, só a imagem que permanece enquanto o nome e os números passam
por cima dela.

O que muda entre os dois é onde o apagar começa e quanto dura:

| | Começa em | Dura |
|---|---|---|
| Desktop (hero preso) | quando a pista acaba | 70% de uma tela |
| Mobile | 60% da altura do hero | uma tela |

No mobile isso põe o fim do apagar quase exatamente onde a faixa de números
termina e os cases começam. A única condição é `prefers-reduced-motion`: com
movimento reduzido o invólucro volta a ser uma caixa colada no hero e nada
disso acontece.

Esse invólucro substituiu o parallax antigo (`y * 0.22`). Com a imagem presa à
tela ela já está no limite do efeito de profundidade — o deslocamento que
sobrou é só um resto de vida, e vai no máximo até os 8% de sobra que a imagem
tem em cima. Passar disso abriria uma fresta.

### A faixa dentro do hero

Ela mantém o respiro e o tamanho de número que tem no resto do site. Muda em
dois pontos, os dois pela mesma razão — sobre a foto não há nem antes nem
depois da faixa:

- **os filetes de fora saem.** Na página eles separam a faixa do que vem antes
  e depois; aqui só atravessariam a imagem.
- **os divisores entre as colunas encurtam.** Eles iam de filete a filete, e
  eram os filetes que os terminavam. Sem eles, uma linha de altura cheia sobe
  até a borda da faixa e invade o ar que separa a composição dos números.
  Recuados 32px em cima e embaixo, sobram 24px de avanço além do rótulo e da
  nota — o bastante para a linha ter começo e fim, e não para brigar com a
  composição.

A base da composição para 32px acima do topo da faixa. O padding de cima dela
já daria 56px de afastamento, mas ele é interno — o olho não lê como respiro
entre os dois blocos, e sem os 32px o texto auxiliar encosta na linha dos
números.

### As armadilhas

**O retângulo que prende um sticky é a caixa de *conteúdo* do pai.** Padding
no pai não entra na conta — a primeira versão usava `padding-bottom` na pista
para dar o tempo parado e a prisão acabava cedo demais. O vazio virou um
`::after` no fluxo, que é conteúdo de verdade.

**`bottom` não serve para uma faixa que deve chegar de baixo.** Com
`position: sticky; bottom: 0` o navegador puxa o elemento para dentro da tela
já na primeira pintura — a faixa apareceria pronta, sem subir. É `top`, com o
valor calculado para a base dela encostar no rodapé da tela.

**Um ancestral com `transform` quebra o sticky e o fixed de dentro dele.** Foi
a armadilha que mais custou, e apareceu duas vezes com sintomas diferentes.

A classe `view-enter` da transição de rota carrega um `translateY`. Enquanto
ela estava aplicada:

- o hero, que é `sticky`, prendia 14px abaixo do topo;
- o invólucro do fundo, que é `fixed`, deixava de medir uma tela e passava a
  medir a view inteira — quase 4700px de altura. Com `object-fit: cover` numa
  caixa desse tamanho, a imagem entrava com o enquadramento todo errado e só
  voltava ao lugar quando a classe saía, 460ms depois. Era um salto no meio
  da animação de entrada.

Duas correções, uma para cada ponta. A home passou a entrar **só com
opacidade** (`viewInSuave`) — sem transform não há bloco contendo os fixed de
dentro; a view do case mantém o deslocamento, porque lá não há nada fixed. E
`animarEntrada` ganhou tempo limite além do `animationend`, para a classe sair
mesmo se o evento não vier (aba em segundo plano, animação interrompida) e não
deixar o hero preso fora do lugar para sempre.

### Medidas

Só a escala da composição vem do JS, porque depende de quanto o texto de fato
ocupa: é a redução desejada (0.62), a menos que o texto encolhido ainda
esbarre no topo — aí ela cede o necessário, nunca abaixo de 0.45. O resto é
CSS, com `--curso` e a altura da faixa.

A composição **não** leva `will-change: transform`. Ele promoveria o bloco a
uma camada rasterizada uma vez e depois só escalada, e o nome — o maior tipo
da página — chegaria borrado justamente ao estado final, onde a pessoa fica
parada.

Um segundo véu (`.hero__lastro`) adensa a base conforme os números sobem,
senão eles cairiam sobre o miolo claro da foto. Ele é zero enquanto o hero
está parado, então nada muda na primeira tela.

Fora das condições do hero preso — telas estreitas ou baixas — a home volta a
ser o que sempre foi: hero de uma tela, faixa de números logo abaixo, com os
filetes dela. O fundo preso continua valendo; só o `prefers-reduced-motion`
desliga tudo.

## Bloco de Projetos

Entre a faixa de Tecnologia e o Sobre, três seções dentro de um invólucro
`#projetos`, da prova principal à mais leve:

| Seção | Âncora | O que é |
|---|---|---|
| Cases de Destaque | `#cases` | os três cases, em faixas de ponta a ponta |
| Projeto em Andamento | `#em-desenvolvimento` | o card do Projeto Percurso, com a linha de etapas em abas |
| Mais Projetos | `#outros-projetos` | trabalhos do Behance, em cards compactos |

"Projeto em Andamento" já se chamou **"Em Andamento"**, com a âncora
`#andamento`, e **"Em Desenvolvimento"**, que deu a âncora atual
(`#em-desenvolvimento`, mantida para não quebrar links). Links com a âncora
mais antiga continuam funcionando: o `app.js` a traduz para a nova
(`ANCORAS_ANTIGAS`), ao abrir a página e dentro dela.

**Cabeçalho das seções.** O título é o próprio eyebrow (`h2.eyebrow`, preso sob
o header), como em todo o site — não há um rótulo acima dele, nem
subtítulo. A seção Mais Projetos já se chamou **"Outros Projetos"**, com o
subtítulo "Trabalhos anteriores publicados no Behance.", e depois
**"Behance"**, quando a frase saiu por repetir o título. A âncora
`#outros-projetos` ficou, para não quebrar links.

**Menu.** No header, "Projetos" leva ao começo do bloco, sem dropdown. No menu
mobile as três seções aparecem como subitens, sempre visíveis, recuados sob
"Projetos" (listas aninhadas no mesmo `<nav>`; abaixo de 860px os subitens
aparecem, acima disso ficam ocultos). Os subitens usam as mesmas chaves de
tradução dos títulos das seções, para o menu e a página nunca dizerem nomes
diferentes. O scrollspy observa só as seções-folha e acende todo link cuja
seção contém a que está à frente: em Mais Projetos acendem "Projetos"
e "Mais Projetos".

**Rolagem até as seções.** `.projetos`, as três seções e `#sobre` têm
`scroll-margin-top: var(--header-h)`. Rolando para cima o header reaparece, e
sem essa margem cobria o subtítulo. O `irParaAncora` desconta a margem ao
conferir se chegou.

### Projeto em Andamento: o card do Percurso

O nome do projeto ("Projeto Percurso", `wip.nome`) usa a identidade do
próprio produto, e não a do portfólio: a serifa do nome no topo do protótipo
(`--percurso-serifa`), em `--fg` como os títulos de case. Ela é `ui-serif`,
que só o Safari reconhece (New York, no Mac, iPhone e iPad); nos outros
navegadores cai para Georgia. A New York não pode ser servida como webfont
(a licença da Apple restringe o uso aos aparelhos dela).

A linha do tempo e os painéis vêm de `PERCURSO`, no fim do `cases.js`. Lá cada
etapa tem `estado` (`feito`, `atual` ou `futuro`), nome, texto e destaque
(`null` quando não há), com `{ pt, en }`. O status do painel ("Concluída",
"Em andamento", "Próxima etapa") sai do `estado`, pelas chaves `wip.status.*`
do `i18n.js`; a data do "Atualizado em" é `wip.data`.

- **Mudar de etapa**: passar a `atual` para `feito` e a próxima para `atual`,
  revisar os textos e a data. O "Hoje", o ponto que pulsa e a etapa aberta
  por padrão acompanham sozinhos. O pulso é o do "Disponível para
  contratação", no acento (`pulseAcento`), e o ponto tem o tamanho dos
  outros.
- **Link do card**: `link: null` não mostra nada. Para voltar com um atalho:
  `link: { url: "https://…", rotulo: { pt: "…", en: "…" } }`.
- **Abas**: padrão de abas do ARIA nas duas montagens (`tablist` no `<ol>`,
  `<button role="tab">`, um `tabpanel` por etapa). Setas nas quatro direções,
  Home e End; a seleção segue o foco. Tab entra na etapa aberta e o próximo
  Tab vai para o painel. O "Hoje" é só visual; a aba anuncia "Validação,
  etapa atual".
- **Atual × selecionada**: o andamento é o ponto e o trilho, que nunca mudam
  com a seleção. A selecionada é a única com rótulo em `--fg` e sublinhado de
  1px no acento — a atual, quando não está aberta, fica no tom das
  concluídas.
- **Micro interação**: a do menu do header. No hover (só com ponteiro de
  verdade) e na selecionada, o rótulo acende para `--fg` e o sublinhado cresce
  da esquerda para a direita, em 280ms. O peso não muda.
- **Painel**: abre com o status ("Em andamento", "Concluída", "Próxima
  etapa") no estilo de título dos cards compactos; depois o texto e, se
  houver, o destaque "● …". O nome da etapa não se repete: ele já está aceso
  na linha, logo acima, e o leitor de tela recebe o nome pela aba
  (`aria-labelledby`).
- **Altura que acompanha (desde dez/2026)**: a caixa tem a altura do painel
  aberto, para o fim da seção ficar no respiro das outras (86px até Mais
  Projetos). Na troca a altura anda em 280ms; a linha e o painel não se
  mexem, só o que vem abaixo. O item a seguir descreve a versão anterior.
- **Altura estável, sem rolagem (até dez/2026)**: em qualquer largura o painel fica embaixo da
  linha inteira, e os cinco painéis dividem a mesma célula de grade — a caixa
  tem sempre a altura do maior, com o conteúdo no topo. Trocar de etapa não
  mexe na página. A seleção não muda o peso do rótulo, então não quebra uma
  linha a mais.
- **Mobile (até 860px)**: a linha fica de pé e o painel vem logo depois dela,
  em coluna única. Até dez/2026 o painel abria sob a etapa tocada; trocar de
  etapa fechava o de cima e obrigava a página a rolar para compensar, e essa
  rolagem atrapalhava a leitura.
- **Movimento**: fade de 180ms com `--ease` só no painel que entra; com
  movimento reduzido, troca seca.

### Mais Projetos

Os cards vêm de `OUTROS_PROJETOS`, no fim do `cases.js`: título, linha de
metadados, descrição, URL do Behance, capa e `alt`, com `{ pt, en }` onde o
texto muda de idioma. A ordem é a cronológica, do mais antigo para o mais
novo (na grade, da esquerda para a direita): um projeto novo entra no fim do
array.

- **Por ora sem capa**: os cards são só texto, e o `app.js` não monta a capa.
  Os dados (`thumb`, `thumbAlt`, `thumbFoco`), as imagens e as regras de CSS
  continuam, para a capa voltar repondo só o `<span class="outro-card__thumb">`
  no `renderOutrosProjetos`. O que vem abaixo sobre capa vale quando ela
  voltar.
- **Chamada para o perfil** (`.behance-cta`, no `index.html`): uma faixa
  embaixo dos cards, com a marca do Behance, "Perfil completo no Behance",
  `behance.net/ludgero` e "[ Ver perfil ↗ ]". Usa a moldura das mídias
  (`--media-frame`, `--radius`, `--bg-elev`) e a tipografia dos cards. A única
  cor nova é a da marca, `#1769ff` (o azul do Behance), num quadrado de 48px
  com o Bē em branco. No celular o link desce para baixo do texto.
- **Capa**: em `assets/img/outros-projetos/`, sempre **808 × 632** (a proporção
  das capas do Behance), em `.webp` com o `.jpg` de reserva, mesmo nome. Em
  `thumb` vai o caminho sem a extensão. No card a capa aparece numa faixa
  baixa, de 5:1, recortada (`object-fit: cover`): mostra um trecho da capa, e
  o assunto do card é o texto. `thumbFoco` escolhe a altura do trecho, de
  `"0%"` (topo) a `"100%"` (base); sem ele, o meio. Em 1440px a faixa tem
  422 × 84px; no celular, 350 × 70px.
- **Card**: um único link para o Behance, com `target="_blank"`,
  `rel="noopener noreferrer"` e `aria-label` "Abrir … no Behance (abre em nova
  aba)". Título em `<h3>`, como nos cards de case.
- **Hover**: o do card de case em versão compacta — a capa aproxima e acende,
  o título ganha o acento, o link acende. Só com ponteiro de verdade
  (`hover: hover`): no toque o `:hover` grudaria depois do toque. O foco por
  teclado repete o hover. Com movimento reduzido não há zoom.
- **Capas no tema escuro**: as do Behance têm fundo branco, que sobre o preto
  ficava a 21:1 — mais forte que qualquer texto. O token `--capa-brilho` (0.88
  no escuro, 1 no claro) baixa o brilho sem tocar no matiz, e o hover devolve
  o brilho cheio.
- **Grade**: 3 colunas a partir de 1024px, 2 a partir de 640px (o terceiro
  card fica sozinho, à esquerda, com a mesma largura), 1 abaixo disso.

## Contato

Seção no fim da home, entre as experiências do Sobre e o rodapé. A âncora
`#contato` (o item "Contato" do menu) passou do rodapé para ela.

- Seção principal (está no menu), como o Sobre: o título da seção no
  cabeçalho preso e a mesma grade. A chamada "Vamos conversar?", grande
  (estilo do título dos cases), ocupa a coluna da foto; o corpo é um bloco do
  Sobre, na coluna do texto.
- Altura mínima da tela menos o rodapé (`--rodape-h`, medido no app.js), para
  o título encostar no topo como o das outras seções. Sem ela a página
  acabava antes, o título parava no meio da tela e o "SOBRE" ficava preso. O
  espaço abaixo dos botões é o preço disso.
- O e-mail é o ponto mais forte, com o botão de copiar ao lado. Os botões de
  copiar (aqui e no rodapé) usam o mesmo código, pelo `data-email`.
- WhatsApp e LinkedIn em `btn-ghost`, com a seta diagonal de link externo. No
  celular os dois dividem a largura, ao alcance do polegar de qualquer mão.
- Eventos do Umami com os mesmos nomes (`email`, `whatsapp`, `linkedin`) e a
  propriedade `local=contato`, que separa no painel os cliques desta seção.
- O texto abre com a frase que fechava o "O que busco" ("Se essa forma de
  pensar design e produto combina com os desafios da sua equipe…"). Ela saiu
  do Sobre junto com o link "Fale comigo no WhatsApp", que repetiam esta
  seção logo abaixo.
- Sem formulário: num site estático ele dependeria de um serviço de terceiros
  para entregar a mensagem.
- Ritmo: o Sobre termina a 84px do título de Contato; os 96px antes do rodapé
  ficam no fim da seção de Contato.

## Menu mobile

Abaixo de 860px o topo fica só com a marca e o botão do menu: três filetes
de 2px — a mesma espessura dos marcadores de acento do site — que giram e
viram um X ao abrir, com o glifo passando para a cor de acento. O painel
abre sob o header e reúne navegação, tema, idioma, contato e social, cada
bloco numa faixa entre filetes com microrrótulo, a mesma gramática das
faixas do corpo dos cases. O rodapé, no mobile, fica só com a assinatura e o
copyright.

Os controles **não são duplicados**: o `app.js` move os elementos reais do
header e do rodapé para dentro do painel e os devolve acima de 860px. Existe
um único seletor de tema, um único botão de idioma e um único botão de
copiar e-mail — mesmos handlers, sem IDs repetidos e sem estado para
sincronizar. Nas páginas de case a navegação da home **continua no painel**: é
o caminho de volta para Projetos e Sobre. Os links resolvem isso sozinhos, porque
o roteador lê `#projetos` como home + âncora — e uma âncora explícita tem
precedência sobre a posição lembrada da home. No header, onde quem orienta é a
navegação de seções do case, ela continua sumindo.

### Navegação do case no mobile

No desktop as seções do case ficam na coluna fixa à esquerda. Abaixo de
860px essa mesma navegação sai do fluxo e vira um **menu flutuante**: um
botão no rodapé da tela, ao lado do "voltar ao topo", que mostra em que
seção a leitura está (`02/06`) e abre a lista por cima do conteúdo. Assim as
seções ficam ao alcance em qualquer ponto da rolagem sem ocupar altura
permanente — antes era uma régua horizontal rolável que sumia ao rolar.

O rótulo do botão é alimentado pelo mesmo scrollspy que marca a coluna do
desktop; não há segundo estado para manter em sincronia.

**Cuidado**: a classe `.view-enter` é removida no `animationend`. Com
`fill-mode: both` ela deixava um transform identidade aplicado para sempre, e
um elemento com transform vira bloco de contenção — o menu flutuante, que é
`position: fixed`, passava a se posicionar dentro da view em vez da
viewport, indo parar a 14.000px do topo.

## Acessibilidade

Landmarks semânticos, *skip link*, `aria-current` na navegação ativa, grupo de
rádio ARIA no seletor de tema (navegável por setas), `alt` descritivo em todas as
imagens, foco visível e ordem de tabulação preservada.

## Imagens

### WebP nas miniaturas da home e no retrato

As miniaturas dos cards (`thumb` em `cases.js`) e o retrato do Sobre vêm em
WebP, com `srcset`: 360px e 720px nos cards, mais uma versão larga para o
tablet em alta densidade; 192px e 384px no retrato. O original (PNG ou JPG)
fica como reserva para navegador sem WebP e continua sendo o usado nas
páginas de case. Os arquivos seguem `<base>-<largura>.webp`, declarados em
`thumbWebp: { base, larguras }`. O totem é WebP com transparência.

Para gerar de novo (precisa do `cwebp`):

```
cwebp -q 82 -m 6 -resize 360 0 original.png -o original-360.webp
```

Trocou a imagem, refaz os WebP.

Os PNGs exportados do Figma somavam **29,6 MB**. Foram reprocessados para
**4,55 MB** (−85%): redimensionados para no máximo 1600 px de largura e
recodificados em JPEG q85.

Uma única imagem continua PNG: `votorantim/totem.png`, o recorte do totem (75%
de pixels transparentes, exibido com `object-fit: contain` sobre o fundo do
tema). As demais tinham só de 0,1% a 3% de pixels semitransparentes — o
antialiasing das bordas arredondadas do Figma, descartado pelo enquadramento
`cover`.

WebP/AVIF renderia mais ainda, mas esta máquina não tem codificador disponível
(sem Node, Python, ImageMagick ou ffmpeg). Se for publicar em um serviço com
otimização automática de imagem, ele cobre esse último passo.

As capas de Outros Projetos (dez/2026) já saíram em WebP, gerado com `cwebp
-q 82`, com o JPEG ao lado como reserva no `<picture>`: 17–28 KB cada, contra
73–180 KB do JPEG.

## Vídeos

Os dois vídeos são hospedados no Vimeo. A moldura (`.video-frame`) continua
aceitando as duas origens, e a escolha se faz nos dados do case:

| Campo | Origem | Miniatura |
|---|---|---|
| `vimeo: "<id>"` | player do Vimeo | do próprio Vimeo, ou `poster` se houver |
| `src: "assets/video/x.mp4"` | arquivo no repositório | `poster`, obrigatório |

A moldura do vídeo é a única mídia **sem o filete de 1px** que `.media` e
`.case-card__thumb` usam. Nesses dois o conteúdo pode não encher a caixa
(recorte com `contain` sobre o fundo elevado) e o filete é o que desenha o
limite; aqui o pôster sempre preenche, então ele não delimitava nada — só
aparecia como um contorno claro por cima da imagem no tema claro, onde
`--line` é `#dedcd5`. Sem a borda a caixa de conteúdo também fica exatamente
em 16/9, e o pôster entra sem corte nenhum.

| Vídeo | Onde | Id |
|---|---|---|
| Preview fábrica Votorantim — 2020 | Case Votorantim · O Desafio | `1224800204` |
| Stefani — Módulo de ensino | Case Stefani · Solução e Atuação | `1193806255` |

Nenhum arquivo de vídeo mora mais no repositório — saíram 58,5 MB. A pasta
`assets/video/` deixou de existir, mas o caminho do MP4 continua no código:
é a saída para um vídeo que não possa ir para o Vimeo.

Nas duas origens nada pesado carrega antes do clique — no MP4 por causa do
`preload="none"`, no Vimeo porque o `<iframe>` só é criado no play. Só um
vídeo toca por vez (nos MP4 via `pause()`, nos players do Vimeo via
`postMessage`, sem precisar do SDK), e trocar de rota pausa o que estiver
tocando.

### Por que saíram do repositório

O da Stefani tinha 48 MB, e **não por excesso de compressão**: 1280x720,
7min51s e 851 kbps já é bitrate baixo para 720p. O peso vinha da duração,
então recomprimir só degradaria — e, por ser gravação de tela, texto e
interface sujam primeiro. O Vimeo resolve pelo outro lado: entrega bitrate
adaptativo, o que muda a experiência de quem abre o case no celular.

### Privacidade do vídeo no Vimeo

Um vídeo **privado não funciona incorporado** — o player pede login e o
oEmbed responde 404, então a moldura fica sem miniatura e sem vídeo. Foi o
que aconteceu com o da Votorantim antes de ser liberado. Para funcionar
aqui, a privacidade precisa ser pública ou "não listado", com incorporação
liberada.

Vídeo não listado tem um hash junto do id (`vimeo.com/<id>/<hash>`). Ele vai
no campo `vimeoHash` e é obrigatório nos dois pontos: sem ele o oEmbed dá 404
e o player recusa a incorporação. Os dois vídeos aqui estão públicos, mas o
hash está guardado — assim continuam funcionando se um dia virarem não
listados.

### Miniatura e cookies

A miniatura vem do oEmbed público do Vimeo (aceita CORS, não pede token) e
só é buscada quando a moldura chega perto da tela: quem não rolar até o
vídeo não toca no vimeo.com. Um `poster` local tem precedência — é a saída
quando o quadro escolhido pelo Vimeo não conversar com a página.

O player entra com `dnt=1`, que desliga o rastreamento e impede o cookie do
Vimeo. Isso mantém a política do site, que é a mesma razão de o Analytics ser
o do Cloudflare: nada de cookie, nada de aviso de consentimento.

## Analytics

Dois medidores, os dois sem cookie e sem aviso de consentimento:

- **Cloudflare Web Analytics** (no fim do `index.html`): visitas e origem, sem
  o modo SPA, porque ele tira o hash da URL.
- **Umami** (no `<head>`): páginas e cliques. O `data-domains` faz contar só
  `ludgeroabilino.com.br`: em localhost o script carrega e não envia nada.
  - **Páginas**: cada `history.pushState` vira uma visualização, com o hash.
    Abrir um case pelos cards, pelo pager ou por "Todos os cases" aparece
    como `/#/case/<slug>`. O voltar e o avançar do navegador e os links do
    menu que saem de um case mudam só o hash, e isso o Umami não vê: o
    `avisarAnalytics()`, no roteador do `app.js`, repassa o endereço num
    `replaceState` para ele contar. Os saltos entre seções da home (#sobre,
    #contato) não contam como página. A troca de idioma conta uma
    visualização a mais da mesma página (o `?lang=` muda a URL).
  - **Eventos** (`data-umami-event`): `cv-download`, `whatsapp`, `email`,
    `linkedin`, `behance-perfil`, `vimeo` no `index.html`; nos cards de Mais
    Projetos o nome vem do campo `evento` de `OUTROS_PROJETOS`, no `cases.js`
    (`behance-matriz-competencias`, `behance-click-conta`, `behance-rob`). Um
    projeto novo precisa do seu `evento`.

## Ícones das ferramentas

As marcas vêm do [Simple Icons](https://simpleicons.org) (licença CC0),
baixadas para `assets/icons/` e embutidas como path em
`assets/js/tool-icons.js` — sem requisição de rede em tempo de execução.

Os ícones da Adobe são o ladrilho inteiro com as letras vazadas: o path é
pintado na cor escura da marca sobre um retângulo na cor viva, o que
reproduz o ícone real do aplicativo. O Miro é só a marca, centralizada sobre
o ladrilho amarelo.

As cores saem da paleta oficial de cada app. **Premiere e After Effects
usam a mesma dupla** (`#00005b` / `#9999ff`): é a paleta da família de vídeo
da Adobe, e no ícone real a distinção entre os dois é a abreviação, não a
cor — não trocar por variedade. O roxo/magenta que o Premiere tinha antes
era da geração anterior do ícone.

O **Adobe Captivate** não existe no Simple Icons: veio do SVG oficial do
aplicativo, acrescentado à mão. Ele é desenhado ao contrário dos outros —
ladrilho escuro (`#012d2d`) com as letras vivas (`#03f2c4`) por cima —, daí
o terceiro tipo, `letras`, que traz só o "Cp" no espaço 56x54 do arquivo
original mais o `transform` que encaixa no ladrilho de 24.

Para regenerar depois de acrescentar um SVG em `assets/icons/`, o script que
extrai os paths está no histórico desta conversa; o formato do arquivo é
`{ type: "tile" | "glyph" | "letras", d: "<path>", transform?: "<transform>" }`.

## Vocabulário visual

Todo componente estrutural usa a mesma gramática — **filetes de 1px, colunas
divididas e microrrótulos em caixa alta** — em vez de caixas com fundo e
cantos arredondados. Cada faixa se diferencia pelo que carrega o peso, não
pelo invólucro:

| Faixa | O que a distingue |
|---|---|
| Números (home) / Indicadores | o número em Barlow Black |
| Linha do tempo / Antes-depois | eixo com marcador de acento por etapa |
| Frentes de atuação | microrrótulos, com acento na coluna do autor |
| Frentes de estratégia | matriz 2 colunas, sem acento — nenhuma se destaca |
| Percurso | régua de acento que cresce a cada etapa |
| Lista de etapas | linha por etapa, ordinal em microrrótulo |
| Lista de itens | linha por item, sem marcador — o filete separa |
| Paginador entre cases | célula dividida, com régua de acento ao apontar |

Nenhum componente estrutural usa seta — nem glifo (`→`, `↔`, `➔`) nem
desenho — nem ponto de bullet nem aspas decorativas: a estrutura carrega o
significado. No percurso, o sentido do avanço vem do ordinal e do
comprimento da régua de acento. A seta só aparece onde é afordância de
link (voltar, ver case, paginador), e sempre animada no hover, como é
convenção de navegação.

Raios de canto ficam restritos a quatro tokens: `--radius`, `--radius-sm`,
`--radius-pill` e `--radius-glass` — este último exclusivo das superfícies de
vidro descritas abaixo.

### Vidro

As superfícies que **flutuam sobre o conteúdo** — o menu de seções do case no
mobile e o botão de voltar ao topo — usam um material translúcido: desfoque de
26 a 30px com saturação em 180%, filete de contorno, realce especular de 1px no
topo e canto largo. É o único lugar do projeto com preenchimento, e por um motivo:
são os únicos elementos que precisam se separar do conteúdo por cima do qual
passam.

Os tokens `--glass-*` definem o material nos dois temas. A opacidade é de
**86%**, e não menos: o painel pode passar por cima de uma imagem clara, e
abaixo disso os tons apagados do texto não alcançam 4.5:1. Pelo mesmo motivo o
contador e a seta do botão usam `--fg-3` em vez de `--fg-5`, e o botão aberto
**não troca para a cor de acento** — o acento sobre vidro claro fica em 3.7:1.

Onde o desfoque não existe (`@supports`) ou onde a pessoa pediu menos
transparência no sistema (`prefers-reduced-transparency`), o material vira
sólido: o vidro é acabamento, não suporte de leitura.

### Grade justificada

Quando duas imagens de proporções diferentes dividem a mesma linha, colunas
iguais deixariam alturas diferentes (e um vão sob a mais baixa) e um
enquadramento fixo cortaria as fotos. Nesses casos o bloco recebe
`justify: true`: o `app.js` lê a proporção real do arquivo e a grava em
`--aspecto`, que vira o `flex-grow` da coluna. As larguras ficam
proporcionais, as alturas idênticas, nada é cortado e a linha preenche de
ponta a ponta. Abaixo de 860px a grade empilha e `--aspecto` deixa de reger.

### Ritmo

32px entre blocos de uma seção, 80px entre seções, medido e uniforme em todos
os cases. Todo bloco começa no mesmo eixo da coluna de conteúdo.

### Blocos de duas colunas

No bloco `split` o título atravessa as duas colunas, em vez de ficar dentro
da coluna da esquerda. É isso que faz as duas partirem da mesma linha: antes
o lado direito precisava ser centralizado para não encostar num título que
não era dele, e o vazio se acumulava acima da mídia. A única exceção é o
recorte transparente (o totem), que não tem borda para ancorar e por isso
continua centralizado contra a lista.

### Grade dos cases

A faixa de KPIs e o corpo do case dividem **a mesma grade de três colunas**,
ambos sangrando até a borda da página. A navegação lateral ocupa o primeiro
terço e o conteúdo os dois últimos — em qualquer largura, porque as colunas
são fracionárias.

O alinhamento é **texto com texto, não texto com filete**: as células da
faixa recuam um gutter a partir do divisor, então a coluna de conteúdo recua
o mesmo. Numa tela de 1400px o texto do 2º KPI e a coluna de conteúdo
começam ambos em 523, e o 3º KPI e a coluna terminam ambos em 1323.

O recuo da página fica **dentro das células**, não no contêiner: é isso que
permite a faixa sangrar até a borda e, ao mesmo tempo, o texto ancorar no
gutter. Título do hero, texto da faixa de KPIs e links da navegação caem
todos no mesmo eixo.

A faixa de KPIs do case tem o **mesmo aspecto da faixa do hero da home**: só os
divisores verticais, sem filete de cima, recuados nas pontas para avançar 24px
além do número e da nota. Como lá, sem filete horizontal que termine uma linha
de altura cheia, ela não teria onde começar nem onde acabar. O filete de cima
de `.case-body`, que separava o hero do corpo do case, também saiu no desktop:
ele ficava colado na base da faixa e lia como o filete de baixo dela. No
mobile as células empilham e voltam os filetes horizontais — o de cima da
faixa e o de `.case-body`, que fecha a pilha —, igual à home.

Abaixo de 860px a grade de terços some, o recuo volta para o contêiner e a
navegação vira uma régua horizontal rolável.

### Exceção deliberada

O thumb do case Votorantim (`.case-card__thumb--contain`) é um recorte
transparente e fica **sem moldura, sem fundo e sem canto arredondado**,
diferente dos outros dois. É intencional — não "corrigir por consistência".

### Rótulos

Os textos pequenos em caixa alta (números da carreira, KPI, tags, etapas da
linha do tempo, linha de papel dos cards, títulos do rodapé e do menu, rótulos
das páginas de case) usam dois tokens: `--rotulo-tamanho` (11px) e
`--rotulo-espaco` (0.14em). Eram 10px com 0.2em a 0.45em. Ficam de fora os
títulos de seção em azul (`.eyebrow`) e os botões, que já tinham 11px.

Na linha de papel dos cards, cada nível vem como rótulo + texto ("LIDEREI …",
"CONTRIBUÍ …", "ACOMPANHEI …"), e na linha de metadados todos os nomes usam
o mesmo estilo, separados por "·".

### Contraste

Auditado nas 4 rotas × 2 temas: todo texto passa em 4.5:1 (3:1 para títulos
grandes). Os degraus `--fg-7` e `--fg-8` ficam abaixo disso e são usados
apenas em separadores decorativos (`|`, `·`) e no conector do percurso.

As palavras-chave em negrito do Sobre usam o **tom mais alto do texto**
(`--fg`), não o acento: o azul fica reservado aos títulos e rótulos, e usado
também no corpo disputaria com eles e leria como link. O destaque vem do salto
de brilho e de peso sobre o cinza do corpo — 21:1 no escuro e 19.1:1 no claro,
contra 7.56:1 e 7.26:1 do texto ao redor.

Fica registrado por que o acento, onde aparece como texto, muda de tom com o
tema (medido em texto pequeno, então 4.5:1):

| Cor | Sobre | Contraste |
|---|---|---|
| `#0088ff` (acento, tema escuro) | preto `#000` | 5.97:1 |
| `#0059c9` (acento, tema claro) | `#fbfbf9` | 6.19:1 |
| `#0059c9` | preto `#000` | 3.27:1 — reprova |
| `#0088ff` | `#fbfbf9` | 3.40:1 — reprova |

Um azul escuro sobre o preto não passa, nem o médio sobre o claro: cada tema
precisa do seu.

## Pontos em aberto

- **Percurso — número de participantes**: o destaque da Validação, no
  `cases.js`, muda a cada rodada de testes.
- **Versão EN**: o seletor de idioma está presente mas ainda sem tradução.
