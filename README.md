# Caderno GMI

Caderno de estudos para o concurso da Guarda Municipal de Imperatriz (MA). Site estático: HTML, CSS e JavaScript, feito para abrir no iPad (Safari 16 ou mais novo).

Abra `index.html` direto no navegador (funciona offline) ou use a versão publicada no GitHub Pages.

- Conteúdo com base no Edital 001/2018 (FSADU) até sair o edital novo: 15 matérias, 77 tópicos com aula e 263 questões de cinco alternativas.
- Prova de 2018: 70 questões (Português 15, Raciocínio Lógico 5, Informática 10, Específicos 40), mínimo de 50%. O simulado segue esse formato.
- Pendentes, porque o texto oficial não foi localizado: Lei municipal 1.694/2017 (Guarda de Imperatriz), Código de Posturas e Estatuto dos Servidores de Imperatriz. Esses tópicos têm aula marcada como pendente e ainda não têm questões.
- Quando sair o edital: em `js/app.js`, troque `PROVA=null` pela data da prova; em `dados/edital.js`, confira matérias, pesos e o plano.

Dados: `dados/edital.js` (DISCIPLINAS, GRUPOS, PLANO), `dados/aulas.js` (AULAS) e `dados/questoes*.js` (Q({...})).

Fontes tipográficas: Nunito, Patrick Hand e JetBrains Mono (licença SIL OFL, em `fontes/`).
