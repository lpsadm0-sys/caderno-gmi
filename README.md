# Caderno GMI

Caderno de estudos para o concurso da Guarda Municipal de Imperatriz (MA). Site estático: HTML, CSS e JavaScript, feito para abrir no iPad (Safari 16 ou mais novo).

Abra `index.html` direto no navegador (funciona offline) ou use a versão publicada no GitHub Pages.

- Conteúdo pelo **Edital 001/2026** da Guarda Municipal de Imperatriz (FSADU, 28/12/2026): 15 matérias, 112 tópicos com aula e 952 questões de cinco alternativas.
- Prova em **04/04/2027**: 80 questões de 1,25 ponto (Português 15, Informática 10, Raciocínio Lógico 7, Imperatriz 8, Específicos 40), 4 horas, mínimo de 60% (48 acertos). O simulado segue esse formato.
- Leis municipais copiadas dos textos oficiais do Município: Lei 1.694/2017 (Guarda), Decreto 086/2025 (Código de Conduta) e Lei 1.593/2015 (Estatuto do Servidor). A Lei Orgânica vem do texto compilado.
- Fora do caderno: a Enciclopédia dos Municípios Maranhenses, volume 7 (IMESC), que não abriu para consulta. As aulas de Imperatriz usam o IBGE Cidades e as páginas oficiais do Município.
- Se sair retificação: em `js/app.js`, confira `PROVA`; em `dados/edital.js`, confira matérias, pesos e o plano.
- Progresso: o plano mudou com o edital, então o avanço do plano novo fica em `dias2`, `plan2`, `anot2` e `lei2`. Respostas, revisões, simulados, notas e aulas lidas continuam as mesmas. A tabela `TROCA`, em `dados/edital.js`, leva a marca de aula lida para os tópicos que mudaram de lugar.

Dados: `dados/edital.js` (DISCIPLINAS, GRUPOS, PLANO), `dados/aulas.js` (AULAS) e `dados/questoes*.js` (Q({...})).

Fontes tipográficas: Nunito, Patrick Hand e JetBrains Mono (licença SIL OFL, em `fontes/`).

## Mapas mentais

A aba **Mapas** tem um mapa mental por matéria, feito a partir das aulas do caderno: cada um dos 112 tópicos vira um ramo com o essencial e o ponto-chave, e tocar no nome do tópico abre a aula. Os dados ficam em `dados/mapas.js` e o desenho em `js/mapas.js` (só HTML e CSS, sem biblioteca). `mapas-mentais.pdf` é a versão para imprimir em A4.

## Aulas das duas provas

A marca **2 provas** mostra as aulas que também caem no concurso da Guarda de Marabá, pelos dois editais de 2026. Aparece na aba Material, no plano, no roteiro do dia e no alto da aula. Quando está escrito **2 provas: parte**, só um pedaço da aula cai nas duas, e a aula diz qual. A lista fica em `dados/comum.js`.

## Conta

A aba **Conta** mostra o nome do usuário (ou o começo do e-mail, enquanto o nome não é escrito) e reúne os ajustes que ficavam no topo: progresso online, tela acesa, animações e dia ou noite. O nome fica no campo `nome` do progresso e vai para a nuvem com o login, sem mudar a tabela.

## Tela acesa

O botão **Tela acesa**, na aba Conta, impede que o iPad ou o celular apague e bloqueie a tela sozinho enquanto o caderno está aberto (vem ligado). A tela só bloqueia quando você aperta o botão de bloquear do aparelho, sai do caderno ou desliga a opção. A escolha fica salva só no aparelho. Usa a Screen Wake Lock API e, onde ela não funciona (app na tela de início antes do iOS 18.4, arquivo aberto direto no aparelho), um vídeo mudo e invisível em repetição (`js/telaacesa.js`). O Safari só liga depois do primeiro toque na página.

## Progresso online (Supabase)

Com `js/config.js` vazio, o caderno salva só no aparelho (localStorage). Preenchido, aparece o botão **☁ Entrar** na aba Conta: com e-mail e senha, o progresso é salvo na nuvem e somado entre aparelhos. O aparelho continua guardando uma cópia, então funciona sem internet e sincroniza quando a conexão volta.

1. No Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/progresso.sql` e rode (uma vez só; serve para este caderno e para o caderno-gmm).
2. Em **Project Settings > API Keys**, copie a **Publishable key** (ou a `anon` key, na aba de chaves antigas). O endereço do projeto (`https://xxxx.supabase.co`) aparece no botão **Connect**, no topo do painel, ou em **Project Settings > Data API**.
3. No GitHub, edite `js/config.js` e cole o endereço em `url` e a chave em `chave`. Nunca use a secret key nem a `service_role`.
4. Em **Authentication > URL Configuration**: Site URL `https://lpsadm0-sys.github.io/caderno-gmi/` e, em Redirect URLs, adicione `https://lpsadm0-sys.github.io/**`. Assim os links de confirmação e de senha nova voltam para o caderno.

O código da sincronização está em `js/nuvem.js`. Cada conta grava uma linha por caderno na tabela `progresso`, e só o dono lê e grava a própria linha.

## Bloco de notas à mão livre

O lápis do canto abre um bloco pautado em tela cheia para escrever com a caneta ou com o dedo (`js/bloco.js`). Tem 4 cores, 3 espessuras, borracha, desfazer e refazer, limpar a folha e até 30 folhas. Quando o iPad reconhece a caneta, só ela risca e a mão pode encostar na tela; o botão **✋ Dedo** volta a deixar o dedo escrever. O que você escreve fica salvo no aparelho e, com login, vai para a nuvem junto com o progresso (campo `bloco`, sem mudar a tabela). O recado do guia continua aparecendo sozinho; para revê-lo, toque em **💬** no bloco.

## Riscar em cima do texto

O botão **✎ Riscar**, no canto de baixo à esquerda, deixa escrever e grifar em cima do texto de qualquer página (`js/riscos.js`). Tem caneta, marca-texto, borracha, sete cores, desfazer e limpar; com **✋ Dedo**, um dedo risca e dois rolam. Os riscos ficam presos ao parágrafo e são salvos junto com o progresso (campo `riscos`, sem mudar a tabela). A mesma aula mostra os mesmos riscos no plano e no Material. Nas questões eles valem só naquela vez; na página Hoje, só no dia.
