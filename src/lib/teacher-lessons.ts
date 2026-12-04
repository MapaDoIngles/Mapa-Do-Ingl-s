// Editable teaching rules and examples for Alfred's local engine.
export const lessons = [
  {
    "id": "to-be",
    "aliases": [
      "to be",
      "am is are",
      "verbo ser",
      "verbo estar"
    ],
    "title": "Verbo to be",
    "explanation": "Am com I; is com he, she e it; are com you, we e they. Na negativa, acrescente not. Na pergunta, coloque o verbo antes do sujeito.",
    "examples": [
      "I am happy. — Estou feliz.",
      "She is a teacher. — Ela é professora.",
      "Are you ready? — Você está pronto?"
    ],
    "exercise": {
      "prompt": "Complete: She ___ a teacher.",
      "answer": "is",
      "accepted": [
        "is"
      ],
      "hint": "Use is com she."
    }
  },
  {
    "id": "present",
    "aliases": [
      "simple present",
      "presente simples",
      "present simple",
      "presente"
    ],
    "title": "Simple Present",
    "explanation": "Use para hábitos e fatos. Com he, she e it, o verbo geralmente recebe -s ou -es. Perguntas usam do/does; negativas usam don't/doesn't, com verbo na forma base.",
    "examples": [
      "I work every day. — Trabalho todos os dias.",
      "She works here. — Ela trabalha aqui.",
      "Does he work? — Ele trabalha?"
    ],
    "exercise": {
      "prompt": "Complete: He ___ every day. (work)",
      "answer": "works",
      "accepted": [
        "works"
      ],
      "hint": "Com he, acrescente -s."
    }
  },
  {
    "id": "do-does",
    "aliases": [
      "do e does",
      "do does",
      "don't e doesn't",
      "do ou does"
    ],
    "title": "Do e does",
    "explanation": "Do acompanha I, you, we e they; does acompanha he, she e it. Depois do auxiliar, use o verbo base.",
    "examples": [
      "Do you like coffee? — Você gosta de café?",
      "Does she live here? — Ela mora aqui?"
    ],
    "exercise": {
      "prompt": "Complete: ___ she like coffee?",
      "answer": "Does",
      "accepted": [
        "does"
      ],
      "hint": "She exige does."
    }
  },
  {
    "id": "continuous",
    "aliases": [
      "present continuous",
      "presente continuo",
      "gerundio"
    ],
    "title": "Present Continuous",
    "explanation": "Use am/is/are + verbo com -ing para ações em andamento e alguns planos futuros.",
    "examples": [
      "I'm studying now. — Estou estudando agora.",
      "They are working. — Eles estão trabalhando."
    ],
    "exercise": {
      "prompt": "Complete: They ___ studying now.",
      "answer": "are",
      "accepted": [
        "are"
      ],
      "hint": "Use are com they."
    }
  },
  {
    "id": "past",
    "aliases": [
      "simple past",
      "passado simples",
      "past simple",
      "passado"
    ],
    "title": "Simple Past",
    "explanation": "Use para acontecimentos concluídos no passado. Verbos regulares geralmente terminam em -ed; irregulares têm formas próprias. Did/didn't + verbo base nas perguntas e negativas.",
    "examples": [
      "I visited my friend yesterday. — Visitei meu amigo ontem.",
      "She went home. — Ela foi para casa.",
      "Did you go? — Você foi?"
    ],
    "exercise": {
      "prompt": "Complete: Yesterday, I ___ to school. (go)",
      "answer": "went",
      "accepted": [
        "went"
      ],
      "hint": "Go tem passado irregular: went."
    }
  },
  {
    "id": "irregular",
    "aliases": [
      "verbos irregulares",
      "irregular verbs",
      "verbos regulares",
      "regular e irregular"
    ],
    "title": "Verbos regulares e irregulares",
    "explanation": "Regulares costumam receber -ed; irregulares precisam ser aprendidos em suas formas. Ex.: go–went–gone, eat–ate–eaten.",
    "examples": [
      "I worked yesterday. — Trabalhei ontem.",
      "She ate pizza. — Ela comeu pizza."
    ],
    "exercise": {
      "prompt": "Qual é o passado de eat?",
      "answer": "ate",
      "accepted": [
        "ate"
      ],
      "hint": "Eat muda para ate no passado simples."
    }
  },
  {
    "id": "future",
    "aliases": [
      "will e going to",
      "going to",
      "will",
      "futuro"
    ],
    "title": "Will e going to",
    "explanation": "Will pode expressar decisões no momento, promessas e previsões. Going to é frequente para intenções já formadas ou previsões com evidência.",
    "examples": [
      "I'll help you. — Vou ajudar você.",
      "I'm going to study tonight. — Vou estudar hoje à noite."
    ],
    "exercise": {
      "prompt": "Complete: I am going ___ study tonight.",
      "answer": "to",
      "accepted": [
        "to"
      ],
      "hint": "Going to + verbo base."
    }
  },
  {
    "id": "perfect",
    "aliases": [
      "present perfect",
      "presente perfeito",
      "have has"
    ],
    "title": "Present Perfect",
    "explanation": "Use have/has + particípio para experiências, ações com relação ao presente e situações que continuam. Para tempo passado definido, normalmente use Simple Past.",
    "examples": [
      "I've been to London. — Já estive em Londres.",
      "She has finished. — Ela terminou."
    ],
    "exercise": {
      "prompt": "Complete: She ___ finished her homework.",
      "answer": "has",
      "accepted": [
        "has"
      ],
      "hint": "Use has com she."
    }
  },
  {
    "id": "for-since",
    "aliases": [
      "for e since",
      "since e for",
      "for ou since"
    ],
    "title": "For e since",
    "explanation": "For indica duração; since indica o momento em que algo começou.",
    "examples": [
      "I've lived here for two years. — Moro aqui há dois anos.",
      "I've lived here since 2020. — Moro aqui desde 2020."
    ],
    "exercise": {
      "prompt": "Complete: I've lived here ___ 2020.",
      "answer": "since",
      "accepted": [
        "since"
      ],
      "hint": "2020 é um ponto de início."
    }
  },
  {
    "id": "articles",
    "aliases": [
      "artigos",
      "a an the",
      "a e an",
      "article"
    ],
    "title": "A, an e the",
    "explanation": "A/an indicam algo não especificado e singular contável. An vem antes de som de vogal, a antes de som de consoante. The indica algo específico ou identificável.",
    "examples": [
      "an apple — uma maçã",
      "a university — uma universidade",
      "the door — a porta"
    ],
    "exercise": {
      "prompt": "Complete: ___ hour. (uma hora)",
      "answer": "an",
      "accepted": [
        "an"
      ],
      "hint": "Hour começa com som de vogal."
    }
  },
  {
    "id": "prepositions",
    "aliases": [
      "in on at",
      "in e on",
      "preposicoes",
      "preposition"
    ],
    "title": "In, on e at",
    "explanation": "Para tempo: in com meses/anos, on com dias/datas, at com horários. Para lugar: in dentro de uma área, on sobre uma superfície, at em um ponto ou local.",
    "examples": [
      "in July — em julho",
      "on Monday — na segunda",
      "at 7 — às sete"
    ],
    "exercise": {
      "prompt": "Complete: The meeting starts ___ 9 a.m.",
      "answer": "at",
      "accepted": [
        "at"
      ],
      "hint": "Use at para horários."
    }
  },
  {
    "id": "quantifiers",
    "aliases": [
      "some any",
      "much many",
      "quantificadores",
      "much e many",
      "some e any"
    ],
    "title": "Some, any, much e many",
    "explanation": "Some é comum em afirmativas e ofertas; any em perguntas e negativas. Many acompanha plurais contáveis; much, substantivos incontáveis.",
    "examples": [
      "I have some apples. — Tenho algumas maçãs.",
      "How much water? — Quanta água?",
      "How many books? — Quantos livros?"
    ],
    "exercise": {
      "prompt": "Complete: How ___ books do you have?",
      "answer": "many",
      "accepted": [
        "many"
      ],
      "hint": "Books é plural contável."
    }
  },
  {
    "id": "pronouns",
    "aliases": [
      "pronomes",
      "possessivos",
      "pronouns"
    ],
    "title": "Pronomes pessoais e possessivos",
    "explanation": "I, you, he, she, it, we, they são sujeitos. My, your, his, her, its, our, their acompanham um substantivo; mine, yours etc. podem substituí-lo.",
    "examples": [
      "This is my book. — Este é meu livro.",
      "This book is mine. — Este livro é meu."
    ],
    "exercise": {
      "prompt": "Complete: She loves ___ family. (dela)",
      "answer": "her",
      "accepted": [
        "her"
      ],
      "hint": "Her indica posse de she."
    }
  },
  {
    "id": "comparison",
    "aliases": [
      "comparativo",
      "comparativos",
      "superlativo",
      "superlativos",
      "comparative"
    ],
    "title": "Comparativos e superlativos",
    "explanation": "Adjetivos curtos geralmente recebem -er/-est; os longos usam more/most. Good tem formas irregulares better/best.",
    "examples": [
      "This car is faster. — Este carro é mais rápido.",
      "It's the best option. — É a melhor opção."
    ],
    "exercise": {
      "prompt": "Complete: This book is ___ than that one. (good)",
      "answer": "better",
      "accepted": [
        "better"
      ],
      "hint": "O comparativo de good é better."
    }
  },
  {
    "id": "modals",
    "aliases": [
      "can could should",
      "can e could",
      "should",
      "could",
      "modais",
      "modal verbs",
      "can e can't"
    ],
    "title": "Can, could e should",
    "explanation": "Can indica capacidade ou permissão; could pode indicar capacidade passada, possibilidade ou pedido educado; should expressa conselho. Use o verbo base depois deles.",
    "examples": [
      "I can swim. — Sei nadar.",
      "Could you help me? — Poderia me ajudar?",
      "You should rest. — Você deveria descansar."
    ],
    "exercise": {
      "prompt": "Complete: You should ___ more. (study)",
      "answer": "study",
      "accepted": [
        "study"
      ],
      "hint": "Depois de should, verbo sem to."
    }
  },
  {
    "id": "must",
    "aliases": [
      "must e have to",
      "have to",
      "must"
    ],
    "title": "Must e have to",
    "explanation": "Ambos podem expressar obrigação. Mustn't indica proibição; don't have to significa que não é necessário.",
    "examples": [
      "You must stop. — Você deve parar.",
      "You don't have to come. — Você não precisa vir."
    ],
    "exercise": {
      "prompt": "Qual expressão significa 'não precisa': mustn't ou don't have to?",
      "answer": "don't have to",
      "accepted": [
        "don't have to",
        "do not have to"
      ],
      "hint": "Não confunda falta de obrigação com proibição."
    }
  },
  {
    "id": "conditional",
    "aliases": [
      "conditional",
      "condicional",
      "condicionais",
      "first conditional",
      "second conditional",
      "third conditional",
      "zero conditional"
    ],
    "title": "Condicionais",
    "explanation": "Zero: if + presente, presente (fatos). First: if + presente, will + base (possibilidade). Second: if + passado, would + base (hipótese). Third: if + past perfect, would have + particípio (passado hipotético).",
    "examples": [
      "If it rains, I'll stay home. — Se chover, ficarei em casa.",
      "If I had time, I would travel. — Se tivesse tempo, viajaria."
    ],
    "exercise": {
      "prompt": "Complete: If it rains, I ___ stay home.",
      "answer": "will",
      "accepted": [
        "will",
        "'ll"
      ],
      "hint": "Primeira condicional: will na consequência."
    }
  },
  {
    "id": "passive",
    "aliases": [
      "voz passiva",
      "passive voice"
    ],
    "title": "Voz passiva",
    "explanation": "Use o verbo be no tempo necessário + particípio passado. O foco fica em quem recebe a ação.",
    "examples": [
      "The book was written in 1990. — O livro foi escrito em 1990.",
      "English is spoken here. — Inglês é falado aqui."
    ],
    "exercise": {
      "prompt": "Complete: The letter was ___ yesterday. (send)",
      "answer": "sent",
      "accepted": [
        "sent"
      ],
      "hint": "Use o particípio de send."
    }
  },
  {
    "id": "reported",
    "aliases": [
      "reported speech",
      "discurso indireto"
    ],
    "title": "Reported speech",
    "explanation": "Relata o que alguém disse. Frequentemente há mudança de pronome e recuo do tempo verbal quando o relato é feito no passado.",
    "examples": [
      "He said he was tired. — Ele disse que estava cansado."
    ],
    "exercise": {
      "prompt": "Complete: She said she ___ tired. (is, no relato passado)",
      "answer": "was",
      "accepted": [
        "was"
      ],
      "hint": "Is pode recuar para was."
    }
  },
  {
    "id": "make-do",
    "aliases": [
      "make e do",
      "do e make",
      "make ou do"
    ],
    "title": "Make e do",
    "explanation": "Make costuma indicar criar ou produzir; do, realizar atividades. Há combinações fixas que precisam ser praticadas.",
    "examples": [
      "make a decision — tomar uma decisão",
      "do homework — fazer a lição"
    ],
    "exercise": {
      "prompt": "Complete: ___ your homework.",
      "answer": "do",
      "accepted": [
        "do"
      ],
      "hint": "A combinação é do homework."
    }
  },
  {
    "id": "say-tell",
    "aliases": [
      "say tell",
      "say e tell",
      "speak e talk",
      "say tell speak e talk"
    ],
    "title": "Say, tell, speak e talk",
    "explanation": "Say enfatiza o que foi dito; tell geralmente pede um destinatário; speak e talk referem-se a falar, com usos que variam pelo contexto.",
    "examples": [
      "She said hello. — Ela disse olá.",
      "Tell me the truth. — Conte-me a verdade."
    ],
    "exercise": {
      "prompt": "Complete: ___ me your name.",
      "answer": "tell",
      "accepted": [
        "tell"
      ],
      "hint": "Tell pode receber me diretamente."
    }
  },
  {
    "id": "pronunciation",
    "aliases": [
      "pronuncia",
      "pronunciar",
      "som do th",
      "som th",
      "ritmo",
      "entonacao",
      "pronunciation"
    ],
    "title": "Pronúncia e ritmo",
    "explanation": "Escute a palavra, identifique a sílaba forte e repita devagar antes de acelerar. TH pode ter som surdo, como think, ou sonoro, como this, com a língua entre os dentes. A escrita aproximada em português não é exata.",
    "examples": [
      "think — pensar",
      "this — este/esta",
      "water — água"
    ],
    "exercise": {
      "prompt": "Qual palavra começa com TH sonoro: think ou this?",
      "answer": "this",
      "accepted": [
        "this"
      ],
      "hint": "This tem TH sonoro."
    }
  },
  {
    "id": "ed",
    "aliases": [
      "terminacao ed",
      "terminacoes ed",
      "som ed"
    ],
    "title": "Terminação -ed",
    "explanation": "Depois de /t/ ou /d/, -ed soa como uma sílaba extra; depois de outros sons surdos, como /p/ e /k/, soa como t; nos demais casos, normalmente d.",
    "examples": [
      "wanted — quis",
      "worked — trabalhou",
      "played — jogou"
    ],
    "exercise": {
      "prompt": "Qual recebe uma sílaba extra: worked ou wanted?",
      "answer": "wanted",
      "accepted": [
        "wanted"
      ],
      "hint": "Wanted termina a base em t."
    }
  },
  {
    "id": "phrasal",
    "aliases": [
      "phrasal verb",
      "phrasal verbs",
      "verbos frasais"
    ],
    "title": "Phrasal verbs",
    "explanation": "São combinações de verbo com partícula cujo significado pode mudar. Aprenda cada uma em contexto.",
    "examples": [
      "give up — desistir",
      "look for — procurar",
      "turn on — ligar"
    ],
    "exercise": {
      "prompt": "Como se diz 'desistir' com give?",
      "answer": "give up",
      "accepted": [
        "give up",
        "to give up"
      ],
      "hint": "A partícula é up."
    }
  },
  {
    "id": "reductions",
    "aliases": [
      "gonna",
      "wanna",
      "gotta",
      "reducao",
      "reducoes"
    ],
    "title": "Reduções da fala",
    "explanation": "Gonna (going to), wanna (want to) e gotta (got to/have got to) são formas informais, muito comuns na fala. Evite-as na escrita formal.",
    "examples": [
      "I'm gonna study. — Vou estudar.",
      "I wanna go. — Quero ir.",
      "I gotta go. — Preciso ir."
    ],
    "exercise": {
      "prompt": "Qual a forma completa de wanna?",
      "answer": "want to",
      "accepted": [
        "want to"
      ],
      "hint": "Wanna é a redução informal de want to."
    }
  }
];
