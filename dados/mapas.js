// Mapas mentais: um por matéria. Cada ramo é um tópico do edital (t), com itens curtos e o ponto-chave.
const MAPAS = {
 "por": {
  "centro": "Língua Portuguesa",
  "ramos": [
   {
    "t": "por:1",
    "rotulo": "Compreensão de textos",
    "itens": [
     "Compreender: achar o que está escrito",
     "Interpretar: concluir o que o texto permite",
     {
      "x": "Erros das alternativas",
      "s": [
       "Extrapola: diz mais que o texto",
       "Reduz: toma a parte pelo todo",
       "Contradiz: afirma o oposto"
      ]
     },
     "Desconfie de “sempre”, “todos”, “nunca”",
     "“Infere-se” pede conclusão lógica"
    ],
    "chave": "A resposta certa cabe dentro do texto"
   },
   {
    "t": "por:2",
    "rotulo": "Coesão e coerência",
    "itens": [
     "Coesão: ligação x coerência: lógica",
     {
      "x": "Referencial",
      "s": [
       "Anáfora: retoma",
       "Catáfora: antecipa",
       "Elipse: omite o já conhecido"
      ]
     },
     "Oposição: mas, porém, contudo, todavia",
     "Concessão: embora, ainda que (subjuntivo)",
     {
      "x": "“Pois”",
      "s": [
       "Depois do verbo: conclusão",
       "Antes do verbo: explicação"
      ]
     },
     "À medida que: proporção; na medida em que: causa"
    ],
    "chave": "“Mas” prevalece; “embora” não impede"
   },
   {
    "t": "por:3",
    "rotulo": "Tipologias e gêneros",
    "itens": [
     "Tipo = estrutura; gênero = formato social",
     "Narrativo: fatos no tempo (notícia, crônica)",
     "Descritivo: retrata (laudo, retrato falado)",
     "Dissertativo: defende tese (editorial)",
     "Expositivo: explica sem opinar (verbete)",
     "Injuntivo: orienta a ação (manual, edital)"
    ],
    "chave": "Poucos tipos, muitos gêneros; um gênero mistura tipos"
   },
   {
    "t": "por:4",
    "rotulo": "Variação linguística",
    "itens": [
     "Histórica: muda com o tempo",
     "Regional: macaxeira, aipim, mandioca",
     "Social: grupo, idade, profissão, gíria",
     "Situacional: formal x informal",
     "Não há “erro”, há adequação ao contexto"
    ],
    "chave": "Alternativa que chama a fala popular de inferior costuma estar errada"
   },
   {
    "t": "por:5",
    "rotulo": "Classes de palavras",
    "itens": [
     {
      "x": "Classe depende da função",
      "s": [
       "O jovem guarda: adjetivo",
       "O jovem chegou: substantivo"
      ]
     },
     "Pronome: “o” é objeto direto; “lhe”, indireto",
     "Cujo: sem artigo depois; onde: só lugar",
     {
      "x": "Colocação",
      "s": [
       "Próclise: não, que, conjunção",
       "Ênclise: início de frase",
       "Mesóclise: futuro sem atrativo"
      ]
     },
     "Impessoais: houve problemas; faz dez anos"
    ],
    "chave": "Palavra atrativa puxa o pronome para antes do verbo"
   },
   {
    "t": "por:6",
    "rotulo": "Período simples",
    "itens": [
     {
      "x": "Sujeito",
      "s": [
       "Indeterminado: roubaram a loja",
       "Inexistente: haver = existir"
      ]
     },
     "Objeto direto x indireto: com preposição",
     "CN sofre a ação; adjunto pratica ou possui",
     {
      "x": "Partícula SE",
      "s": [
       "Vendem-se casas: apassivadora",
       "Precisa-se de guardas: indeterminado"
      ]
     },
     "Aposto explica; vocativo chama"
    ],
    "chave": "Com “de” depois do verbo, o SE deixa o verbo no singular"
   },
   {
    "t": "por:7",
    "rotulo": "Concordância",
    "itens": [
     "Haver = existir: sempre singular",
     "Existir concorda: existiam vagas",
     "A maioria dos…: singular ou plural",
     "Mais de um: singular",
     {
      "x": "Nominal",
      "s": [
       "Anexo concorda",
       "em anexo, não",
       "Meio = um pouco: invariável",
       "Menos e alerta: invariáveis"
      ]
     },
     "É proibido entrada x é proibida a entrada"
    ],
    "chave": "“Houve” nunca vira “houveram” com sentido de existir"
   },
   {
    "t": "por:8",
    "rotulo": "Regência e crase",
    "itens": [
     {
      "x": "Assistir",
      "s": [
       "Ver: assistir ao jogo",
       "Ajudar: assistir o ferido"
      ]
     },
     "Visar e aspirar a algo; obedecer a",
     "Implicar multa: sem “em”",
     "Preferir A a B: nunca “do que”",
     {
      "x": "Crase proibida",
      "s": [
       "Masculino, verbo, pronome pessoal",
       "Palavras repetidas: cara a cara"
      ]
     },
     "Facultativa: minha, nome de mulher, até"
    ],
    "chave": "Troque por masculino: deu “ao”, tem crase"
   },
   {
    "t": "por:9",
    "rotulo": "Semântica",
    "itens": [
     "Denotação: literal x conotação: figurado",
     "Homônimos: sessão, seção, cessão",
     {
      "x": "Parônimos",
      "s": [
       "Infligir pena x infringir regra",
       "Deferir concede x diferir adia",
       "Ratificar confirma x retificar corrige",
       "Eminente ilustre x iminente próximo"
      ]
     },
     "Ambiguidade: o “seu” que serve para dois"
    ],
    "chave": "Parônimo se resolve pelo sentido da frase"
   },
   {
    "t": "por:10",
    "rotulo": "Pontuação",
    "itens": [
     {
      "x": "Vírgula proibida",
      "s": [
       "Entre sujeito e verbo",
       "Entre verbo e complemento"
      ]
     },
     "Obrigatória: vocativo, aposto, “porém” no meio",
     "Zeugma: ele, na rua",
     "Restritiva: sem vírgula, só alguns",
     "Explicativa: com vírgula, todos",
     "Dois-pontos anunciam; travessão isola"
    ],
    "chave": "A vírgula do “que” muda o sentido: alguns ou todos"
   },
   {
    "t": "por:11",
    "rotulo": "Ortografia e acentuação",
    "itens": [
     "Proparoxítona: sempre acentuada",
     "Oxítona: A, E, O, EM, ENS",
     {
      "x": "Acordo",
      "s": [
       "Sem acento: ideia, heroico, voo, leem",
       "Ficou: pôr, pôde, têm"
      ]
     },
     {
      "x": "Porquês",
      "s": [
       "Por que: pergunta",
       "Porque: resposta",
       "Por quê: fim",
       "o porquê: nome"
      ]
     },
     "Mal x bem; mau x bom",
     "Há: passado; a: futuro ou distância"
    ],
    "chave": "A fim de = finalidade; afim = semelhante"
   },
   {
    "t": "por:12",
    "rotulo": "Formação de palavras",
    "itens": [
     "Um radical: derivação; dois ou mais: composição",
     {
      "x": "Parassintética: prefixo + sufixo juntos",
      "s": [
       "entardecer: nenhum afixo sai sozinho"
      ]
     },
     {
      "x": "Regressiva x imprópria",
      "s": [
       "Regressiva encolhe: combater → combate",
       "Imprópria muda a classe: o olhar"
      ]
     },
     "Justaposição: passatempo x aglutinação: planalto",
     "-cídio = ato de matar (homicídio, genocídio)"
    ],
    "chave": "Parassíntese é “tudo ou nada” (entardecer); regressiva é verbo que encolhe (combater, combate)"
   },
   {
    "t": "por:13",
    "rotulo": "Período composto",
    "itens": [
     {
      "x": "Coordenadas: independentes",
      "s": [
       "Mas: adversativa",
       "Logo: conclusiva",
       "Ou: alternativa"
      ]
     },
     "Substantivas: troque por “isso”",
     {
      "x": "Adjetivas: pronome relativo",
      "s": [
       "Restritiva: sem vírgula",
       "Explicativa: entre vírgulas"
      ]
     },
     "Adverbiais: tempo, causa, condição, concessão"
    ],
    "chave": "Cabe “isso”? Substantiva. Cabe “o qual”? Adjetiva"
   },
   {
    "t": "por:14",
    "rotulo": "Semântica e figuras",
    "itens": [
     "Denotação = literal x conotação = figurado",
     {
      "x": "Parônimos",
      "s": [
       "iminente: vai acontecer x eminente: ilustre",
       "retificar corrige x ratificar confirma"
      ]
     },
     "Metáfora sem “como” x comparação com “como”",
     "Metonímia: relação real (ler Machado)",
     "Antítese aproxima opostos x paradoxo afirma ambos"
    ],
    "chave": "Metáfora é “é” (o rio é calendário); comparação é “como”; metonímia troca por vizinhança"
   }
  ]
 },
 "inf": {
  "centro": "Informática",
  "ramos": [
   {
    "t": "inf:1",
    "rotulo": "Hardware",
    "itens": [
     "CPU: executa (UC + ULA)",
     "RAM: volátil x ROM: permanente",
     "Velocidade: registrador, cache, RAM, SSD, HD",
     "1 byte = 8 bits; 1 KB = 1.024 bytes",
     "Entrada e saída: touchscreen, multifuncional",
     "HDMI digital x VGA analógico"
    ],
    "chave": "Desligou, a RAM apaga; a ROM fica"
   },
   {
    "t": "inf:2",
    "rotulo": "Redes e celulares",
    "itens": [
     {
      "x": "Alcance",
      "s": [
       "PAN: pessoal",
       "LAN: prédio",
       "MAN: cidade",
       "WAN: países"
      ]
     },
     "Fibra: luz, imune a interferência",
     "Wi-Fi = IEEE 802.11",
     "Switch liga PCs; roteador liga redes",
     "Access point distribui Wi-Fi",
     "NFC: aproximação; Android: base Linux"
    ],
    "chave": "Switch: mesma rede. Roteador: redes diferentes"
   },
   {
    "t": "inf:3",
    "rotulo": "Windows 11 e Linux",
    "itens": [
     {
      "x": "Atalhos do Windows",
      "s": [
       "Win+E: arquivos",
       "Win+L: bloqueia",
       "Win+D: área de trabalho",
       "Win+V: histórico",
       "F2: renomeia"
      ]
     },
     "Shift+Delete não passa pela Lixeira",
     "Pen drive e rede: sem Lixeira",
     "Linux: livre, raiz /, administrador root",
     {
      "x": "Comandos",
      "s": [
       "ls lista",
       "cd muda",
       "pwd mostra onde está",
       "rm apaga",
       "mv move",
       "chmod permissões"
      ]
     }
    ],
    "chave": "Linux diferencia maiúsculas; Windows, não"
   },
   {
    "t": "inf:4",
    "rotulo": "Software e dados",
    "itens": [
     "Básico: sistema e drivers; utilitário: antivírus",
     {
      "x": "Licenças",
      "s": [
       "Livre: usar, estudar, mudar, distribuir",
       "Freeware: grátis, código fechado",
       "Shareware: teste por tempo"
      ]
     },
     "HTML é marcação, não programação",
     "Banco: registro é linha; campo é coluna",
     "Chave primária identifica; SQL consulta",
     "ERP: gestão; SIG: mapas"
    ],
    "chave": "Software livre pode ser pago"
   },
   {
    "t": "inf:5",
    "rotulo": "Office e LibreOffice",
    "itens": [
     {
      "x": "Pares",
      "s": [
       "Word .docx x Writer .odt",
       "Excel .xlsx x Calc .ods",
       "PowerPoint .pptx x Impress .odp"
      ]
     },
     "Word: negrito Ctrl+N; salvar Ctrl+B",
     "Writer: negrito Ctrl+B; salvar Ctrl+S",
     "Referência: A1 muda; $A$1 fixa",
     "SOMA(A1:A3): três; (A1;A3): duas",
     "#DIV/0!, #NOME?, #REF!, ##### estreita"
    ],
    "chave": "Dois-pontos é intervalo; ponto e vírgula separa"
   },
   {
    "t": "inf:6",
    "rotulo": "Internet e protocolos",
    "itens": [
     "HTTP páginas; HTTPS com criptografia",
     {
      "x": "E-mail",
      "s": [
       "SMTP: envia",
       "POP3: baixa",
       "IMAP: sincroniza"
      ]
     },
     "DNS: nome vira IP; DHCP: distribui IP",
     "Intranet: interna; extranet: parceiros",
     "Anônima não esconde do provedor",
     "Nuvem: IaaS, PaaS, SaaS"
    ],
    "chave": "DNS traduz, DHCP distribui"
   },
   {
    "t": "inf:7",
    "rotulo": "Segurança da informação",
    "itens": [
     {
      "x": "CIDA",
      "s": [
       "Confidencialidade",
       "Integridade",
       "Disponibilidade",
       "Autenticidade"
      ]
     },
     "Vírus precisa de arquivo; worm, não",
     "Trojan: parece útil; ransomware: resgate",
     "Phishing imita; pharming redireciona",
     "Firewall filtra, não remove vírus",
     "Backup 3-2-1: 3 cópias, 2 mídias, 1 fora"
    ],
    "chave": "Vírus pega carona; worm anda sozinho"
   },
   {
    "t": "inf:8",
    "rotulo": "Excel avançado",
    "itens": [
     {
      "x": "Referências",
      "s": [
       "$A$1 absoluta, $A1 e A$1 mistas",
       "3D: =SOMA(Jan:Mar!B2)"
      ]
     },
     {
      "x": "Funções",
      "s": [
       "MED, MODO.ÚNICO, SUBTOTAL",
       "HOJE, DATAM, DIATRABALHOTOTAL",
       "SES, SEERRO, EXT.TEXTO"
      ]
     },
     {
      "x": "Procura",
      "s": [
       "PROCV só à direita",
       "PROCX em qualquer direção",
       "FILTRO e ÚNICO: #DESPEJAR!"
      ]
     },
     {
      "x": "Filtro e validação",
      "s": [
       "Filtro só oculta linhas",
       "Só o alerta Parar bloqueia"
      ]
     },
     {
      "x": "Tabela dinâmica",
      "s": [
       "Filtros, Colunas, Linhas, Valores",
       "Texto em Valores: Contagem",
       "Mudou a origem: Atualizar"
      ]
     },
     "Obter Dados: CSV pelo Power Query"
    ],
    "chave": "Data é número; dinâmica resume e se atualiza"
   },
   {
    "t": "inf:9",
    "rotulo": "PowerPoint e integração",
    "itens": [
     {
      "x": "Formatos",
      "s": [
       ".pptx padrão; .ppsx já exibe",
       ".potx modelo; exporta PDF e MP4"
      ]
     },
     {
      "x": "Modos de exibição",
      "s": [
       "Normal edita",
       "Classificação reordena",
       "Anotações e Leitura"
      ]
     },
     {
      "x": "Efeitos",
      "s": [
       "Transição: entre slides",
       "Animação: objeto no slide"
      ]
     },
     {
      "x": "Apresentar",
      "s": [
       "F5 do início; Shift+F5 do atual",
       "Notas só no Modo do Apresentador"
      ]
     },
     {
      "x": "Integração",
      "s": [
       "Vincular atualiza com a origem",
       "Incorporar guarda cópia",
       "Estrutura de Tópicos e Folhetos"
      ]
     },
     "Slide Mestre padroniza tudo"
    ],
    "chave": "Mestre padroniza; vínculo acompanha a origem"
   },
   {
    "t": "inf:10",
    "rotulo": "Navegador, e-mail e busca",
    "itens": [
     "Cookie: arquivo de texto, não vírus",
     {
      "x": "Navegação anônima",
      "s": [
       "Não salva histórico local",
       "Não esconde do provedor"
      ]
     },
     {
      "x": "E-mail",
      "s": [
       "SMTP envia",
       "POP3 baixa",
       "IMAP sincroniza"
      ]
     },
     {
      "x": "Destinatários",
      "s": [
       "Cc visível",
       "Cco oculto aos demais"
      ]
     },
     "Encaminhar leva anexos",
     {
      "x": "Google",
      "s": [
       "Aspas: frase exata",
       "- exclui",
       "site: e filetype:"
      ]
     }
    ],
    "chave": "SMTP envia; Cco oculta"
   },
   {
    "t": "inf:11",
    "rotulo": "E-mail, mensageiros e redes",
    "itens": [
     "Outlook: pastas e regras",
     "Gmail: marcadores e filtros",
     "Cc todos veem; Cco ninguém vê",
     {
      "x": "Ponta a ponta",
      "s": [
       "WhatsApp: padrão",
       "Telegram: só no chat secreto"
      ]
     },
     "Golpe do código: use duas etapas",
     "Síncrono: Meet; assíncrono: e-mail"
    ],
    "chave": "Gmail filtra e marca; Outlook tem regra e pasta"
   },
   {
    "t": "inf:12",
    "rotulo": "Reuniões on-line",
    "itens": [
     {
      "x": "Donos",
      "s": [
       "Teams: Microsoft (Microsoft 365)",
       "Meet: Google (Google Workspace)",
       "Zoom: Zoom Video Communications"
      ]
     },
     "Lobby / sala de espera: controla quem entra",
     "Canais do Teams: padrão, privado, compartilhado",
     "Compartilhar só a janela: mais seguro",
     "Gravação: avisar; não substitui a ata"
    ],
    "chave": "Teams = Microsoft, Meet = Google, Zoom independente; lobby e sala de espera controlam a entrada"
   },
   {
    "t": "inf:13",
    "rotulo": "Drive, OneDrive e Workspace",
    "itens": [
     "OneDrive: Microsoft; Drive: Google",
     {
      "x": "Papéis",
      "s": [
       "Leitor: vê",
       "Comentador: vê e comenta",
       "Editor: altera"
      ]
     },
     "Lixeira do Drive: 30 dias",
     "Sincronizar não é backup",
     "On-line: salva sozinho, menos recursos",
     "Formulário alimenta a planilha"
    ],
    "chave": "Apagou num aparelho, some em todos"
   },
   {
    "t": "inf:14",
    "rotulo": "Moodle e Classroom",
    "itens": [
     "Moodle: software livre, muitos plugins",
     "Classroom: Google, simples, código da turma",
     {
      "x": "Moodle",
      "s": [
       "Atividade: fórum, tarefa, wiki",
       "Recurso: arquivo, página, URL"
      ]
     },
     "Abas: Mural, Atividades, Pessoas, Notas",
     "EaD síncrona: ao vivo; assíncrona: gravada"
    ],
    "chave": "Fórum é atividade; arquivo é recurso"
   },
   {
    "t": "inf:15",
    "rotulo": "Ataques e golpes digitais",
    "itens": [
     {
      "x": "Malware atual",
      "s": [
       "Ransomware dupla extorsão",
       "Fileless na memória",
       "RAT e cryptojacking"
      ]
     },
     {
      "x": "Ataques de rede",
      "s": [
       "DoS e DDoS: disponibilidade",
       "Spoofing e MITM",
       "Força bruta e dicionário"
      ]
     },
     {
      "x": "Ataques web",
      "s": [
       "SQL injection no banco",
       "XSS no navegador",
       "Zero-day sem correção"
      ]
     },
     {
      "x": "Golpes",
      "s": [
       "Falsa central e falso parente",
       "SIM swap e código por SMS",
       "Deepfake de voz"
      ]
     },
     {
      "x": "Código Penal",
      "s": [
       "154-A: 1 a 4 anos",
       "Fraude eletrônica: 4 a 8",
       "Servidor no exterior aumenta"
      ]
     },
     {
      "x": "Marco Civil",
      "s": [
       "Conexão: 1 ano",
       "Aplicações: 6 meses",
       "Acesso com ordem judicial"
      ]
     }
    ],
    "chave": "Invasão 1 a 4; fraude eletrônica 4 a 8"
   },
   {
    "t": "inf:16",
    "rotulo": "Nuvem e backup",
    "itens": [
     {
      "x": "Serviços",
      "s": [
       "IaaS infraestrutura",
       "PaaS plataforma",
       "SaaS programa pronto"
      ]
     },
     {
      "x": "Implantação",
      "s": [
       "Pública",
       "Privada",
       "Comunitária",
       "Híbrida"
      ]
     },
     "Sincronizar não é backup",
     {
      "x": "Incremental",
      "s": [
       "Desde o último backup",
       "Restaura: completo + todos"
      ]
     },
     {
      "x": "Diferencial",
      "s": [
       "Desde o último completo",
       "Restaura: completo + último"
      ]
     },
     "Cópia fora do local e offline"
    ],
    "chave": "Diferencial parte do completo"
   },
   {
    "t": "inf:17",
    "rotulo": "Inteligência artificial",
    "itens": [
     "IA > aprendizado de máquina > profundo",
     {
      "x": "Aprende",
      "s": [
       "Supervisionado: com rótulo",
       "Não supervisionado: acha grupos",
       "Reforço: erro e recompensa"
      ]
     },
     "Generativa: cria texto, imagem, código",
     "Prompt: o pedido que você escreve",
     {
      "x": "Riscos",
      "s": [
       "Alucinação e viés",
       "Privacidade e deepfake"
      ]
     }
    ],
    "chave": "Alucinação é erro com cara de certeza"
   }
  ]
 },
 "rl": {
  "centro": "Raciocínio Lógico",
  "ramos": [
   {
    "t": "rl:1",
    "rotulo": "Proposições e conectivos",
    "itens": [
     {
      "x": "Declarativa: V ou F",
      "s": [
       "Não são: pergunta, ordem, x + 2 = 5"
      ]
     },
     "∧ só é V com as duas V",
     "∨ só é F com as duas F",
     "⊻ é V quando são diferentes",
     "→ só é F em V → F",
     "↔ é V quando são iguais"
    ],
    "chave": "Vera Fischer é falsa: V → F = F"
   },
   {
    "t": "rl:2",
    "rotulo": "Conjuntos",
    "itens": [
     "∪ junta; ∩ é o comum",
     "A − B: só do A",
     "n(A∪B) = n(A) + n(B) − n(A∩B)",
     "Com três: soma, tira os pares, põe o trio",
     "Subconjuntos: 2ⁿ",
     "Diagrama: de dentro para fora"
    ],
    "chave": "Some os dois e tire o que contou duas vezes"
   },
   {
    "t": "rl:3",
    "rotulo": "Análise combinatória",
    "itens": [
     "PFC: “e” multiplica, “ou” soma",
     "Permutação: n! (todos, ordem importa)",
     "Arranjo: n!/(n − p)! (ordem importa)",
     "Combinação: n!/[p!(n − p)!] (ordem não)",
     {
      "x": "Casos especiais",
      "s": [
       "Repetição: n!/(a! b! ...)",
       "Circular: (n − 1)!",
       "Pelo menos um: total − nenhum"
      ]
     }
    ],
    "chave": "Trocou a ordem e mudou? É arranjo"
   },
   {
    "t": "rl:4",
    "rotulo": "Probabilidade",
    "itens": [
     "P = favoráveis / possíveis",
     "P(não A) = 1 − P(A)",
     "P(A∪B) = P(A) + P(B) − P(A∩B)",
     {
      "x": "Condicional",
      "s": [
       "P(A|B) = P(A∩B) / P(B)",
       "Reduz o espaço amostral"
      ]
     },
     {
      "x": "Independentes",
      "s": [
       "P(A∩B) = P(A) · P(B)"
      ]
     },
     "Pelo menos um: 1 − P(nenhum)"
    ],
    "chave": "“Sabendo que” muda o denominador"
   },
   {
    "t": "rl:5",
    "rotulo": "Razão e regra de três",
    "itens": [
     "a/b = c/d: a · d = b · c",
     "Partes 2, 3 e 4: total ÷ 9 × parte",
     "Direta: mais → mais",
     {
      "x": "Inversa: mais → menos",
      "s": [
       "4 guardas em 6 h",
       "3 guardas em 8 h"
      ]
     },
     "Composta: compare cada uma com o x"
    ],
    "chave": "Inversa: multiplique na linha"
   },
   {
    "t": "rl:6",
    "rotulo": "Geometria",
    "itens": [
     "Triângulo: b · h / 2",
     "Trapézio: (B + b) · h / 2",
     "Losango: D · d / 2",
     "Círculo: πr²; volta: 2πr",
     {
      "x": "Volumes",
      "s": [
       "Cilindro: πr² · h",
       "Cone e pirâmide: base · h / 3"
      ]
     },
     "1 m³ = 1.000 L; 1 ha = 10.000 m²"
    ],
    "chave": "Dobrou o lado: área × 4, volume × 8"
   },
   {
    "t": "rl:7",
    "rotulo": "Tabelas-verdade",
    "itens": [
     "Linhas = 2ⁿ (n simples distintas)",
     {
      "x": "Linhas V em 4",
      "s": [
       "∧: 1",
       "∨ e →: 3",
       "⊻ e ↔: 2"
      ]
     },
     "Tautologia: sempre V (p ∨ ~p)",
     "Contradição: sempre F (p ∧ ~p)",
     "Contingência: ora V, ora F",
     {
      "x": "Teste rápido",
      "s": [
       "Condicional: tente V → F",
       "Deu absurdo: tautologia"
      ]
     }
    ],
    "chave": "Negação de tautologia é contradição"
   },
   {
    "t": "rl:8",
    "rotulo": "Equivalências e negações",
    "itens": [
     {
      "x": "p → q equivale a",
      "s": [
       "~q → ~p (contrapositiva)",
       "~p ∨ q"
      ]
     },
     "Negar p → q: p ∧ ~q",
     {
      "x": "De Morgan",
      "s": [
       "~(p ∧ q) = ~p ∨ ~q",
       "~(p ∨ q) = ~p ∧ ~q"
      ]
     },
     "Negar p ↔ q: ou p, ou q",
     "Recíproca q → p não equivale",
     "Negar não é usar antônimo"
    ],
    "chave": "Negação de condicional é conjunção"
   },
   {
    "t": "rl:9",
    "rotulo": "Quantificadores e conjuntos",
    "itens": [
     {
      "x": "Quantificadores",
      "s": [
       "∀: todo, qualquer",
       "∃: algum, existe, pelo menos um"
      ]
     },
     {
      "x": "Negações",
      "s": [
       "~(todo A é B): algum A não é B",
       "~(algum A é B): nenhum A é B",
       "~(nenhum A é B): algum A é B"
      ]
     },
     "Algum = pelo menos um (pode ser todos)",
     "Todo A é B não garante todo B é A",
     "n(A∪B) = n(A) + n(B) − n(A∩B)"
    ],
    "chave": "Negar “todo” é dizer “algum não”"
   },
   {
    "t": "rl:10",
    "rotulo": "Argumentação e validade",
    "itens": [
     "Válido: premissas V obrigam conclusão V",
     "Validade é forma, não verdade",
     {
      "x": "Formas válidas",
      "s": [
       "Modus ponens: p → q, p ⊢ q",
       "Modus tollens: p → q, ~q ⊢ ~p",
       "Silogismo disjuntivo: p ∨ q, ~p ⊢ q"
      ]
     },
     {
      "x": "Falácias",
      "s": [
       "Afirmar o consequente",
       "Negar o antecedente"
      ]
     },
     "Teste: conclusão F com premissas V?"
    ],
    "chave": "Válido não quer dizer conclusão verdadeira"
   },
   {
    "t": "rl:11",
    "rotulo": "Lógica aristotélica e falácias",
    "itens": [
     {
      "x": "Princípios",
      "s": [
       "Identidade",
       "Não contradição",
       "Terceiro excluído"
      ]
     },
     "Silogismo: termo médio some no fim",
     "Todo (A) x algum não (O)",
     "Nenhum (E) x algum (I)",
     {
      "x": "Falácias",
      "s": [
       "Ad hominem: ataca a pessoa",
       "Falso dilema: só duas saídas",
       "Espantalho: distorce o outro"
      ]
     }
    ],
    "chave": "A x O e E x I: um nega o outro"
   },
   {
    "t": "rl:12",
    "rotulo": "Porcentagem e médias",
    "itens": [
     "+20% = × 1,20; −20% = × 0,80",
     "Sobe 20% e cai 20%: × 0,96",
     "Aritmética: soma ÷ quantidade",
     "Ponderada: valor × peso ÷ pesos",
     {
      "x": "Ida e volta: média harmônica",
      "s": [
       "60 e 40 km/h: 48, não 50"
      ]
     },
     "Mediana: meio; moda: mais repete"
    ],
    "chave": "Soma = média × quantidade"
   }
  ]
 },
 "imp": {
  "centro": "Imperatriz",
  "ramos": [
   {
    "t": "imp:1",
    "rotulo": "História",
    "itens": [
     {
      "x": "Fundação: 16/07/1852",
      "s": [
       "Frei Manoel Procópio",
       "Colônia Militar de Santa Tereza"
      ]
     },
     "Vila: 27/08/1856",
     "Cidade: 22/04/1924",
     "Nome: imperatriz Tereza Cristina",
     "1958: começa a Belém-Brasília",
     "Ciclos: arroz, madeira, ouro"
    ],
    "chave": "1852 funda, 1856 vila, 1924 cidade"
   },
   {
    "t": "imp:2",
    "rotulo": "Geografia",
    "itens": [
     "Margem direita do rio Tocantins",
     "Oeste do MA, a 629,5 km de São Luís",
     "Área: 1.369 km², a 74ª do Estado",
     "Chuva: dez. a abr.; seca: maio a nov.",
     "BR-010 e Ferrovia Norte-Sul",
     "Praias a partir de julho"
    ],
    "chave": "2ª em população, 74ª em área"
   },
   {
    "t": "imp:3",
    "rotulo": "Economia e sociedade",
    "itens": [
     "2º centro econômico do Maranhão",
     "Abastece um raio de 400 km",
     "Comércio, serviços, celulose, logística",
     {
      "x": "Títulos",
      "s": [
       "Princesa do Tocantins",
       "Portal da Amazônia",
       "Capital Brasileira da Energia"
      ]
     },
     "PIB por pessoa: R$ 34.695,92 (2023)",
     "UEMASUL: sede aqui, desde 2016"
    ],
    "chave": "Segunda do Estado, com 400 km de alcance"
   },
   {
    "t": "imp:4",
    "rotulo": "Aspectos políticos",
    "itens": [
     "Dois Poderes: Executivo e Legislativo",
     "21 vereadores, 4 anos",
     "Prefeito 2025 a 2028: Rildo Amaral",
     "Guarda: ligada ao Gabinete do Prefeito",
     "Lei Orgânica: 2 turnos, 10 dias, 2/3"
    ],
    "chave": "Município não tem Judiciário próprio"
   },
   {
    "t": "imp:5",
    "rotulo": "Símbolos",
    "itens": [
     "Lei nº 346/1985",
     {
      "x": "Bandeira",
      "s": [
       "Amarelo: riquezas",
       "Branco: paz e concórdia",
       "Verde: matas",
       "Autor: Etevaldo Moreno de Araújo"
      ]
     },
     {
      "x": "Brasão",
      "s": [
       "Palmeira, arroz e milho",
       "Lema: Paz e Progresso",
       "Autor: Antônio Carlos da Silva"
      ]
     },
     "Hino: letra de José de Ribamar Fiquene",
     "16/07 aniversário; 15/10 padroeira"
    ],
    "chave": "Teresa d’Ávila é a padroeira; Tereza Cristina, a imperatriz"
   },
   {
    "t": "imp:6",
    "rotulo": "Turismo e cultura",
    "itens": [
     {
      "x": "Praças",
      "s": [
       "Meteorologia: onde começou",
       "Fátima: catedral",
       "Cultura: Academia de Letras"
      ]
     },
     "Estádio Frei Epifânio da Badia",
     "Beira-Rio e praias na estiagem",
     "Parque Lourenço Vieira da Silva: exposições",
     "Porta de entrada da Chapada das Mesas"
    ],
    "chave": "Começou na Meteorologia; a catedral fica na Fátima"
   },
   {
    "t": "imp:7",
    "rotulo": "Números do IBGE",
    "itens": [
     "Censo 2022: 273.110",
     "Estimativa 2026: 286.383",
     "2ª do Maranhão, 102ª do país (2022)",
     "Densidade: 199,49 hab./km²",
     "Escolarização 6 a 14 anos: 98,58%",
     "IDEB 2025: 5,7 e 4,7"
    ],
    "chave": "Censo conta; estimativa calcula"
   }
  ]
 },
 "esp-con": {
  "centro": "Constitucional",
  "ramos": [
   {
    "t": "esp-con:1",
    "rotulo": "Art. 5º",
    "itens": [
     {
      "x": "Casa inviolável (XI), salvo",
      "s": [
       "Flagrante, desastre, socorro: qualquer hora",
       "Ordem judicial: só de dia"
      ]
     },
     "Reunião: avisa, não pede autorização",
     "Prisão: flagrante ou ordem do juiz",
     "Imprescritíveis: racismo e grupos armados",
     "3TH: inafiançáveis, sem graça ou anistia",
     {
      "x": "Remédios",
      "s": [
       "HC: ir e vir",
       "HD: dados pessoais",
       "MS: direito líquido e certo",
       "Ação popular: só o cidadão"
      ]
     }
    ],
    "chave": "Ordem judicial entra na casa de dia; flagrante, a qualquer hora"
   },
   {
    "t": "esp-con:2",
    "rotulo": "Art. 37",
    "itens": [
     {
      "x": "LIMPE",
      "s": [
       "Legalidade, impessoalidade",
       "Moralidade, publicidade, eficiência"
      ]
     },
     "Concurso: até 2 anos + 1 prorrogação",
     "Confiança: só efetivo",
     "Comissão: direção, chefia, assessoramento",
     "Improbidade: suspende direitos políticos",
     {
      "x": "§ 6º: responsabilidade objetiva",
      "s": [
       "Regresso: dolo ou culpa do agente"
      ]
     }
    ],
    "chave": "O Município paga sem culpa; do guarda, cobra com culpa"
   },
   {
    "t": "esp-con:3",
    "rotulo": "Art. 144",
    "itens": [
     "Dever do Estado, responsabilidade de todos",
     "PF: União, fronteiras, tráfico",
     "PRF: rodovias, ferrovias, hidrovias",
     "Civil investiga; Militar é ostensiva",
     {
      "x": "Guardas (§ 8º)",
      "s": [
       "Poderão: criação facultativa",
       "Bens, serviços e instalações"
      ]
     },
     {
      "x": "EC 142/2026",
      "s": [
       "Cria polícias municipais (VII)",
       "Controle externo do MP"
      ]
     }
    ],
    "chave": "A guarda está no § 8º, fora dos incisos"
   }
  ]
 },
 "adm": {
  "centro": "Direito Administrativo",
  "ramos": [
   {
    "t": "adm:1",
    "rotulo": "Conceito e organização",
    "itens": [
     "Subjetivo: quem faz; objetivo: o que faz",
     "Direta: União, Estados, DF, Municípios",
     {
      "x": "Indireta",
      "s": [
       "Autarquias e fundações",
       "Empresas públicas e mistas"
      ]
     },
     "Desconcentração: cria órgãos, com hierarquia",
     "Descentralização: outra pessoa, só tutela",
     "Guarda: órgão sem personalidade própria"
    ],
    "chave": "DesCOncentrar cria órgão; descentralizar passa a outra pessoa"
   },
   {
    "t": "adm:2",
    "rotulo": "Princípios",
    "itens": [
     "LIMPE: expressos no art. 37",
     "Eficiência: EC 19/1998",
     {
      "x": "SV 13",
      "s": [
       "Parentes até 3º grau",
       "Inclui nepotismo cruzado",
       "Cargo político: Tema 1000"
      ]
     },
     "Publicidade: regra, com sigilo legal",
     {
      "x": "Implícitos",
      "s": [
       "Razoabilidade e proporcionalidade",
       "Autotutela (Súmula 473)",
       "Segurança jurídica"
      ]
     }
    ],
    "chave": "Nepotismo viola o art. 37 sem lei"
   },
   {
    "t": "adm:3",
    "rotulo": "Poderes administrativos",
    "itens": [
     "Vinculado: sem escolha",
     "Discricionário: conveniência e oportunidade",
     "Hierárquico: ordena, delega, avoca",
     "Disciplinar: pune quem tem vínculo",
     {
      "x": "De polícia",
      "s": [
       "Limita direitos do particular",
       "Ordem, consentimento, fiscalização, sanção",
       "Discricionário, autoexecutório, coercitivo"
      ]
     },
     "Abuso: excesso x desvio de finalidade"
    ],
    "chave": "Excesso é ir além da competência; desvio é mudar o fim"
   },
   {
    "t": "adm:4",
    "rotulo": "Atos administrativos",
    "itens": [
     {
      "x": "COFIFOMOB",
      "s": [
       "Competência, finalidade, forma",
       "Motivo e objeto"
      ]
     },
     "Mérito = motivo + objeto",
     {
      "x": "PATI",
      "s": [
       "Presunção de legitimidade",
       "Autoexecutoriedade",
       "Tipicidade e imperatividade"
      ]
     },
     "Anulação: ilegal, ex tunc",
     "Revogação: conveniência, ex nunc",
     "Anular ato favorável: 5 anos"
    ],
    "chave": "Juiz anula, mas não revoga ato da Administração"
   }
  ]
 },
 "gua": {
  "centro": "Guarda Municipal",
  "ramos": [
   {
    "t": "gua:1",
    "rotulo": "Lei 13.022/2014",
    "itens": [
     "Civis, uniformizadas, armadas, preventivas",
     "Princípios: DPPCU",
     {
      "x": "Efetivo (% da população)",
      "s": [
       "Até 50 mil: 0,4%",
       "50 a 500 mil: 0,3%",
       "Acima: 0,2%"
      ]
     },
     {
      "x": "Controle",
      "s": [
       "Corregedoria: mais de 50 ou com arma",
       "Ouvidoria: todas"
      ]
     },
     "Flagrante: leva ao delegado, preserva o local",
     "153, azul-marinho, sem posto militar"
    ],
    "chave": "Ouvidoria em todas; corregedoria com mais de 50 ou arma"
   },
   {
    "t": "gua:2",
    "rotulo": "Decreto 11.841/2023",
    "itens": [
     "Regulamenta o art. 5º, IV, XIII e XIV",
     "Guarda: órgão operacional do Susp",
     "Pode fazer patrulhamento preventivo",
     "Atuação conjunta: termo de cooperação",
     "Emergência: inicia, aciona, apoia",
     "Crime: prende, apresenta, preserva"
    ],
    "chave": "Prende em flagrante, mas não lavra o auto"
   },
   {
    "t": "gua:3",
    "rotulo": "Decisões do STF",
    "itens": [
     "ADPF 995: integra a segurança pública",
     {
      "x": "Tema 656",
      "s": [
       "Policiamento ostensivo: pode",
       "Polícia judiciária: não pode",
       "Controle externo do MP"
      ]
     },
     "Tema 472: multa de trânsito, pode",
     "ADIs 5.948 e 5.538: porte sem critério de população",
     "ADI 7.717: porte exige formação e controle"
    ],
    "chave": "Ostensiva, sim; investigação, nunca"
   },
   {
    "t": "gua:4",
    "rotulo": "Lei 13.675/2018 (SUSP)",
    "itens": [
     "Cria Susp + PNSPDS (art. 144, § 7º, CF)",
     "Segurança: dever do Estado, responsabilidade de todos",
     {
      "x": "Integrantes (art. 9º)",
      "s": [
       "estratégicos: Executivos + Conselhos",
       "operacionais: polícias, guardas, bombeiros"
      ]
     },
     "Princípio: uso comedido e proporcional da força",
     "Conselhos: consultivos; mandato 2 anos, 1 recondução",
     "Plano Nacional: 10 anos; entes têm 2 anos p/ seus planos"
    ],
    "chave": "Executivo e Conselhos: estratégicos; guardas: operacionais; conselho consultivo; plano 10 anos"
   }
  ]
 },
 "mun": {
  "centro": "Leis municipais",
  "ramos": [
   {
    "t": "mun:1",
    "rotulo": "Lei 1.694: criação e estrutura",
    "itens": [
     "Vínculo: Gabinete do Prefeito",
     {
      "x": "Princípios só daqui",
      "s": [
       "Hierarquia e disciplina",
       "Moral e ética"
      ]
     },
     "Trânsito: supletivo e em apoio",
     "Comandante = Secretário Municipal",
     "Corregedor: Procurador do Município",
     "Substituto: Superintendente Operacional"
    ],
    "chave": "Ouvidoria ouve, Corregedoria apura, Comandante julga, PGM revê"
   },
   {
    "t": "mun:2",
    "rotulo": "Lei 1.694: carreira",
    "itens": [
     "150 vagas; mínimo de 20% de mulheres",
     {
      "x": "Níveis e aumento",
      "s": [
       "I: 5%, após o estágio",
       "II: 8%, curso de 180 h",
       "III: 10%, superior",
       "IV: 15%, especialização de 360 h"
      ]
     },
     "Jornada na lei: 44 h (edital: 42 h)",
     "Risco de morte: 100% do salário-base",
     "Plantão adicional: 6 ou 12 h",
     "Comissão do processo: 1 Procurador + 2 guardas"
    ],
    "chave": "5, 8, 10 e 15% nos níveis I a IV"
   },
   {
    "t": "mun:3",
    "rotulo": "Código de Conduta: faltas",
    "itens": [
     "Vale para guardas, alunos e terceirizados",
     "Também vale fora de serviço",
     "Leve: advertência",
     {
      "x": "Média: suspensão",
      "s": [
       "5 dias: reincidir em leve",
       "15: não cumprir ordem",
       "30: arma à mostra, de folga",
       "90: emprestar a funcional"
      ]
     },
     {
      "x": "Grave: demissão",
      "s": [
       "30 faltas seguidas ou 60 no ano"
      ]
     }
    ],
    "chave": "Comandante julga, PGM revê, Prefeito demite"
   },
   {
    "t": "mun:4",
    "rotulo": "Código de Conduta: processo",
    "itens": [
     "Defesa: 72 horas",
     "Reconsideração e recurso: 10 dias úteis",
     "PGM decide: 30 dias úteis",
     "Sindicância: 30 dias + 30",
     {
      "x": "TAC",
      "s": [
       "Falta leve ou média",
       "Corregedoria propõe",
       "Comando homologa"
      ]
     },
     "Recurso do guarda não piora a pena"
    ],
    "chave": "72 h para a defesa, 10 dias úteis para recorrer"
   },
   {
    "t": "mun:5",
    "rotulo": "Estatuto: ingresso",
    "itens": [
     "Posse: 30 dias, vale procuração",
     "Exercício: 5 dias úteis",
     "Estágio probatório: 36 meses",
     {
      "x": "Voltar ao cargo",
      "s": [
       "Reversão: aposentado",
       "Reintegração: demissão invalidada",
       "Recondução: ao cargo de origem"
      ]
     },
     "Readaptação: limitação de saúde",
     "Remoção: servidor; redistribuição: cargo"
    ],
    "chave": "Posse é a investidura; exonerar não é punir"
   },
   {
    "t": "mun:6",
    "rotulo": "Estatuto: direitos",
    "itens": [
     {
      "x": "Férias pelas faltas",
      "s": [
       "Até 5: 30 dias",
       "6 a 14: 24 dias",
       "15 a 23: 18 dias",
       "24 a 32: 12 dias"
      ]
     },
     "Gestante 180; paternidade 15",
     "Casamento 8; luto 7",
     "Prêmio: 6 meses a cada 10 anos",
     "Interesse particular: 2 anos, sem salário",
     "Periculosidade: 30%, não soma insalubridade"
    ],
    "chave": "Férias caem de 6 em 6: 30, 24, 18, 12"
   },
   {
    "t": "mun:7",
    "rotulo": "Estatuto: disciplina",
    "itens": [
     {
      "x": "Prescrição",
      "s": [
       "Advertência: 180 dias",
       "Suspensão: 2 anos",
       "Demissão: 5 anos"
      ]
     },
     "Defesa: 10; vários: 20; edital: 15 dias",
     "PAD: 60 dias + 1 prorrogação",
     "Abandono: mais de 30 dias seguidos",
     "Inassiduidade: 60 dias em 12 meses",
     "Revisão não agrava a pena"
    ],
    "chave": "Só o Prefeito demite; Estatuto 10 dias, Código 72 h"
   }
  ]
 },
 "esp-lom": {
  "centro": "Lei Orgânica",
  "ramos": [
   {
    "t": "esp-lom:1",
    "rotulo": "Princípios e competências",
    "itens": [
     "Autonomia política, administrativa, financeira",
     "Símbolos: hino, bandeira, brasão",
     {
      "x": "Privativa",
      "s": [
       "Interesse local",
       "Transporte coletivo: essencial"
      ]
     },
     "Comum: saúde, ambiente, educação no trânsito",
     "Dois Poderes, sem delegação"
    ],
    "chave": "Autonomia não é soberania"
   },
   {
    "t": "esp-lom:2",
    "rotulo": "Câmara e vereadores",
    "itens": [
     "21 vereadores, mandato de 4 anos",
     "Mesa: 5 membros, 2 anos, com reeleição",
     "Sessão: 1º/2 a 30/6 e 1º/8 a 15/12",
     "CPI: 1/3, fato certo, prazo certo",
     {
      "x": "Perde o mandato",
      "s": [
       "Faltar a 1/3 das reuniões",
       "Residir fora do Município"
      ]
     },
     "Virar Secretário: não perde"
    ],
    "chave": "CPI com 1/3; processar o Prefeito com 2/3"
   },
   {
    "t": "esp-lom:3",
    "rotulo": "Processo legislativo",
    "itens": [
     "Emenda à LO: 2 turnos, 10 dias, 2/3",
     {
      "x": "Lei complementar: maioria absoluta",
      "s": [
       "Posturas e Plano Diretor",
       "Regime Jurídico dos servidores"
      ]
     },
     "Popular: 5% do Município ou 25% do bairro",
     "Sanção: 15 dias úteis; silêncio aprova",
     "Veto cai por maioria absoluta",
     "Resolução e decreto: sem sanção"
    ],
    "chave": "Emenda 2/3; complementar e veto, maioria absoluta"
   },
   {
    "t": "esp-lom:4",
    "rotulo": "Participação popular",
    "itens": [
     "Iniciativa, Conselhos, consulta",
     "Conselheiro não recebe",
     "Pedido de informação: 30 dias",
     "Certidões sem taxa",
     {
      "x": "Consulta popular",
      "s": [
       "Câmara autoriza",
       "5% do Município ou 51% do bairro",
       "Vedada 6 meses antes da eleição"
      ]
     }
    ],
    "chave": "Lei no bairro: 25%; consulta no bairro: 51%"
   },
   {
    "t": "esp-lom:5",
    "rotulo": "Prefeito e Secretários",
    "itens": [
     "Sem posse em 10 dias: cargo vago",
     {
      "x": "Ausência sem licença",
      "s": [
       "Município: mais de 15 dias",
       "País: qualquer tempo"
      ]
     },
     "Substitui: Presidente da Câmara",
     {
      "x": "Julgamento",
      "s": [
       "Responsabilidade: Câmara",
       "Crime comum: Tribunal de Justiça"
      ]
     },
     "Duodécimo: até o dia 20",
     "Secretário: brasileiro, maior de 18"
    ],
    "chave": "Processo admitido por 2/3; afastamento até 180 dias"
   },
   {
    "t": "esp-lom:6",
    "rotulo": "Servidores",
    "itens": [
     "Princípio próprio: economicidade",
     "Deficiência: mínimo de 5% das vagas",
     "Inscrição 15 dias; prova 15 dias depois",
     {
      "x": "Direitos",
      "s": [
       "Noturno: 40%",
       "Tempo de serviço: 2% ao ano, até 50%",
       "Hora extra: 50%"
      ]
     },
     "Paternidade 15 dias; maternidade 6 meses",
     "Obra não leva nome de pessoa viva"
    ],
    "chave": "Ordem manifestamente ilegal não se cumpre"
   },
   {
    "t": "esp-lom:7",
    "rotulo": "Distritos, orçamento e políticas",
    "itens": [
     "Conselho Distrital: 5, por 2 anos, grátis",
     "Tributos: IPTU, ITBI, ISS, taxas, melhoria",
     "Contas: 60 dias após abrir a sessão",
     "Ônibus grátis: mais de 65 e gestantes",
     "Educação: 25% dos impostos",
     "Carro oficial: Prefeito e Pres. da Câmara"
    ],
    "chave": "Educação 25%; gestante, do 3º ao 9º mês"
   }
  ]
 },
 "esp-pen": {
  "centro": "Direito Penal",
  "ramos": [
   {
    "t": "esp-pen:1",
    "rotulo": "Consumado e tentado (14)",
    "itens": [
     "Consumado: todos os elementos da lei",
     "Tentado: parou contra a vontade",
     "Pena: a do consumado, menos 1/3 a 2/3",
     {
      "x": "Caminho",
      "s": [
       "Cogitação e preparação: não pune",
       "Execução e consumação"
      ]
     },
     "Não cabe em culposo, contravenção, habitual"
    ],
    "chave": "Tentativa: ele queria seguir e não pôde"
   },
   {
    "t": "esp-pen:2",
    "rotulo": "Desistência e arrependimento eficaz (15)",
    "itens": [
     "Desistência: para no meio",
     "Eficaz: terminou, mas impede o resultado",
     "Responde só pelo que já praticou",
     "Precisa ser voluntário",
     {
      "x": "Fórmula de Frank",
      "s": [
       "Posso, mas não quero: desistência",
       "Quero, mas não posso: tentativa"
      ]
     }
    ],
    "chave": "Se o resultado aconteceu, não foi eficaz"
   },
   {
    "t": "esp-pen:3",
    "rotulo": "Arrependimento posterior (16)",
    "itens": [
     "Sem violência nem grave ameaça",
     "Repara o dano ou devolve a coisa",
     "Até o recebimento da denúncia ou queixa",
     "Ato voluntário",
     "Pena: menos 1/3 a 2/3",
     "Depois do prazo: só atenuante"
    ],
    "chave": "Recebimento, não oferecimento, da denúncia"
   },
   {
    "t": "esp-pen:4",
    "rotulo": "Crime impossível (17)",
    "itens": [
     {
      "x": "Meio absolutamente ineficaz",
      "s": [
       "Matar com arma de brinquedo"
      ]
     },
     {
      "x": "Objeto absolutamente impróprio",
      "s": [
       "“Matar” quem já morreu"
      ]
     },
     "Não se pune a tentativa",
     "Súmula 145 STF: flagrante preparado",
     "Súmula 567 STJ: câmera não impede o furto"
    ],
    "chave": "Tem de ser absoluta; se for relativa, há tentativa"
   },
   {
    "t": "esp-pen:5",
    "rotulo": "Dolo e culpa (18)",
    "itens": [
     {
      "x": "Dolo",
      "s": [
       "Direto: quis",
       "Eventual: assumiu o risco"
      ]
     },
     {
      "x": "Culpa",
      "s": [
       "Imprudência: faz o que não devia",
       "Negligência: deixa de cuidar",
       "Imperícia: falta de técnica"
      ]
     },
     "Culpa só se a lei prevê",
     "Culpa consciente: confia que não ocorre",
     "Dolo eventual: não se importa"
    ],
    "chave": "Previu nos dois; a diferença é importar-se ou não"
   },
   {
    "t": "esp-pen:6",
    "rotulo": "Exclusão de ilicitude (23 a 25)",
    "itens": [
     {
      "x": "Quatro causas",
      "s": [
       "Estado de necessidade",
       "Legítima defesa",
       "Dever legal",
       "Exercício de direito"
      ]
     },
     "Necessidade: perigo atual",
     "Legítima defesa: agressão atual ou iminente",
     "Quem tem dever de enfrentar não alega",
     "Agente que protege refém: legítima defesa",
     "Excesso doloso ou culposo: responde"
    ],
    "chave": "“Iminente” só aparece na legítima defesa"
   },
   {
    "t": "esp-pen:7",
    "rotulo": "Crimes contra o patrimônio",
    "itens": [
     "Furto: sem violência x roubo: com",
     "Roubo impróprio: violência logo depois",
     "Extorsão: a vítima precisa colaborar",
     "Apropriação: dolo depois da posse",
     "Estelionato: engana a vítima",
     "Dano a bem público: qualificado",
     {
      "x": "Isento",
      "s": [
       "Cônjuge, pais e filhos",
       "Não vale: violência ou 60 anos +"
      ]
     }
    ],
    "chave": "Roubo toma; extorsão faz a vítima entregar"
   },
   {
    "t": "esp-pen:8",
    "rotulo": "Funcionário público x Administração",
    "itens": [
     "Funcionário: até transitório e sem salário",
     {
      "x": "Peculato",
      "s": [
       "Apropria, desvia ou furta",
       "Culposo: reparou antes, extingue"
      ]
     },
     "Concussão: exigir",
     "Corrupção passiva: solicitar, receber, aceitar",
     "Prevaricação: interesse pessoal",
     "Condescendência: por indulgência"
    ],
    "chave": "Exigiu, concussão; pediu, corrupção passiva"
   }
  ]
 },
 "esp-cpp": {
  "centro": "Processo Penal",
  "ramos": [
   {
    "t": "esp-cpp:1",
    "rotulo": "Prisão em flagrante (301 a 310)",
    "itens": [
     "Povo poderá; polícia deverá",
     "Próprio: cometendo ou acaba de cometer",
     "Impróprio: perseguido logo após",
     "Presumido: achado logo depois, com objetos",
     "Preparado e forjado: ilegais",
     "Esperado: legal",
     "Custódia: até 24 horas"
    ],
    "chave": "Logo após, perseguido; logo depois, encontrado"
   },
   {
    "t": "esp-cpp:2",
    "rotulo": "Inquérito policial",
    "itens": [
     {
      "x": "Características",
      "s": [
       "escrito, sigiloso, inquisitivo",
       "dispensável x indisponível"
      ]
     },
     {
      "x": "Instauração (art. 5º)",
      "s": [
       "pública: ofício, requisição, requerimento",
       "condicionada → representação",
       "privada → requerimento de quem pode queixar"
      ]
     },
     "Indeferiu abertura → recurso ao chefe de Polícia",
     {
      "x": "Prazo (art. 10)",
      "s": [
       "preso: 10 dias",
       "solto: 30 dias"
      ]
     },
     "Delegado NUNCA arquiva (art. 17); MP ordena",
     "Art. 14-A: força letal → 48h p/ defensor"
    ],
    "chave": "EDIS-I: escrito, dispensável, inquisitivo, sigiloso, indisponível; 10 dias preso, 30 solto"
   },
   {
    "t": "esp-cpp:3",
    "rotulo": "Prova (arts. 155 a 157)",
    "itens": [
     "Livre convencimento motivado x júri: íntima convicção",
     {
      "x": "Inquérito sozinho NÃO condena (art. 155)",
      "s": [
       "salvo: cautelares, não repetíveis, antecipadas"
      ]
     },
     "Ônus: quem alega; dúvida → in dubio pro reo",
     "Ilícita = viola norma constitucional/legal → desentranha",
     {
      "x": "Derivada = árvore envenenada (§ 1º)",
      "s": [
       "exceção: sem nexo causal",
       "exceção: fonte independente (§ 2º)"
      ]
     },
     "§ 5º (juiz contaminado): inconstitucional"
    ],
    "chave": "Fruto da árvore envenenada é ilícito, salvo fonte independente ou falta de nexo causal"
   },
   {
    "t": "esp-cpp:4",
    "rotulo": "Corpo de delito e custódia",
    "itens": [
     "Vestígio → exame indispensável; confissão NÃO supre",
     "Vestígios sumiram → testemunha supre (art. 167)",
     {
      "x": "10 etapas (art. 158-B)",
      "s": [
       "reconhecimento, isolamento, fixação, coleta",
       "acondicionamento, transporte, recebimento",
       "processamento, armazenamento, descarte"
      ]
     },
     "Remover vestígio antes do perito = fraude processual",
     "1 perito oficial ou 2 idôneos c/ curso superior",
     "Laudo: 10 dias; autópsia: 6h após óbito"
    ],
    "chave": "Guarda é o 1º elo: reconhece, isola e fixa; quem coleta é o perito"
   },
   {
    "t": "esp-cpp:5",
    "rotulo": "Busca e apreensão",
    "itens": [
     {
      "x": "Pessoal: fundada suspeita, sem mandado",
      "s": [
       "elementos objetivos, não intuição"
      ]
     },
     {
      "x": "Domiciliar: mandado judicial + de dia",
      "s": [
       "dia = 5h às 21h",
       "noite: só com consentimento do morador"
      ]
     },
     "Flagrante, desastre, socorro → entra a qualquer hora",
     "Sem mandado: fundadas razões, justificadas depois (Tema 280)",
     "Mulher revistada por mulher, salvo retardamento/prejuízo",
     "Auto circunstanciado + 2 testemunhas presenciais"
    ],
    "chave": "Pessoa: fundada suspeita basta. Casa: mandado e de dia, salvo flagrante, desastre ou socorro"
   },
   {
    "t": "esp-cpp:6",
    "rotulo": "Mandado e uso da força",
    "itens": [
     "Qualquer dia e hora; casa, só de dia",
     "Força: resistência ou tentativa de fuga",
     "Inafiançável: prende sem exibir o papel",
     "Duplicata: uma via com o preso",
     "Alcançou em outra cidade: autoridade local",
     "Casa à noite: guarda as saídas, espera o dia"
    ],
    "chave": "Mandado, casa só de dia; flagrante, a qualquer hora"
   },
   {
    "t": "esp-cpp:7",
    "rotulo": "Preventiva e temporária",
    "itens": [
     "Nada de ofício (Súmula 676 STJ)",
     {
      "x": "Preventiva",
      "s": [
       "Prova do crime + indício de autoria",
       "Perigo concreto; não gravidade abstrata"
      ]
     },
     "Art. 313: novos incisos V e VI (2026)",
     {
      "x": "Temporária",
      "s": [
       "Só no inquérito",
       "5+5 dias; hediondos 30+30"
      ]
     },
     "Cautelares diversas: art. 319",
     "Fiança do delegado: pena máx. até 4 anos"
    ],
    "chave": "Prisão cautelar é última opção e exige pedido"
   },
   {
    "t": "esp-cpp:8",
    "rotulo": "Liberdade provisória, fiança e cautelares",
    "itens": [
     {
      "x": "Liberdade provisória",
      "s": [
       "Regra sem requisitos da preventiva",
       "Com ou sem fiança (CF, LXVI)",
       "Diferente de relaxamento"
      ]
     },
     {
      "x": "Cautelares do art. 319",
      "s": [
       "Nove medidas, isoladas ou cumuladas",
       "Recolhimento noturno: casa e trabalho",
       "Passaporte entregue em 24 h"
      ]
     },
     "Descumprir: substituir, cumular, preventiva",
     {
      "x": "Fiança",
      "s": [
       "Delegado: pena máxima até 4 anos",
       "Juiz: demais casos, em 48 horas",
       "1 a 100 ou 10 a 200 salários mínimos"
      ]
     },
     {
      "x": "Inafiançáveis",
      "s": [
       "Racismo, tortura, tráfico",
       "Terrorismo, hediondos, grupos armados",
       "Cabe liberdade sem fiança"
      ]
     },
     {
      "x": "Quebra, perda e cassação",
      "s": [
       "Quebramento: perde metade",
       "Não se apresentar: perde tudo",
       "Cassação: valor devolvido"
      ]
     }
    ],
    "chave": "Soltar é a regra; prender é exceção fundamentada"
   },
   {
    "t": "esp-cpp:9",
    "rotulo": "Garantias e ANPP",
    "itens": [
     {
      "x": "Preso",
      "s": [
       "Pode ficar calado",
       "família e advogado",
       "Sabe quem o prendeu"
      ]
     },
     "Ilegal: relaxa; sem motivo: revoga",
     {
      "x": "ANPP exige",
      "s": [
       "Confissão",
       "Sem violência ou grave ameaça",
       "Pena mínima menor que 4 anos"
      ]
     },
     "Não cabe em violência doméstica",
     "MP propõe; juiz homologa"
    ],
    "chave": "ANPP olha a pena mínima, não a máxima"
   }
  ]
 },
 "leg": {
  "centro": "Leis penais especiais",
  "ramos": [
   {
    "t": "leg:1",
    "rotulo": "Abuso de autoridade (13.869/2019)",
    "itens": [
     "Qualquer agente público, guarda incluído",
     {
      "x": "Exige finalidade",
      "s": [
       "Prejudicar outrem",
       "Beneficiar a si ou a terceiro",
       "Capricho ou satisfação pessoal"
      ]
     },
     "Divergência de interpretação: não é crime",
     "Ação pública incondicionada",
     "Perder o cargo: só reincidente",
     "Casa com mandado: não entre 21h e 5h"
    ],
    "chave": "Sem a finalidade específica, não há crime"
   },
   {
    "t": "leg:2",
    "rotulo": "Lei 10.826/2003",
    "itens": [
     "POSSE = parado em casa/trabalho x PORTE = passeando",
     "Porte: proibido, salvo art. 6º (inclui guardas)",
     "Porte perde eficácia: detido embriagado ou sob drogas",
     {
      "x": "Penas (arts. 12 a 18)",
      "s": [
       "posse 1-3; omissão 1-2; porte/disparo 2-4",
       "restrito 3-6; proibido 4-12",
       "comércio 6-12; tráfico intern. 8-16"
      ]
     },
     "Numeração raspada → art. 16, mesmo arma permitida",
     "Omissão de cautela (art. 13) = único crime culposo"
    ],
    "chave": "Posse é parado, porte é passeando; penas em escada: 1-3, 2-4, 3-6, 4-12, 6-12, 8-16"
   },
   {
    "t": "leg:3",
    "rotulo": "Decreto 11.615/2023",
    "itens": [
     {
      "x": "Classificação",
      "s": [
       "automática = sempre uso restrito",
       "arma de porte permitida: até 407 joules",
       "réplica/dissimulada = uso proibido"
      ]
     },
     "Defesa pessoal: 2 armas, 50 munições/arma/ano; 25 anos",
     {
      "x": "Porte funcional da guarda (art. 57)",
      "s": [
       "PF concede, validade 10 anos",
       "limite do Estado + trajeto p/ casa"
      ]
     },
     "Treino: repetição 60h, semiautom. 100h, autom. 60h",
     "Porte exige corregedoria independente + ouvidoria"
    ],
    "chave": "PF dá porte à guarda: 10 anos, só no Estado e trajeto p/ casa; exige corregedoria e ouvidoria"
   },
   {
    "t": "leg:4",
    "rotulo": "Crimes hediondos",
    "itens": [
     "Critério legal: só o rol da lei",
     "TTT são equiparados",
     {
      "x": "Vedações",
      "s": [
       "Anistia, graça, indulto",
       "Fiança"
      ]
     },
     "Liberdade provisória sem fiança: cabe",
     "Temporária 30 + 30 dias",
     {
      "x": "Novos 2024 a 2026",
      "s": [
       "Feminicídio",
       "Vicaricídio",
       "Crimes sexuais do ECA"
      ]
     }
    ],
    "chave": "Sem AGIF, temporária 30 + 30"
   },
   {
    "t": "leg:5",
    "rotulo": "Maria da Penha: conceitos",
    "itens": [
     "Violência = ação/omissão baseada no gênero",
     {
      "x": "Âmbitos (art. 5º)",
      "s": [
       "unidade doméstica",
       "família",
       "relação íntima de afeto, sem coabitação"
      ]
     },
     {
      "x": "Formas (art. 7º): rol exemplificativo",
      "s": [
       "física, psicológica, sexual",
       "patrimonial, moral, vicária (2026)"
      ]
     },
     "Moral = calúnia, difamação, injúria x psicológica = controle",
     "Medida protetiva: independe de inquérito, ação ou BO",
     "Descumprir protetiva (art. 24-A): 2 a 5 anos"
    ],
    "chave": "Gênero + casa, família ou afeto (sem morar junto); 6 formas: FPS-PMV"
   },
   {
    "t": "leg:6",
    "rotulo": "Maria da Penha: medidas",
    "itens": [
     "Sem coabitação (Súmula 600)",
     {
      "x": "Formas de violência",
      "s": [
       "Física, psicológica, sexual",
       "Patrimonial, moral",
       "Vicária (2026)"
      ]
     },
     "Delegado afasta: município sem comarca",
     "Protetiva independe de BO ou IP",
     "Art. 24-A: 2 a 5; fiança só juiz",
     "Sem Lei 9.099 (art. 41)"
    ],
    "chave": "Protetiva rápida; descumprir dá 2 a 5"
   }
  ]
 },
 "tra": {
  "centro": "Crimes de trânsito",
  "ramos": [
   {
    "t": "tra:1",
    "rotulo": "Regras gerais (291 a 301)",
    "itens": [
     "Suspensão da CNH: 2 meses a 5 anos",
     "Entrega da CNH: 48 horas",
     "Multa reparatória: vai para a vítima",
     {
      "x": "Lesão culposa sem os benefícios da 9.099",
      "s": [
       "Álcool ou droga",
       "Racha",
       "Mais de 50 km/h acima do limite"
      ]
     },
     "Agravantes: faixa, sem placa, sem CNH"
    ],
    "chave": "Socorreu: sem flagrante, mas com processo"
   },
   {
    "t": "tra:2",
    "rotulo": "Crimes em espécie (302 a 312-B)",
    "itens": [
     {
      "x": "Homicídio culposo: 2 a 4",
      "s": [
       "Com álcool: reclusão de 5 a 8"
      ]
     },
     {
      "x": "Embriaguez (306): 6 meses a 3 anos",
      "s": [
       "Sangue: 6 dg/L",
       "Ar: 0,3 mg/L"
      ]
     },
     "Sem CNH (309): exige perigo de dano",
     "Entregar a direção (310): não exige",
     "Racha com morte: 5 a 10",
     "Fugir do local (305): é crime"
    ],
    "chave": "309 é perigo concreto; 310, abstrato"
   }
  ]
 },
 "eca": {
  "centro": "ECA",
  "ramos": [
   {
    "t": "eca:1",
    "rotulo": "Conceitos e direitos",
    "itens": [
     "Criança: até 12 incompletos",
     "Adolescente: 12 a 18; exceção até 21",
     {
      "x": "Prioridade",
      "s": [
       "Primazia no socorro",
       "Precedência no atendimento",
       "Preferência nas políticas",
       "Destinação de recursos"
      ]
     },
     "Castigo físico x tratamento cruel",
     "Abandono afetivo: gera reparação (2025)"
    ],
    "chave": "Suspeita de maus-tratos já obriga a avisar o Conselho"
   },
   {
    "t": "eca:2",
    "rotulo": "Família, guarda e adoção",
    "itens": [
     "Natural, extensa, substituta",
     "Reavaliar: 3 meses; acolher: até 18",
     "Pobreza não tira o poder familiar",
     "Guarda: revogável; adoção: irrevogável",
     {
      "x": "Adotar",
      "s": [
       "18 anos + 16 de diferença",
       "Avós e irmãos: não",
       "Maior de 12: consente"
      ]
     },
     "Convivência: até 90 dias"
    ],
    "chave": "Guarda se revoga; adoção, não"
   },
   {
    "t": "eca:3",
    "rotulo": "Prevenção e viagem",
    "itens": [
     {
      "x": "Viagem nacional: idade é 16",
      "s": [
       "Sozinho fora da comarca: juiz",
       "Com avô, irmão ou tio maior: livre"
      ]
     },
     "Exterior: os dois pais ou autorização",
     "Espetáculo: menor de 10 acompanhado",
     "Hotel: com os pais ou autorização",
     "Trabalho: 14 aprendiz, 16, 18 noturno",
     "Proibido vender: bebida, arma, loteria"
    ],
    "chave": "Viagem 16, espetáculo 10, aprendiz 14"
   },
   {
    "t": "eca:4",
    "rotulo": "Atendimento e proteção",
    "itens": [
     "CMDCA: decide a política, paritário",
     "Conselho Tutelar: atende o caso",
     "Acolheu sem ordem: juiz em 24 horas",
     {
      "x": "Cabe proteção quando falha",
      "s": [
       "Sociedade ou Estado",
       "Pais ou responsável",
       "Própria conduta"
      ]
     },
     "Conselho aplica medidas I a VII",
     "Família substituta: só o juiz"
    ],
    "chave": "Afastar da família: só o juiz, salvo emergência"
   },
   {
    "t": "eca:5",
    "rotulo": "Ato infracional",
    "itens": [
     "Crime ou contravenção por menor de 18",
     "Criança: só medida de proteção",
     "Apreensão: flagrante ou ordem do juiz",
     "Camburão: proibido (art. 178)",
     {
      "x": "Internação",
      "s": [
       "Máximo de 3 anos",
       "Reavalia a cada 6 meses",
       "Solta aos 21"
      ]
     },
     "Provisória: até 45 dias"
    ],
    "chave": "Apreendido, não preso; medida, não pena"
   },
   {
    "t": "eca:6",
    "rotulo": "Conselho Tutelar",
    "itens": [
     "Permanente, autônomo, não jurisdicional",
     "5 membros, 4 anos, com recondução",
     "Conselheiro: mais de 21 anos, mora no lugar",
     "Requisita serviços públicos",
     "Decisão: só o juiz revê",
     {
      "x": "Eleição: 1º domingo de outubro",
      "s": [
       "Posse: 10 de janeiro"
      ]
     }
    ],
    "chave": "Protege, mas não aplica medida socioeducativa"
   },
   {
    "t": "eca:7",
    "rotulo": "Crimes e infrações",
    "itens": [
     "Apreender sem flagrante ou ordem: 230",
     "Vexame a quem está sob guarda: 232",
     "Dar bebida (243): 2 a 4 anos",
     "Corromper menor (244-B): crime formal",
     {
      "x": "Infração administrativa: só multa",
      "s": [
       "245: não avisar maus-tratos",
       "247: divulgar a identidade",
       "250: hospedar sem os pais"
      ]
     }
    ],
    "chave": "Vender bebida é crime (243) e infração (258-C)"
   }
  ]
 },
 "soc": {
  "centro": "Primeiros socorros",
  "ramos": [
   {
    "t": "soc:1",
    "rotulo": "Cena segura e XABCDE",
    "itens": [
     "Cena segura primeiro; use luvas",
     "X: sangramento grave",
     "A: via aérea e coluna cervical",
     "B: respira? C: circula?",
     "D: consciência; E: expor e aquecer",
     {
      "x": "Glasgow: 3 a 15",
      "s": [
       "Olho 4, voz 5, movimento 6",
       "8 ou menos: grave"
      ]
     }
    ],
    "chave": "O X vem antes do A"
   },
   {
    "t": "soc:2",
    "rotulo": "Hemorragia e choque",
    "itens": [
     "Arterial: vivo, em jato",
     "Venoso: escuro, contínuo",
     "Pressão direta; pano encharcado fica",
     {
      "x": "Torniquete",
      "s": [
       "Acima da ferida, fora da articulação",
       "Anote a hora e não afrouxe"
      ]
     },
     "Objeto encravado: não retire",
     "Choque: pele fria, pulso rápido e fraco"
    ],
    "chave": "A pressão cai tarde; não espere por ela"
   },
   {
    "t": "soc:3",
    "rotulo": "Via aérea, RCP e engasgo",
    "itens": [
     "Sem trauma: eleve o queixo",
     "Trauma: tração da mandíbula",
     {
      "x": "Engasgo: 5 golpes nas costas + 5",
      "s": [
       "Adulto e criança: no abdome",
       "Bebê e gestante: no peito"
      ]
     },
     "RCP: 100 a 120 por minuto, 5 a 6 cm",
     "30 : 2; leigo só comprime",
     "Gasping = parada"
    ],
    "chave": "Engasgo: costas primeiro, em todas as idades"
   },
   {
    "t": "soc:4",
    "rotulo": "Trauma e imobilização",
    "itens": [
     "Cabeça, pescoço e tronco alinhados",
     "Fratura: imobilize como está",
     "Uma articulação acima, uma abaixo",
     {
      "x": "Capacete: leigo não tira",
      "s": [
       "Salvo se impedir respirar ou a RCP"
      ]
     },
     "Amputado: saco fechado, depois gelo",
     "Mover: só com perigo imediato"
    ],
    "chave": "Quem segura a cabeça dá o comando"
   },
   {
    "t": "soc:5",
    "rotulo": "Situações do dia a dia",
    "itens": [
     "192 SAMU, 193 Bombeiros, 190 PM, 153 GM",
     "Convulsão: proteja a cabeça, nada na boca",
     "Queimadura: água corrente, 10 a 20 min",
     "Cobra: lave e leve, sem torniquete",
     "Veneno: não provoque vômito",
     "Inconsciente que respira: de lado"
    ],
    "chave": "Pedir socorro já é prestar assistência"
   }
  ]
 }
};
