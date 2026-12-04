export type SpeechCategory = { icon: string; name: string; phrases: [string,string][]; words: [string,string,string][] };
// Brazilian Portuguese sound guides are approximations, not IPA.
export const speechCategories: SpeechCategory[] = [
  {
    "icon": "👋",
    "name": "Cumprimentos",
    "phrases": [
      [
        "Hello, how are you?",
        "Olá, como vai?"
      ],
      [
        "My name is…",
        "Meu nome é…"
      ],
      [
        "Nice to meet you",
        "Prazer em conhecer"
      ],
      [
        "Where are you from?",
        "De onde você é?"
      ],
      [
        "I'm from Brazil",
        "Sou do Brasil"
      ],
      [
        "What do you do?",
        "O que você faz?"
      ],
      [
        "How old are you?",
        "Quantos anos você tem?"
      ],
      [
        "This is my friend",
        "Este é meu amigo"
      ],
      [
        "See you later",
        "Até mais"
      ],
      [
        "Have a nice day",
        "Tenha um bom dia"
      ],
      [
        "Good morning",
        "Bom dia"
      ],
      [
        "Good afternoon",
        "Boa tarde"
      ],
      [
        "Good evening",
        "Boa noite"
      ],
      [
        "How are things?",
        "Como vão as coisas?"
      ],
      [
        "Long time no see",
        "Há quanto tempo"
      ],
      [
        "What's your name?",
        "Qual é o seu nome?"
      ],
      [
        "Where do you live?",
        "Onde você mora?"
      ],
      [
        "Are you married?",
        "Você é casado(a)?"
      ],
      [
        "Pleased to meet you",
        "Encantado em conhecê-lo"
      ],
      [
        "Take care",
        "Cuide-se"
      ]
    ],
    "words": [
      [
        "hello",
        "olá",
        "he-LÔU"
      ],
      [
        "hi",
        "oi",
        "HÁI"
      ],
      [
        "hey",
        "ei",
        "HÊI"
      ],
      [
        "welcome",
        "bem-vindo",
        "UÉL-câm"
      ],
      [
        "goodbye",
        "adeus",
        "gud-BÁI"
      ],
      [
        "bye",
        "tchau",
        "BÁI"
      ],
      [
        "morning",
        "manhã",
        "MÓR-nin"
      ],
      [
        "afternoon",
        "tarde",
        "af-ter-NÚN"
      ],
      [
        "evening",
        "início da noite",
        "ÍV-nin"
      ],
      [
        "thanks",
        "obrigado",
        "THÉNKS"
      ]
    ]
  },
  {
    "icon": "🔢",
    "name": "Números",
    "phrases": [
      [
        "I have two brothers.",
        "Tenho dois irmãos."
      ],
      [
        "There are five chairs.",
        "Há cinco cadeiras."
      ],
      [
        "I need three tickets.",
        "Preciso de três ingressos."
      ],
      [
        "Count to ten.",
        "Conte até dez."
      ],
      [
        "It costs twenty dollars.",
        "Custa vinte dólares."
      ],
      [
        "What's your phone number?",
        "Qual é o seu número de telefone?"
      ],
      [
        "My phone number is 555-0102.",
        "Meu número de telefone é 555-0102."
      ],
      [
        "Is that 555-0102?",
        "É 555-0102?"
      ],
      [
        "Yes, that's right.",
        "Sim, está certo."
      ],
      [
        "How much is it?",
        "Quanto custa?"
      ],
      [
        "How many brothers do you have?",
        "Quantos irmãos você tem?"
      ],
      [
        "How much water do you drink?",
        "Quanta água você bebe?"
      ],
      [
        "How many apples?",
        "Quantas maçãs?"
      ],
      [
        "How much money?",
        "Quanto dinheiro?"
      ]
    ],
    "words": [
      [
        "zero",
        "zero",
        "ZÍ-rou"
      ],
      [
        "one",
        "um",
        "UÂN"
      ],
      [
        "two",
        "dois",
        "TÚ"
      ],
      [
        "three",
        "três",
        "THRÍ"
      ],
      [
        "four",
        "quatro",
        "FÓR"
      ],
      [
        "five",
        "cinco",
        "FÁIV"
      ],
      [
        "six",
        "seis",
        "SIKS"
      ],
      [
        "seven",
        "sete",
        "SÉ-vân"
      ],
      [
        "eight",
        "oito",
        "ÊIT"
      ],
      [
        "nine",
        "nove",
        "NÁIN"
      ],
      [
        "ten",
        "dez",
        "TÉN"
      ],
      [
        "eleven",
        "onze",
        "i-LÉ-vân"
      ],
      [
        "twelve",
        "doze",
        "TUÉLV"
      ],
      [
        "thirteen",
        "treze",
        "thâr-TÍN"
      ],
      [
        "fourteen",
        "quatorze",
        "for-TÍN"
      ],
      [
        "fifteen",
        "quinze",
        "fif-TÍN"
      ],
      [
        "sixteen",
        "dezesseis",
        "siks-TÍN"
      ],
      [
        "seventeen",
        "dezessete",
        "se-vân-TÍN"
      ],
      [
        "eighteen",
        "dezoito",
        "ei-TÍN"
      ],
      [
        "nineteen",
        "dezenove",
        "nain-TÍN"
      ],
      [
        "twenty",
        "vinte",
        "TUÉN-ti"
      ],
      [
        "hundred",
        "cem",
        "HÂN-drâd"
      ],
      [
        "thousand",
        "mil",
        "THÁU-zând"
      ]
    ]
  },
  {
    "icon": "🎨",
    "name": "Cores",
    "phrases": [
      [
        "The sky is blue.",
        "O céu é azul."
      ],
      [
        "My bag is pink.",
        "Minha bolsa é rosa."
      ],
      [
        "The door is brown.",
        "A porta é marrom."
      ],
      [
        "I like yellow.",
        "Gosto de amarelo."
      ],
      [
        "What color is it?",
        "De que cor é?"
      ],
      [
        "It's blue.",
        "É azul."
      ],
      [
        "My favorite color is green.",
        "Minha cor favorita é verde."
      ],
      [
        "I have a red car.",
        "Eu tenho um carro vermelho."
      ]
    ],
    "words": [
      [
        "red",
        "vermelho",
        "RÉD"
      ],
      [
        "blue",
        "azul",
        "BLÚ"
      ],
      [
        "yellow",
        "amarelo",
        "IÉ-lou"
      ],
      [
        "green",
        "verde",
        "GRÍN"
      ],
      [
        "orange",
        "laranja",
        "Ó-rindj"
      ],
      [
        "purple",
        "roxo",
        "PÂR-pâl"
      ],
      [
        "black",
        "preto",
        "BLÉK"
      ],
      [
        "white",
        "branco",
        "UÁIT"
      ],
      [
        "gray",
        "cinza",
        "GRÊI"
      ],
      [
        "brown",
        "marrom",
        "BRÁUN"
      ],
      [
        "pink",
        "rosa",
        "PÍNK"
      ]
    ]
  },
  {
    "icon": "👨‍👩‍👧",
    "name": "Família",
    "phrases": [
      [
        "My father is at home.",
        "Meu pai está em casa."
      ],
      [
        "We are a big family.",
        "Somos uma família grande."
      ],
      [
        "Do you have children?",
        "Você tem filhos?"
      ],
      [
        "I love my family.",
        "Amo minha família."
      ],
      [
        "I have two sisters.",
        "Tenho duas irmãs."
      ],
      [
        "This is my mother.",
        "Esta é minha mãe."
      ],
      [
        "I have a car.",
        "Eu tenho um carro."
      ],
      [
        "She has a dog.",
        "Ela tem um cachorro."
      ],
      [
        "He has a cold.",
        "Ele está resfriado."
      ],
      [
        "Do you have time?",
        "Você tem tempo?"
      ],
      [
        "We have English class on Mondays.",
        "Temos aula de inglês às segundas."
      ]
    ],
    "words": [
      [
        "mother",
        "mãe",
        "MÂ-dhâr"
      ],
      [
        "father",
        "pai",
        "FÁ-dhâr"
      ],
      [
        "brother",
        "irmão",
        "BRÂ-dhâr"
      ],
      [
        "sister",
        "irmã",
        "SÍS-târ"
      ],
      [
        "son",
        "filho",
        "SÂN"
      ],
      [
        "daughter",
        "filha",
        "DÓ-târ"
      ],
      [
        "grandmother",
        "avó",
        "GRÉND-mâ-dhâr"
      ],
      [
        "grandfather",
        "avô",
        "GRÉND-fá-dhâr"
      ],
      [
        "uncle",
        "tio",
        "ÂN-câl"
      ],
      [
        "aunt",
        "tia",
        "ÉNT"
      ],
      [
        "cousin",
        "primo(a)",
        "CÂ-zân"
      ],
      [
        "parents",
        "pais",
        "PÉ-rânts"
      ]
    ]
  },
  {
    "icon": "🍽️",
    "name": "Comida e bebida",
    "phrases": [
      [
        "I drink water every day.",
        "Bebo água todos os dias."
      ],
      [
        "I like cheese.",
        "Gosto de queijo."
      ],
      [
        "Would you like some tea?",
        "Você gostaria de chá?"
      ],
      [
        "I like bread.",
        "Gosto de pão."
      ],
      [
        "I have rice for lunch.",
        "Como arroz no almoço."
      ],
      [
        "I'd like a coffee.",
        "Eu queria um café."
      ],
      [
        "She drinks tea.",
        "Ela bebe chá."
      ],
      [
        "I eat an apple every day.",
        "Como uma maçã todo dia."
      ],
      [
        "Bananas are yellow.",
        "Bananas são amarelas."
      ],
      [
        "These are vegetables.",
        "Estes são vegetais."
      ],
      [
        "This is chocolate.",
        "Isto é chocolate."
      ],
      [
        "The pie is sweet.",
        "A torta é doce."
      ],
      [
        "Two bottles of water, please.",
        "Duas garrafas de água, por favor."
      ],
      [
        "I'd like a cup of tea.",
        "Gostaria de uma xícara de chá."
      ],
      [
        "We need two bags of flour.",
        "Precisamos de dois pacotes de farinha."
      ],
      [
        "Can I have a piece of cake?",
        "Posso pegar um pedaço de bolo?"
      ],
      [
        "Two slices of bread.",
        "Duas fatias de pão."
      ],
      [
        "I bought a bar of chocolate.",
        "Comprei uma barra de chocolate."
      ]
    ],
    "words": [
      [
        "bread",
        "pão",
        "BRÉD"
      ],
      [
        "rice",
        "arroz",
        "RÁIS"
      ],
      [
        "beans",
        "feijão",
        "BÍNZ"
      ],
      [
        "meat",
        "carne",
        "MÍT"
      ],
      [
        "chicken",
        "frango",
        "TCHÍ-kân"
      ],
      [
        "fish",
        "peixe",
        "FÍSH"
      ],
      [
        "egg",
        "ovo",
        "ÉG"
      ],
      [
        "milk",
        "leite",
        "MÍLK"
      ],
      [
        "water",
        "água",
        "UÓ-târ"
      ],
      [
        "coffee",
        "café",
        "CÓ-fi"
      ],
      [
        "tea",
        "chá",
        "TÍ"
      ],
      [
        "juice",
        "suco",
        "DJÚS"
      ],
      [
        "apple",
        "maçã",
        "É-pâl"
      ],
      [
        "banana",
        "banana",
        "bâ-NÉ-nâ"
      ],
      [
        "orange",
        "laranja",
        "Ó-rindj"
      ],
      [
        "grape",
        "uva",
        "GRÊIP"
      ],
      [
        "strawberry",
        "morango",
        "STRÓ-be-ri"
      ],
      [
        "lemon",
        "limão",
        "LÉ-mân"
      ],
      [
        "pineapple",
        "abacaxi",
        "PÁI-né-pâl"
      ],
      [
        "watermelon",
        "melancia",
        "UÓ-târ-mé-lân"
      ],
      [
        "carrot",
        "cenoura",
        "KÉ-rât"
      ],
      [
        "potato",
        "batata",
        "pâ-TÊI-tou"
      ],
      [
        "tomato",
        "tomate",
        "tâ-MÊI-tou"
      ],
      [
        "onion",
        "cebola",
        "Â-niân"
      ],
      [
        "cheese",
        "queijo",
        "TCHÍZ"
      ],
      [
        "salad",
        "salada",
        "SÉ-lâd"
      ],
      [
        "chocolate",
        "chocolate",
        "TCHÓK-lât"
      ]
    ]
  },
  {
    "icon": "🏠",
    "name": "Casa",
    "phrases": [
      [
        "The kitchen is small.",
        "A cozinha é pequena."
      ],
      [
        "Close the door, please.",
        "Feche a porta, por favor."
      ],
      [
        "My bedroom is upstairs.",
        "Meu quarto fica no andar de cima."
      ],
      [
        "The TV is in the living room.",
        "A TV está na sala."
      ],
      [
        "I sleep in the bedroom.",
        "Durmo no quarto."
      ],
      [
        "There is a lamp on the table.",
        "Há uma luminária na mesa."
      ],
      [
        "I need a spoon.",
        "Preciso de uma colher."
      ],
      [
        "Where are my keys?",
        "Onde estão minhas chaves?"
      ],
      [
        "I have my phone.",
        "Tenho meu celular."
      ],
      [
        "The cat is under the table.",
        "O gato está embaixo da mesa."
      ],
      [
        "The book is on the shelf.",
        "O livro está na estante."
      ]
    ],
    "words": [
      [
        "bedroom",
        "quarto",
        "BÉD-rum"
      ],
      [
        "kitchen",
        "cozinha",
        "KÍ-tchân"
      ],
      [
        "bathroom",
        "banheiro",
        "BÉTH-rum"
      ],
      [
        "garage",
        "garagem",
        "gâ-RÁJ"
      ],
      [
        "garden",
        "jardim",
        "GÁR-dân"
      ],
      [
        "table",
        "mesa",
        "TÊI-bâl"
      ],
      [
        "chair",
        "cadeira",
        "TCHÉR"
      ],
      [
        "bed",
        "cama",
        "BÉD"
      ],
      [
        "sofa",
        "sofá",
        "SÔU-fâ"
      ],
      [
        "fridge",
        "geladeira",
        "FRÍDJ"
      ],
      [
        "stove",
        "fogão",
        "STÔUV"
      ],
      [
        "door",
        "porta",
        "DÓR"
      ]
    ]
  },
  {
    "icon": "🖐️",
    "name": "Corpo",
    "phrases": [
      [
        "My arm hurts.",
        "Meu braço dói."
      ],
      [
        "Open your mouth.",
        "Abra a boca."
      ],
      [
        "Wash your hands.",
        "Lave as mãos."
      ],
      [
        "She has brown eyes.",
        "Ela tem olhos castanhos."
      ],
      [
        "My head hurts.",
        "Minha cabeça dói."
      ],
      [
        "I have two hands.",
        "Tenho duas mãos."
      ],
      [
        "Her hair is long.",
        "O cabelo dela é comprido."
      ],
      [
        "His hair is short.",
        "O cabelo dele é curto."
      ],
      [
        "Her hair is straight.",
        "O cabelo dela é liso."
      ],
      [
        "His hair is curly.",
        "O cabelo dele é cacheado."
      ],
      [
        "Her hair is brown.",
        "O cabelo dela é castanho."
      ],
      [
        "His hair is black.",
        "O cabelo dele é preto."
      ]
    ],
    "words": [
      [
        "head",
        "cabeça",
        "HÉD"
      ],
      [
        "eye",
        "olho",
        "ÁI"
      ],
      [
        "nose",
        "nariz",
        "NÔUZ"
      ],
      [
        "mouth",
        "boca",
        "MÁUTH"
      ],
      [
        "ear",
        "orelha",
        "ÍR"
      ],
      [
        "arm",
        "braço",
        "ÁRM"
      ],
      [
        "hand",
        "mão",
        "HÉND"
      ],
      [
        "leg",
        "perna",
        "LÉG"
      ],
      [
        "foot",
        "pé",
        "FUT"
      ],
      [
        "tooth",
        "dente",
        "TÚTH"
      ],
      [
        "hair",
        "cabelo",
        "HÉR"
      ],
      [
        "finger",
        "dedo",
        "FÍN-gâr"
      ]
    ]
  },
  {
    "icon": "👕",
    "name": "Roupa",
    "phrases": [
      [
        "I need a new coat.",
        "Preciso de um casaco novo."
      ],
      [
        "These jeans are comfortable.",
        "Esta calça jeans é confortável."
      ],
      [
        "Put on your shoes.",
        "Calce os sapatos."
      ],
      [
        "What are you wearing?",
        "O que você está usando?"
      ],
      [
        "I'm wearing a blue shirt.",
        "Estou usando uma camisa azul."
      ],
      [
        "She has new shoes.",
        "Ela tem sapatos novos."
      ]
    ],
    "words": [
      [
        "shirt",
        "camisa",
        "SHÂRT"
      ],
      [
        "pants",
        "calça",
        "PÉNTS"
      ],
      [
        "dress",
        "vestido",
        "DRÉS"
      ],
      [
        "shoes",
        "sapatos",
        "SHÚZ"
      ],
      [
        "jacket",
        "jaqueta",
        "DJÉ-kât"
      ],
      [
        "hat",
        "chapéu",
        "HÉT"
      ],
      [
        "socks",
        "meias",
        "SÓKS"
      ],
      [
        "belt",
        "cinto",
        "BÉLT"
      ],
      [
        "coat",
        "casaco",
        "KÔUT"
      ],
      [
        "skirt",
        "saia",
        "SKÂRT"
      ],
      [
        "jeans",
        "jeans",
        "DJÍNZ"
      ],
      [
        "sweater",
        "suéter",
        "SUÉ-târ"
      ]
    ]
  },
  {
    "icon": "🐾",
    "name": "Animais",
    "phrases": [
      [
        "The dog is barking.",
        "O cachorro está latindo."
      ],
      [
        "A bird can fly.",
        "Um pássaro sabe voar."
      ],
      [
        "The horse is running.",
        "O cavalo está correndo."
      ],
      [
        "I love animals.",
        "Amo animais."
      ],
      [
        "I have a dog.",
        "Tenho um cachorro."
      ],
      [
        "The cat is sleeping.",
        "O gato está dormindo."
      ]
    ],
    "words": [
      [
        "dog",
        "cachorro",
        "DÓG"
      ],
      [
        "cat",
        "gato",
        "KÉT"
      ],
      [
        "bird",
        "pássaro",
        "BÂRD"
      ],
      [
        "fish",
        "peixe",
        "FÍSH"
      ],
      [
        "cow",
        "vaca",
        "KÁU"
      ],
      [
        "horse",
        "cavalo",
        "HÓRS"
      ],
      [
        "pig",
        "porco",
        "PÍG"
      ],
      [
        "chicken",
        "galinha",
        "TCHÍ-kân"
      ],
      [
        "lion",
        "leão",
        "LÁI-ân"
      ],
      [
        "elephant",
        "elefante",
        "É-lâ-fânt"
      ],
      [
        "monkey",
        "macaco",
        "MÂN-ki"
      ],
      [
        "rabbit",
        "coelho",
        "RÉ-bit"
      ]
    ]
  },
  {
    "icon": "☀️",
    "name": "Clima",
    "phrases": [
      [
        "It's raining outside.",
        "Está chovendo lá fora."
      ],
      [
        "It will be sunny tomorrow.",
        "Amanhã estará ensolarado."
      ],
      [
        "Take your umbrella.",
        "Leve seu guarda-chuva."
      ],
      [
        "It's sunny.",
        "Está ensolarado."
      ],
      [
        "What's the weather like?",
        "Como está o tempo?"
      ],
      [
        "It's cold today.",
        "Está frio hoje."
      ],
      [
        "The sky is blue.",
        "O céu é azul."
      ]
    ],
    "words": [
      [
        "sunny",
        "ensolarado",
        "SÂ-ni"
      ],
      [
        "rainy",
        "chuvoso",
        "RÊI-ni"
      ],
      [
        "cloudy",
        "nublado",
        "CLÁU-di"
      ],
      [
        "windy",
        "com vento",
        "UÍN-di"
      ],
      [
        "snowy",
        "com neve",
        "SNÔU-i"
      ],
      [
        "hot",
        "quente",
        "HÁT"
      ],
      [
        "cold",
        "frio",
        "KÔULD"
      ],
      [
        "warm",
        "morno",
        "UÓRM"
      ],
      [
        "rain",
        "chuva",
        "RÊIN"
      ],
      [
        "snow",
        "neve",
        "SNÔU"
      ],
      [
        "storm",
        "tempestade",
        "STÓRM"
      ],
      [
        "weather",
        "tempo",
        "UÉ-dhâr"
      ]
    ]
  },
  {
    "icon": "📅",
    "name": "Dias e horas",
    "phrases": [
      [
        "It's eight o'clock.",
        "São oito horas."
      ],
      [
        "See you tomorrow.",
        "Até amanhã."
      ],
      [
        "What time is the meeting?",
        "Que horas é a reunião?"
      ],
      [
        "What day is it today?",
        "Que dia é hoje?"
      ],
      [
        "See you on Sunday!",
        "Até domingo!"
      ],
      [
        "I work on Monday.",
        "Trabalho na segunda."
      ],
      [
        "My birthday is in May.",
        "Meu aniversário é em maio."
      ],
      [
        "What time is it?",
        "Que horas são?"
      ],
      [
        "I work at 8 on Mondays.",
        "Trabalho às 8 nas segundas."
      ],
      [
        "My birthday is in July.",
        "Meu aniversário é em julho."
      ],
      [
        "See you next week.",
        "Até a semana que vem."
      ],
      [
        "I'll call you in an hour.",
        "Te ligo daqui a uma hora."
      ],
      [
        "We're traveling the day after tomorrow.",
        "Viajamos depois de amanhã."
      ],
      [
        "The course starts next Monday.",
        "O curso começa na segunda que vem."
      ]
    ],
    "words": [
      [
        "Monday",
        "segunda-feira",
        "MÂN-dei"
      ],
      [
        "Tuesday",
        "terça-feira",
        "TÚZ-dei"
      ],
      [
        "Wednesday",
        "quarta-feira",
        "UÉNZ-dei"
      ],
      [
        "Thursday",
        "quinta-feira",
        "THÂRZ-dei"
      ],
      [
        "Friday",
        "sexta-feira",
        "FRÁI-dei"
      ],
      [
        "Saturday",
        "sábado",
        "SÉ-târ-dei"
      ],
      [
        "Sunday",
        "domingo",
        "SÂN-dei"
      ],
      [
        "today",
        "hoje",
        "tâ-DÊI"
      ],
      [
        "tomorrow",
        "amanhã",
        "tâ-MÓ-rou"
      ],
      [
        "yesterday",
        "ontem",
        "IÉS-târ-dei"
      ],
      [
        "hour",
        "hora",
        "ÁU-âr"
      ],
      [
        "minute",
        "minuto",
        "MÍ-nât"
      ]
    ]
  },
  {
    "icon": "⏰",
    "name": "Rotina",
    "phrases": [
      [
        "I always drink coffee.",
        "Eu sempre bebo café."
      ],
      [
        "She is never late.",
        "Ela nunca se atrasa."
      ],
      [
        "I usually wake up at 7.",
        "Eu geralmente acordo às 7."
      ],
      [
        "He is always happy.",
        "Ele está sempre feliz."
      ],
      [
        "We sometimes eat out.",
        "Nós às vezes comemos fora."
      ],
      [
        "I never drink soda.",
        "Eu nunca bebo refrigerante."
      ],
      [
        "I wake up at 6:30.",
        "Eu acordo às 6h30."
      ],
      [
        "I take a shower every morning.",
        "Eu tomo banho toda manhã."
      ],
      [
        "I have breakfast at home.",
        "Eu tomo café em casa."
      ],
      [
        "First I get up, then I brush my teeth.",
        "Primeiro eu levanto, depois escovo os dentes."
      ],
      [
        "I start work at 9.",
        "Eu começo a trabalhar às 9."
      ],
      [
        "I have lunch at noon.",
        "Eu almoço ao meio-dia."
      ],
      [
        "She does her homework at night.",
        "Ela faz a lição à noite."
      ],
      [
        "I work from home on Fridays.",
        "Eu trabalho de casa às sextas."
      ],
      [
        "I get home at 7.",
        "Eu chego em casa às 7."
      ],
      [
        "We have dinner together.",
        "Nós jantamos juntos."
      ],
      [
        "I go to bed at 11.",
        "Eu vou para a cama às 11."
      ],
      [
        "Before bed, I read for twenty minutes.",
        "Antes de dormir, eu leio por vinte minutos."
      ],
      [
        "I go to the gym twice a week.",
        "Eu vou à academia duas vezes por semana."
      ],
      [
        "We visit my grandma on Sundays.",
        "Visitamos minha avó aos domingos."
      ],
      [
        "I sleep in on Saturdays.",
        "Eu durmo até tarde aos sábados."
      ],
      [
        "I do the laundry once a week.",
        "Eu lavo a roupa uma vez por semana."
      ]
    ],
    "words": [
      [
        "wake",
        "acordar",
        "UÊIK"
      ],
      [
        "shower",
        "banho",
        "SHÁU-âr"
      ],
      [
        "breakfast",
        "café da manhã",
        "BRÉK-fâst"
      ],
      [
        "lunch",
        "almoço",
        "LÂNTCH"
      ],
      [
        "dinner",
        "jantar",
        "DÍ-nâr"
      ],
      [
        "sleep",
        "dormir",
        "SLÍP"
      ],
      [
        "work",
        "trabalhar",
        "UÂRK"
      ],
      [
        "study",
        "estudar",
        "STÂ-di"
      ],
      [
        "relax",
        "relaxar",
        "ri-LÉKS"
      ],
      [
        "alarm",
        "alarme",
        "â-LÁRM"
      ],
      [
        "usually",
        "geralmente",
        "IÚ-ju-â-li"
      ],
      [
        "always",
        "sempre",
        "ÓL-uêiz"
      ]
    ]
  },
  {
    "icon": "👩‍💼",
    "name": "Profissões",
    "phrases": [
      [
        "My sister is a nurse.",
        "Minha irmã é enfermeira."
      ],
      [
        "He works as a driver.",
        "Ele trabalha como motorista."
      ],
      [
        "I want to be an engineer.",
        "Quero ser engenheiro."
      ],
      [
        "I am a teacher.",
        "Eu sou professor(a)."
      ],
      [
        "What do you do?",
        "O que você faz?"
      ],
      [
        "She is a doctor.",
        "Ela é médica."
      ],
      [
        "I got a promotion.",
        "Fui promovido."
      ],
      [
        "She got a promotion and now she's the team leader.",
        "Ela foi promovida e agora é a líder da equipe."
      ],
      [
        "What's your job?",
        "Qual é seu emprego?"
      ],
      [
        "Where do you work?",
        "Onde você trabalha?"
      ],
      [
        "Do you like your job?",
        "Você gosta do seu emprego?"
      ],
      [
        "What are your career goals?",
        "Quais são seus objetivos profissionais?"
      ],
      [
        "I have a full-time job at a marketing company.",
        "Tenho um emprego de tempo integral em uma empresa de marketing."
      ],
      [
        "She works from home on Fridays.",
        "Ela trabalha de casa às sextas."
      ],
      [
        "He got a promotion last month.",
        "Ele foi promovido no mês passado."
      ]
    ],
    "words": [
      [
        "teacher",
        "professor",
        "TÍ-tchâr"
      ],
      [
        "doctor",
        "médico",
        "DÓK-târ"
      ],
      [
        "nurse",
        "enfermeiro",
        "NÂRS"
      ],
      [
        "driver",
        "motorista",
        "DRÁI-vâr"
      ],
      [
        "cook",
        "cozinheiro",
        "KUK"
      ],
      [
        "waiter",
        "garçom",
        "UÊI-târ"
      ],
      [
        "engineer",
        "engenheiro",
        "en-dji-NÍR"
      ],
      [
        "lawyer",
        "advogado",
        "LÓI-âr"
      ],
      [
        "designer",
        "designer",
        "di-ZÁI-nâr"
      ],
      [
        "dentist",
        "dentista",
        "DÉN-tist"
      ],
      [
        "manager",
        "gerente",
        "MÉ-ni-djâr"
      ],
      [
        "artist",
        "artista",
        "ÁR-tist"
      ]
    ]
  },
  {
    "icon": "🏙️",
    "name": "Cidade e lugares",
    "phrases": [
      [
        "The museum is near the park.",
        "O museu fica perto do parque."
      ],
      [
        "I live in a small city.",
        "Moro em uma cidade pequena."
      ],
      [
        "There's a bank near here.",
        "Tem um banco perto daqui."
      ],
      [
        "I'm going to the park.",
        "Vou ao parque."
      ],
      [
        "Thank you!",
        "Obrigado(a)!"
      ],
      [
        "Excuse me, where is the station?",
        "Com licença, onde é a estação?"
      ],
      [
        "Excuse me, where is the library?",
        "Com licença, onde fica a biblioteca?"
      ],
      [
        "It's next to the park.",
        "É ao lado do parque."
      ],
      [
        "How far is it?",
        "Qual é a distância?"
      ],
      [
        "How far is it to the lake?",
        "Qual é a distância até o lago?"
      ],
      [
        "How far is it from here to town?",
        "Qual é a distância daqui até a cidade?"
      ],
      [
        "It's three kilometers away.",
        "Fica a três quilômetros de distância."
      ],
      [
        "It isn't far from here.",
        "Não fica longe daqui."
      ],
      [
        "It's near the station.",
        "Fica perto da estação."
      ]
    ],
    "words": [
      [
        "bank",
        "banco",
        "BÉNK"
      ],
      [
        "hospital",
        "hospital",
        "HÁS-pi-tâl"
      ],
      [
        "school",
        "escola",
        "SKÚL"
      ],
      [
        "park",
        "parque",
        "PÁRK"
      ],
      [
        "market",
        "mercado",
        "MÁR-kât"
      ],
      [
        "cinema",
        "cinema",
        "SÍ-nâ-mâ"
      ],
      [
        "library",
        "biblioteca",
        "LÁI-bré-ri"
      ],
      [
        "museum",
        "museu",
        "miu-ZÍ-âm"
      ],
      [
        "station",
        "estação",
        "STÊI-shân"
      ],
      [
        "street",
        "rua",
        "STRÍT"
      ],
      [
        "church",
        "igreja",
        "TCHÂRTCH"
      ],
      [
        "mall",
        "shopping",
        "MÓL"
      ]
    ]
  },
  {
    "icon": "🧭",
    "name": "Direções",
    "phrases": [
      [
        "Turn right at the corner.",
        "Vire à direita na esquina."
      ],
      [
        "It's across the street.",
        "Fica do outro lado da rua."
      ],
      [
        "Turn left at the bank.",
        "Vire à esquerda no banco."
      ],
      [
        "How far is it?",
        "Qual é a distância?"
      ],
      [
        "How far is it to the lake?",
        "Qual é a distância até o lago?"
      ],
      [
        "How far is it from here to town?",
        "Qual é a distância daqui até a cidade?"
      ],
      [
        "It's three kilometers away.",
        "Fica a três quilômetros de distância."
      ],
      [
        "It isn't far from here.",
        "Não fica longe daqui."
      ],
      [
        "It's near the station.",
        "Fica perto da estação."
      ],
      [
        "Excuse me, where is the subway?",
        "Com licença, onde fica o metrô?"
      ],
      [
        "Is it far from here?",
        "É longe daqui?"
      ],
      [
        "How do I get there?",
        "Como eu chego lá?"
      ],
      [
        "Can you show me on the map?",
        "Pode me mostrar no mapa?"
      ],
      [
        "Go straight ahead.",
        "Siga em frente."
      ],
      [
        "It's next to the bank.",
        "Fica ao lado do banco."
      ],
      [
        "It's a five-minute walk.",
        "Fica a cinco minutos a pé."
      ],
      [
        "What time does it open?",
        "Que horas abre?"
      ],
      [
        "How much is the ticket?",
        "Quanto custa o ingresso?"
      ],
      [
        "Can you take a photo of us?",
        "Pode tirar uma foto da gente?"
      ],
      [
        "Is there a guided tour?",
        "Tem visita guiada?"
      ],
      [
        "Is it far?",
        "É longe?"
      ],
      [
        "Where is the bus stop?",
        "Onde é o ponto de ônibus?"
      ],
      [
        "How much is the fare?",
        "Quanto é a passagem?"
      ],
      [
        "Is there a subway station nearby?",
        "Tem estação de metrô perto?"
      ],
      [
        "Where is the nearest gas station?",
        "Onde é o posto de gasolina mais próximo?"
      ],
      [
        "One way or round trip?",
        "Só ida ou ida e volta?"
      ]
    ],
    "words": [
      [
        "left",
        "esquerda",
        "LÉFT"
      ],
      [
        "right",
        "direita",
        "RÁIT"
      ],
      [
        "straight",
        "reto",
        "STRÊIT"
      ],
      [
        "corner",
        "esquina",
        "CÓR-nâr"
      ],
      [
        "near",
        "perto",
        "NÍR"
      ],
      [
        "far",
        "longe",
        "FÁR"
      ],
      [
        "behind",
        "atrás",
        "bi-HÁIND"
      ],
      [
        "between",
        "entre",
        "bi-TUÍN"
      ],
      [
        "across",
        "do outro lado",
        "â-CRÓS"
      ],
      [
        "block",
        "quarteirão",
        "BLÁK"
      ],
      [
        "map",
        "mapa",
        "MÉP"
      ],
      [
        "north",
        "norte",
        "NÓRTH"
      ]
    ]
  },
  {
    "icon": "🚌",
    "name": "Transporte",
    "phrases": [
      [
        "I take the bus to work.",
        "Vou de ônibus ao trabalho."
      ],
      [
        "The train is late.",
        "O trem está atrasado."
      ],
      [
        "I go to work by train.",
        "Vou trabalhar de trem."
      ],
      [
        "She travels by plane.",
        "Ela viaja de avião."
      ],
      [
        "Take me to this address, please.",
        "Me leve a este endereço, por favor."
      ],
      [
        "How much is it to downtown?",
        "Quanto custa até o centro?"
      ],
      [
        "Can you stop here?",
        "Pode parar aqui?"
      ],
      [
        "Keep the change.",
        "Fique com o troco."
      ],
      [
        "One ticket, please.",
        "Uma passagem, por favor."
      ],
      [
        "Does this bus go downtown?",
        "Este ônibus vai ao centro?"
      ],
      [
        "Where do I get off?",
        "Onde eu desço?"
      ],
      [
        "Which line goes to the museum?",
        "Qual linha vai ao museu?"
      ],
      [
        "I'd like to rent a car.",
        "Eu gostaria de alugar um carro."
      ],
      [
        "Is insurance included?",
        "O seguro está incluso?"
      ],
      [
        "Where do I return the car?",
        "Onde devolvo o carro?"
      ],
      [
        "Here is my driver's license.",
        "Aqui está minha carteira de motorista."
      ],
      [
        "Is it far?",
        "É longe?"
      ],
      [
        "Where is the bus stop?",
        "Onde é o ponto de ônibus?"
      ],
      [
        "How much is the fare?",
        "Quanto é a passagem?"
      ],
      [
        "How far is it?",
        "A que distância fica?"
      ],
      [
        "Is there a subway station nearby?",
        "Tem estação de metrô perto?"
      ],
      [
        "Can you show me on the map?",
        "Pode me mostrar no mapa?"
      ],
      [
        "Where is the nearest gas station?",
        "Onde é o posto de gasolina mais próximo?"
      ],
      [
        "One way or round trip?",
        "Só ida ou ida e volta?"
      ]
    ],
    "words": [
      [
        "bus",
        "ônibus",
        "BÂS"
      ],
      [
        "car",
        "carro",
        "KÁR"
      ],
      [
        "train",
        "trem",
        "TRÊIN"
      ],
      [
        "plane",
        "avião",
        "PLÊIN"
      ],
      [
        "bike",
        "bicicleta",
        "BÁIK"
      ],
      [
        "taxi",
        "táxi",
        "TÉK-si"
      ],
      [
        "subway",
        "metrô",
        "SÂB-uêi"
      ],
      [
        "ticket",
        "passagem",
        "TÍ-kât"
      ],
      [
        "platform",
        "plataforma",
        "PLÉT-form"
      ],
      [
        "fare",
        "tarifa",
        "FÉR"
      ],
      [
        "driver",
        "motorista",
        "DRÁI-vâr"
      ],
      [
        "station",
        "estação",
        "STÊI-shân"
      ]
    ]
  },
  {
    "icon": "✈️",
    "name": "Aeroporto",
    "phrases": [
      [
        "Where is the check-in?",
        "Onde é o check-in?"
      ],
      [
        "I have one bag to check",
        "Tenho uma mala para despachar"
      ],
      [
        "Where is gate 5?",
        "Onde é o portão 5?"
      ],
      [
        "Is the flight on time?",
        "O voo está no horário?"
      ],
      [
        "My flight is delayed",
        "Meu voo atrasou"
      ],
      [
        "Where is baggage claim?",
        "Onde é a esteira de bagagem?"
      ],
      [
        "I'm here on vacation",
        "Estou de férias"
      ],
      [
        "Do I need a visa?",
        "Preciso de visto?"
      ],
      [
        "Where can I exchange money?",
        "Onde troco dinheiro?"
      ],
      [
        "Have a good flight",
        "Boa viagem"
      ],
      [
        "Is there a lounge?",
        "Tem sala VIP?"
      ],
      [
        "My bag is missing",
        "Minha mala desapareceu"
      ],
      [
        "Is this a direct flight?",
        "É um voo direto?"
      ],
      [
        "I need to declare this",
        "Preciso declarar isto"
      ],
      [
        "Where is customs?",
        "Onde é a alfândega?"
      ],
      [
        "My passport is here",
        "Meu passaporte está aqui"
      ],
      [
        "The flight was canceled",
        "O voo foi cancelado"
      ],
      [
        "I have a connecting flight",
        "Tenho um voo de conexão"
      ],
      [
        "Where is the nearest restroom?",
        "Onde é o banheiro mais próximo?"
      ],
      [
        "Boarding starts at 10",
        "O embarque começa às 10h"
      ],
      [
        "Here is my passport.",
        "Aqui está meu passaporte."
      ],
      [
        "I have one suitcase.",
        "Tenho uma mala."
      ],
      [
        "Window seat, please.",
        "Assento na janela, por favor."
      ],
      [
        "Where is gate 12?",
        "Onde fica o portão 12?"
      ],
      [
        "What time is boarding?",
        "Que horas é o embarque?"
      ],
      [
        "Is this the line for boarding?",
        "Esta é a fila do embarque?"
      ],
      [
        "Water, please.",
        "Água, por favor."
      ],
      [
        "Can I change seats?",
        "Posso trocar de assento?"
      ],
      [
        "Excuse me, that's my seat.",
        "Com licença, esse é meu assento."
      ],
      [
        "Can I have a blanket?",
        "Pode me dar um cobertor?"
      ],
      [
        "I'll stay for ten days.",
        "Vou ficar dez dias."
      ],
      [
        "I'm staying at a hotel.",
        "Vou ficar em um hotel."
      ],
      [
        "This is my return ticket.",
        "Esta é minha passagem de volta."
      ],
      [
        "I have nothing to declare.",
        "Não tenho nada a declarar."
      ],
      [
        "These are personal items.",
        "São itens pessoais."
      ],
      [
        "It's a gift.",
        "É um presente."
      ],
      [
        "Do I need to open my bag?",
        "Preciso abrir minha mala?"
      ],
      [
        "My luggage is lost.",
        "Minha bagagem foi extraviada."
      ],
      [
        "This is my baggage claim.",
        "Este é meu comprovante de bagagem."
      ],
      [
        "Where is the baggage claim?",
        "Onde fica a esteira de bagagem?"
      ],
      [
        "My suitcase is damaged.",
        "Minha mala está danificada."
      ],
      [
        "Can I get a taxi to the airport?",
        "Pode chamar um táxi para o aeroporto?"
      ],
      [
        "What time should I leave?",
        "Que horas devo sair?"
      ],
      [
        "Thank you for everything.",
        "Obrigado(a) por tudo."
      ],
      [
        "I left something in the room.",
        "Esqueci algo no quarto."
      ],
      [
        "Where do I check in for this flight?",
        "Onde faço o check-in deste voo?"
      ],
      [
        "How many bags can I check?",
        "Quantas malas posso despachar?"
      ],
      [
        "Is my bag overweight?",
        "Minha mala está acima do peso?"
      ],
      [
        "Where is duty free?",
        "Onde fica o free shop?"
      ],
      [
        "Can you help me?",
        "Pode me ajudar?"
      ],
      [
        "How much is it?",
        "Quanto custa?"
      ],
      [
        "boarding pass",
        "cartão de embarque"
      ],
      [
        "check in",
        "fazer check-in"
      ],
      [
        "Where is my seat?",
        "Onde é o meu assento?"
      ],
      [
        "Can I have a window seat?",
        "Posso ter um assento na janela?"
      ],
      [
        "What time do we board?",
        "A que horas vamos embarcar?"
      ]
    ],
    "words": [
      [
        "airport",
        "aeroporto",
        "ÉR-port"
      ],
      [
        "flight",
        "voo",
        "FLÁIT"
      ],
      [
        "gate",
        "portão",
        "GÊIT"
      ],
      [
        "passport",
        "passaporte",
        "PÉS-port"
      ],
      [
        "luggage",
        "bagagem",
        "LÂ-gidj"
      ],
      [
        "suitcase",
        "mala",
        "SÚT-keis"
      ],
      [
        "boarding",
        "embarque",
        "BÓR-din"
      ],
      [
        "seat",
        "assento",
        "SÍT"
      ],
      [
        "window",
        "janela",
        "UÍN-dou"
      ],
      [
        "customs",
        "alfândega",
        "CÂS-tâmz"
      ],
      [
        "delay",
        "atraso",
        "di-LÊI"
      ],
      [
        "arrival",
        "chegada",
        "â-RÁI-vâl"
      ]
    ]
  },
  {
    "icon": "🏨",
    "name": "Hotel",
    "phrases": [
      [
        "I have a reservation",
        "Tenho uma reserva"
      ],
      [
        "I'd like to check in",
        "Gostaria de fazer o check-in"
      ],
      [
        "Is breakfast included?",
        "O café está incluso?"
      ],
      [
        "What time is checkout?",
        "A que horas é o checkout?"
      ],
      [
        "Can I have the Wi-Fi password?",
        "Qual é a senha do Wi-Fi?"
      ],
      [
        "The room is too noisy",
        "O quarto é barulhento"
      ],
      [
        "Could I have a wake-up call?",
        "Pode me acordar às…?"
      ],
      [
        "Is there room service?",
        "Tem serviço de quarto?"
      ],
      [
        "Can I leave my luggage?",
        "Posso deixar minha mala?"
      ],
      [
        "Thank you for your stay",
        "Obrigado pela estadia"
      ],
      [
        "I'd like a single room",
        "Gostaria de um quarto de solteiro"
      ],
      [
        "What floor is the room on?",
        "Em que andar é o quarto?"
      ],
      [
        "The air conditioning doesn't work",
        "O ar condicionado não funciona"
      ],
      [
        "Can I extend my stay?",
        "Posso estender minha estadia?"
      ],
      [
        "Where is the elevator?",
        "Onde é o elevador?"
      ],
      [
        "I need extra towels",
        "Preciso de toalhas extras"
      ],
      [
        "Is there a pool?",
        "Tem piscina?"
      ],
      [
        "I'd like to check out",
        "Gostaria de fazer o checkout"
      ],
      [
        "The bed is uncomfortable",
        "A cama é desconfortável"
      ],
      [
        "Can I have a room with a view?",
        "Posso ter um quarto com vista?"
      ],
      [
        "What time is check-out?",
        "Que horas é o check-out?"
      ],
      [
        "The air conditioning isn't working.",
        "O ar-condicionado não está funcionando."
      ],
      [
        "Can I have more towels?",
        "Pode trazer mais toalhas?"
      ],
      [
        "What's the Wi-Fi password?",
        "Qual é a senha do Wi-Fi?"
      ],
      [
        "The room is too cold.",
        "O quarto está muito frio."
      ],
      [
        "Can I leave my bags here?",
        "Posso deixar minhas malas aqui?"
      ],
      [
        "Can I have the receipt?",
        "Pode me dar o recibo?"
      ],
      [
        "Can I have a late check-out?",
        "Posso fazer check-out mais tarde?"
      ],
      [
        "check in",
        "registrar-se"
      ],
      [
        "check out",
        "deixar o quarto"
      ],
      [
        "book a room",
        "reservar um quarto"
      ],
      [
        "single room",
        "quarto de solteiro"
      ],
      [
        "double room",
        "quarto de casal"
      ],
      [
        "What time is check-in?",
        "Que horas é o check-in?"
      ],
      [
        "Do you have free Wi-Fi?",
        "Vocês têm Wi-Fi gratuito?"
      ],
      [
        "Welcome! May I have your name, please?",
        "Bem-vindo! Qual é seu nome, por favor?"
      ],
      [
        "Sure. It's Ana Silva.",
        "Claro. É Ana Silva."
      ],
      [
        "Thank you, Ms. Silva. Here is your key.",
        "Obrigada, senhora Silva. Aqui está sua chave."
      ]
    ],
    "words": [
      [
        "hotel",
        "hotel",
        "hou-TÉL"
      ],
      [
        "reservation",
        "reserva",
        "re-zâr-VÊI-shân"
      ],
      [
        "room",
        "quarto",
        "RÚM"
      ],
      [
        "key",
        "chave",
        "KÍ"
      ],
      [
        "reception",
        "recepção",
        "ri-SÉP-shân"
      ],
      [
        "towel",
        "toalha",
        "TÁU-âl"
      ],
      [
        "breakfast",
        "café da manhã",
        "BRÉK-fâst"
      ],
      [
        "elevator",
        "elevador",
        "É-lâ-vêi-târ"
      ],
      [
        "pool",
        "piscina",
        "PÚL"
      ],
      [
        "bed",
        "cama",
        "BÉD"
      ],
      [
        "receipt",
        "recibo",
        "ri-SÍT"
      ],
      [
        "floor",
        "andar",
        "FLÓR"
      ]
    ]
  },
  {
    "icon": "🍴",
    "name": "Restaurante",
    "phrases": [
      [
        "A table for two, please",
        "Uma mesa para dois, por favor"
      ],
      [
        "Can I see the menu?",
        "Posso ver o cardápio?"
      ],
      [
        "What do you recommend?",
        "O que você recomenda?"
      ],
      [
        "I'll have the same",
        "Vou querer o mesmo"
      ],
      [
        "Can I have the bill?",
        "A conta, por favor"
      ],
      [
        "Is service included?",
        "O serviço está incluso?"
      ],
      [
        "A coffee, please",
        "Um café, por favor"
      ],
      [
        "No sugar, thanks",
        "Sem açúcar, obrigado"
      ],
      [
        "It was delicious",
        "Estava delicioso"
      ],
      [
        "A glass of water, please",
        "Um copo de água, por favor"
      ],
      [
        "I'm vegetarian",
        "Sou vegetariano"
      ],
      [
        "Is there a special today?",
        "Tem algum prato especial hoje?"
      ],
      [
        "To go, please",
        "Para viagem, por favor"
      ],
      [
        "This is too salty",
        "Está muito salgado"
      ],
      [
        "Can I get some napkins?",
        "Pode trazer guardanapos?"
      ],
      [
        "The food is excellent",
        "A comida está excelente"
      ],
      [
        "Can we split the bill?",
        "Podemos dividir a conta?"
      ],
      [
        "I'd like a dessert",
        "Eu gostaria de uma sobremesa"
      ],
      [
        "Keep the change",
        "Fique com o troco"
      ],
      [
        "Do you have a reservation?",
        "Vocês têm reserva?"
      ],
      [
        "Can I see the menu, please?",
        "Posso ver o cardápio, por favor?"
      ],
      [
        "We'll sit outside.",
        "Vamos sentar do lado de fora."
      ],
      [
        "I'll have the chicken.",
        "Vou querer o frango."
      ],
      [
        "Do you have vegetarian options?",
        "Vocês têm opções vegetarianas?"
      ],
      [
        "No onions, please.",
        "Sem cebola, por favor."
      ],
      [
        "The check, please.",
        "A conta, por favor."
      ],
      [
        "Can I pay by card?",
        "Posso pagar no cartão?"
      ],
      [
        "Is the tip included?",
        "A gorjeta está inclusa?"
      ],
      [
        "We'll split the bill.",
        "Vamos dividir a conta."
      ],
      [
        "I'd like a salad.",
        "Eu queria uma salada."
      ],
      [
        "Can I have the menu?",
        "Pode me trazer o cardápio?"
      ],
      [
        "main course",
        "prato principal"
      ],
      [
        "The bill, please.",
        "A conta, por favor."
      ],
      [
        "It's delicious!",
        "Está delicioso!"
      ],
      [
        "Are you ready to order?",
        "Está pronto para pedir?"
      ],
      [
        "Yes, I'd like the chicken, please.",
        "Sim, eu queria o frango, por favor."
      ],
      [
        "the check",
        "a conta (EUA)"
      ]
    ],
    "words": [
      [
        "menu",
        "cardápio",
        "MÉN-iu"
      ],
      [
        "table",
        "mesa",
        "TÊI-bâl"
      ],
      [
        "waiter",
        "garçom",
        "UÊI-târ"
      ],
      [
        "bill",
        "conta",
        "BÍL"
      ],
      [
        "check",
        "conta",
        "TCHÉK"
      ],
      [
        "tip",
        "gorjeta",
        "TÍP"
      ],
      [
        "starter",
        "entrada",
        "STÁR-târ"
      ],
      [
        "dessert",
        "sobremesa",
        "di-ZÂRT"
      ],
      [
        "steak",
        "bife",
        "STÊIK"
      ],
      [
        "salad",
        "salada",
        "SÉ-lâd"
      ],
      [
        "napkin",
        "guardanapo",
        "NÉP-kin"
      ],
      [
        "order",
        "pedido",
        "ÓR-dâr"
      ]
    ]
  },
  {
    "icon": "🛍️",
    "name": "Compras",
    "phrases": [
      [
        "How much is this?",
        "Quanto custa isto?"
      ],
      [
        "Do you have this in blue?",
        "Tem em azul?"
      ],
      [
        "Can I try it on?",
        "Posso experimentar?"
      ],
      [
        "What size is it?",
        "Qual é o tamanho?"
      ],
      [
        "It's too expensive",
        "Está muito caro"
      ],
      [
        "Do you take cards?",
        "Aceita cartão?"
      ],
      [
        "I'm just looking",
        "Só estou olhando"
      ],
      [
        "I'll take it",
        "Vou levar"
      ],
      [
        "Can I get a discount?",
        "Tem desconto?"
      ],
      [
        "Where is the fitting room?",
        "Onde é o provador?"
      ],
      [
        "I need a smaller size",
        "Preciso de um tamanho menor"
      ],
      [
        "Is this on sale?",
        "Está em promoção?"
      ],
      [
        "Can I pay in cash?",
        "Posso pagar em dinheiro?"
      ],
      [
        "I'd like to return this",
        "Gostaria de devolver isto"
      ],
      [
        "Where is the checkout?",
        "Onde é o caixa?"
      ],
      [
        "Do you have a receipt?",
        "Tem nota fiscal?"
      ],
      [
        "I'm looking for a gift",
        "Estou procurando um presente"
      ],
      [
        "Can you gift wrap it?",
        "Pode embrulhar para presente?"
      ],
      [
        "What colors are available?",
        "Quais cores estão disponíveis?"
      ],
      [
        "It's a great deal",
        "É um ótimo negócio"
      ],
      [
        "How much is it?",
        "Quanto custa?"
      ],
      [
        "Do you have a bigger size?",
        "Tem um tamanho maior?"
      ],
      [
        "I'm just looking, thanks.",
        "Só estou olhando, obrigado(a)."
      ],
      [
        "Do you accept credit card?",
        "Aceita cartão de crédito?"
      ],
      [
        "Can I have a bag?",
        "Pode me dar uma sacola?"
      ],
      [
        "Where is the water?",
        "Onde fica a água?"
      ],
      [
        "How much is this per kilo?",
        "Quanto custa por quilo?"
      ],
      [
        "Do you have a shopping bag?",
        "Vocês têm sacola?"
      ],
      [
        "Cash or card?",
        "Dinheiro ou cartão?"
      ],
      [
        "try on",
        "experimentar"
      ],
      [
        "look for",
        "procurar"
      ],
      [
        "I'm looking for a shirt.",
        "Procuro uma camisa."
      ],
      [
        "Good morning! Can I help you?",
        "Bom dia! Posso ajudar?"
      ],
      [
        "What size are you?",
        "Qual é o seu tamanho?"
      ],
      [
        "The fitting room is over there.",
        "O provador fica ali."
      ],
      [
        "It's $25.",
        "São 25 dólares."
      ],
      [
        "Card, please.",
        "Cartão, por favor."
      ],
      [
        "Here you are. Thank you!",
        "Aqui está. Obrigado!"
      ],
      [
        "How much does it cost?",
        "Quanto custa?"
      ],
      [
        "It's ten dollars.",
        "São dez dólares."
      ],
      [
        "credit card",
        "cartão de crédito"
      ]
    ],
    "words": [
      [
        "price",
        "preço",
        "PRÁIS"
      ],
      [
        "size",
        "tamanho",
        "SÁIZ"
      ],
      [
        "cash",
        "dinheiro",
        "KÉSH"
      ],
      [
        "card",
        "cartão",
        "KÁRD"
      ],
      [
        "change",
        "troco",
        "TCHÊINDJ"
      ],
      [
        "discount",
        "desconto",
        "DÍS-kaunt"
      ],
      [
        "receipt",
        "recibo",
        "ri-SÍT"
      ],
      [
        "shop",
        "loja",
        "SHÁP"
      ],
      [
        "bag",
        "sacola",
        "BÉG"
      ],
      [
        "gift",
        "presente",
        "GÍFT"
      ],
      [
        "cheap",
        "barato",
        "TCHÍP"
      ],
      [
        "expensive",
        "caro",
        "ik-SPÉN-siv"
      ]
    ]
  },
  {
    "icon": "🩺",
    "name": "Saúde",
    "phrases": [
      [
        "I need help!",
        "Preciso de ajuda!"
      ],
      [
        "Call an ambulance",
        "Chame uma ambulância"
      ],
      [
        "I don't feel well",
        "Não me sinto bem"
      ],
      [
        "I have a headache",
        "Estou com dor de cabeça"
      ],
      [
        "Where is the hospital?",
        "Onde é o hospital?"
      ],
      [
        "I need a doctor",
        "Preciso de um médico"
      ],
      [
        "It hurts here",
        "Dói aqui"
      ],
      [
        "Call the police",
        "Chame a polícia"
      ],
      [
        "I lost my passport",
        "Perdi meu passaporte"
      ],
      [
        "I have a stomachache",
        "Estou com dor de estômago"
      ],
      [
        "Where is the pharmacy?",
        "Onde é a farmácia?"
      ],
      [
        "I'm dizzy",
        "Estou tonto"
      ],
      [
        "I fell down",
        "Eu caí"
      ],
      [
        "I need medicine",
        "Preciso de remédio"
      ],
      [
        "Is there a fire?",
        "Tem incêndio?"
      ],
      [
        "Be careful!",
        "Tenha cuidado!"
      ],
      [
        "I cut my finger",
        "Cortei meu dedo"
      ],
      [
        "I have a fever",
        "Estou com febre"
      ],
      [
        "Everything is fine",
        "Está tudo bem"
      ],
      [
        "I need something for a headache.",
        "Preciso de algo para dor de cabeça."
      ],
      [
        "Do you have painkillers?",
        "Vocês têm analgésicos?"
      ],
      [
        "I'm allergic to penicillin.",
        "Sou alérgico(a) a penicilina."
      ],
      [
        "Do I need a prescription?",
        "Preciso de receita?"
      ],
      [
        "I have travel insurance.",
        "Tenho seguro viagem."
      ],
      [
        "Where is the Brazilian embassy?",
        "Onde fica a embaixada brasileira?"
      ],
      [
        "sore throat",
        "dor de garganta"
      ]
    ],
    "words": [
      [
        "headache",
        "dor de cabeça",
        "HÉD-eik"
      ],
      [
        "fever",
        "febre",
        "FÍ-vâr"
      ],
      [
        "cough",
        "tosse",
        "CÓF"
      ],
      [
        "doctor",
        "médico",
        "DÓK-târ"
      ],
      [
        "medicine",
        "remédio",
        "MÉ-dâ-sân"
      ],
      [
        "pill",
        "comprimido",
        "PÍL"
      ],
      [
        "prescription",
        "receita médica",
        "pri-SCRÍP-shân"
      ],
      [
        "pain",
        "dor",
        "PÊIN"
      ],
      [
        "allergy",
        "alergia",
        "É-lâr-dji"
      ],
      [
        "pharmacy",
        "farmácia",
        "FÁR-mâ-si"
      ],
      [
        "hospital",
        "hospital",
        "HÁS-pi-tâl"
      ],
      [
        "ambulance",
        "ambulância",
        "ÉM-biu-lâns"
      ]
    ]
  },
  {
    "icon": "❤️",
    "name": "Sentimentos",
    "phrases": [
      [
        "I feel calm today.",
        "Estou tranquilo hoje."
      ],
      [
        "I'm proud of you.",
        "Tenho orgulho de você."
      ],
      [
        "Don't be nervous.",
        "Não fique nervoso."
      ],
      [
        "How do you feel?",
        "Como você se sente?"
      ],
      [
        "I am happy.",
        "Estou feliz."
      ],
      [
        "She is tired.",
        "Ela está cansada."
      ],
      [
        "Are you nervous?",
        "Você está nervoso?"
      ],
      [
        "This lesson is interesting.",
        "Esta lição é interessante."
      ],
      [
        "I am interested in art.",
        "Tenho interesse por arte."
      ],
      [
        "The movie is boring.",
        "O filme é entediante."
      ],
      [
        "It's so hot!",
        "Está tão quente!"
      ],
      [
        "It's such a nice day!",
        "É um dia tão bom!"
      ],
      [
        "It's too expensive.",
        "É caro demais."
      ],
      [
        "It was such a good movie!",
        "Foi um filme tão bom!"
      ]
    ],
    "words": [
      [
        "happy",
        "feliz",
        "HÉ-pi"
      ],
      [
        "sad",
        "triste",
        "SÉD"
      ],
      [
        "angry",
        "bravo",
        "ÉN-gri"
      ],
      [
        "tired",
        "cansado",
        "TÁI-ârd"
      ],
      [
        "scared",
        "assustado",
        "SKÉRD"
      ],
      [
        "excited",
        "animado",
        "ik-SÁI-tid"
      ],
      [
        "bored",
        "entediado",
        "BÓRD"
      ],
      [
        "nervous",
        "nervoso",
        "NÂR-vâs"
      ],
      [
        "worried",
        "preocupado",
        "UÂ-rid"
      ],
      [
        "calm",
        "calmo",
        "KÁM"
      ],
      [
        "proud",
        "orgulhoso",
        "PRÁUD"
      ],
      [
        "lonely",
        "solitário",
        "LÔUN-li"
      ]
    ]
  },
  {
    "icon": "💼",
    "name": "Trabalho",
    "phrases": [
      [
        "I got a promotion.",
        "Fui promovido."
      ],
      [
        "She got a promotion and now she's the team leader.",
        "Ela foi promovida e agora é a líder da equipe."
      ],
      [
        "What's your job?",
        "Qual é seu emprego?"
      ],
      [
        "Where do you work?",
        "Onde você trabalha?"
      ],
      [
        "Do you like your job?",
        "Você gosta do seu emprego?"
      ],
      [
        "What are your career goals?",
        "Quais são seus objetivos profissionais?"
      ],
      [
        "I have a full-time job at a marketing company.",
        "Tenho um emprego de tempo integral em uma empresa de marketing."
      ],
      [
        "She works from home on Fridays.",
        "Ela trabalha de casa às sextas."
      ],
      [
        "He got a promotion last month.",
        "Ele foi promovido no mês passado."
      ],
      [
        "Can you send me the file?",
        "Pode me enviar o arquivo?"
      ],
      [
        "Can we reschedule?",
        "Podemos remarcar?"
      ],
      [
        "Can I leave a message?",
        "Posso deixar um recado?"
      ],
      [
        "Who is calling?",
        "Quem está ligando?"
      ],
      [
        "Can you email me?",
        "Pode me enviar um e-mail?"
      ],
      [
        "Can you clarify?",
        "Pode esclarecer?"
      ],
      [
        "Great job!",
        "Bom trabalho!"
      ],
      [
        "Can everyone see my screen?",
        "Todos veem minha tela?"
      ],
      [
        "Let's start the meeting.",
        "Vamos iniciar a reunião."
      ],
      [
        "Can you share your screen?",
        "Você pode compartilhar sua tela?"
      ],
      [
        "I'll send the link in the chat.",
        "Vou enviar o link no chat."
      ],
      [
        "Let's follow up on the deadline.",
        "Vamos acompanhar o prazo."
      ],
      [
        "We had a video call this morning to discuss the project workflow.",
        "Tivemos uma videochamada hoje de manhã para discutir o fluxo de trabalho do projeto."
      ],
      [
        "I shared my screen to show the timeline and the team agreed on a new deadline.",
        "Compartilhei minha tela para mostrar o cronograma e a equipe concordou com um novo prazo."
      ],
      [
        "We'll follow up on Slack and update the tasks on Trello.",
        "Vamos acompanhar pelo Slack e atualizar as tarefas no Trello."
      ],
      [
        "May I add something?",
        "Posso acrescentar algo?"
      ],
      [
        "Could you clarify?",
        "Poderia esclarecer?"
      ],
      [
        "Let's move on to the next topic.",
        "Vamos passar ao próximo assunto."
      ],
      [
        "Could you clarify that point?",
        "Você poderia esclarecer esse ponto?"
      ]
    ],
    "words": [
      [
        "job",
        "emprego",
        "DJÁB"
      ],
      [
        "career",
        "carreira",
        "kâ-RÍR"
      ],
      [
        "salary",
        "salário",
        "SÉ-lâ-ri"
      ],
      [
        "boss",
        "chefe",
        "BÓS"
      ],
      [
        "colleague",
        "colega",
        "CÁ-lig"
      ],
      [
        "office",
        "escritório",
        "Ó-fis"
      ],
      [
        "meeting",
        "reunião",
        "MÍ-tin"
      ],
      [
        "deadline",
        "prazo",
        "DÉD-lain"
      ],
      [
        "project",
        "projeto",
        "PRÁ-djekt"
      ],
      [
        "team",
        "equipe",
        "TÍM"
      ],
      [
        "task",
        "tarefa",
        "TÉSK"
      ],
      [
        "promotion",
        "promoção",
        "prâ-MÔU-shân"
      ]
    ]
  },
  {
    "icon": "⚡",
    "name": "Verbos do dia a dia",
    "phrases": [
      [
        "I read every day.",
        "Leio todos os dias."
      ],
      [
        "We eat dinner together.",
        "Jantamos juntos."
      ],
      [
        "She studies English.",
        "Ela estuda inglês."
      ],
      [
        "He watches the news.",
        "Ele assiste ao jornal."
      ],
      [
        "My cat sleeps a lot.",
        "Meu gato dorme muito."
      ],
      [
        "She has two brothers.",
        "Ela tem dois irmãos."
      ],
      [
        "I want a new phone.",
        "Eu quero um celular novo."
      ],
      [
        "I need water.",
        "Eu preciso de água."
      ],
      [
        "I want to travel.",
        "Eu quero viajar."
      ],
      [
        "I need to study.",
        "Eu preciso estudar."
      ],
      [
        "What do you want?",
        "O que você quer?"
      ],
      [
        "I need help.",
        "Eu preciso de ajuda."
      ],
      [
        "She wants to sleep.",
        "Ela quer dormir."
      ],
      [
        "I need to go now.",
        "Eu preciso ir agora."
      ],
      [
        "I can ride a bike.",
        "Eu sei andar de bicicleta."
      ],
      [
        "Can you cook?",
        "Você sabe cozinhar?"
      ],
      [
        "He can draw very well.",
        "Ele desenha muito bem."
      ],
      [
        "My son can swim, but he can't dive.",
        "Meu filho sabe nadar, mas não sabe mergulhar."
      ],
      [
        "Can I borrow your camera?",
        "Posso pegar sua câmera emprestada?"
      ],
      [
        "Can you lend me your camera?",
        "Você pode me emprestar sua câmera?"
      ],
      [
        "I borrowed a bike from Ana.",
        "Peguei uma bicicleta emprestada da Ana."
      ],
      [
        "Leo lent his bike to me.",
        "Leo me emprestou a bicicleta dele."
      ],
      [
        "She lent me a book yesterday.",
        "Ela me emprestou um livro ontem."
      ],
      [
        "Bring it here.",
        "Traga isso aqui."
      ],
      [
        "Take it there.",
        "Leve isso até lá."
      ],
      [
        "Can you bring me some water?",
        "Você pode trazer um pouco de água para mim?"
      ],
      [
        "Take your umbrella with you.",
        "Leve seu guarda-chuva com você."
      ],
      [
        "I brought my bag.",
        "Eu trouxe minha bolsa."
      ]
    ],
    "words": [
      [
        "work",
        "trabalhar",
        "UÂRK"
      ],
      [
        "play",
        "jogar",
        "PLÊI"
      ],
      [
        "read",
        "ler",
        "RÍD"
      ],
      [
        "write",
        "escrever",
        "RÁIT"
      ],
      [
        "go",
        "ir",
        "GÔU"
      ],
      [
        "come",
        "vir",
        "KÂM"
      ],
      [
        "eat",
        "comer",
        "ÍT"
      ],
      [
        "drink",
        "beber",
        "DRÍNK"
      ],
      [
        "sleep",
        "dormir",
        "SLÍP"
      ],
      [
        "buy",
        "comprar",
        "BÁI"
      ],
      [
        "make",
        "fazer",
        "MÊIK"
      ],
      [
        "take",
        "pegar",
        "TÊIK"
      ],
      [
        "help",
        "ajudar",
        "HÉLP"
      ],
      [
        "learn",
        "aprender",
        "LÂRN"
      ]
    ]
  },
  {
    "icon": "🕰️",
    "name": "Verbos do passado",
    "phrases": [
      [
        "I was tired.",
        "Eu estava cansado."
      ],
      [
        "They were at home.",
        "Eles estavam em casa."
      ],
      [
        "She was happy.",
        "Ela estava feliz."
      ],
      [
        "We were late.",
        "Estávamos atrasados."
      ],
      [
        "I worked yesterday.",
        "Trabalhei ontem."
      ],
      [
        "She played tennis.",
        "Ela jogou tênis."
      ],
      [
        "I went home.",
        "Fui pra casa."
      ],
      [
        "He had lunch.",
        "Ele almoçou."
      ],
      [
        "Did you go?",
        "Você foi?"
      ],
      [
        "I didn't see him.",
        "Não o vi."
      ],
      [
        "She didn't call.",
        "Ela não ligou."
      ],
      [
        "Yes, I did.",
        "Sim."
      ],
      [
        "He worked.",
        "Ele trabalhou."
      ],
      [
        "He didn't work.",
        "Ele não trabalhou."
      ],
      [
        "Where did you go?",
        "Onde você foi?"
      ],
      [
        "Was it good?",
        "Foi bom?"
      ],
      [
        "What did you eat?",
        "O que você comeu?"
      ],
      [
        "When did they arrive?",
        "Quando eles chegaram?"
      ],
      [
        "You saw the movie.",
        "Você viu o filme."
      ],
      [
        "Did you see the movie?",
        "Você viu o filme?"
      ],
      [
        "I didn't go.",
        "Eu não fui."
      ],
      [
        "I saw her two days ago.",
        "Eu a vi dois dias atrás."
      ],
      [
        "We went to Rio last year.",
        "Fomos ao Rio no ano passado."
      ],
      [
        "Did you call me?",
        "Você me ligou?"
      ],
      [
        "Yesterday I bought a new phone.",
        "Ontem eu comprei um celular novo."
      ],
      [
        "I saw it yesterday.",
        "Eu vi ontem."
      ],
      [
        "I have seen it.",
        "Eu já vi."
      ],
      [
        "I lost my keys yesterday.",
        "Perdi minhas chaves ontem."
      ],
      [
        "I have lost my keys!",
        "Perdi minhas chaves!"
      ],
      [
        "She went to Paris in 2019.",
        "Ela foi a Paris em 2019."
      ],
      [
        "I have visited Rome.",
        "Eu já visitei Roma."
      ],
      [
        "I went there in 2018.",
        "Fui lá em 2018."
      ]
    ],
    "words": [
      [
        "went",
        "foi",
        "UÉNT"
      ],
      [
        "had",
        "teve",
        "HÉD"
      ],
      [
        "did",
        "fez",
        "DÍD"
      ],
      [
        "saw",
        "viu",
        "SÓ"
      ],
      [
        "got",
        "pegou",
        "GÁT"
      ],
      [
        "made",
        "fez",
        "MÊID"
      ],
      [
        "ate",
        "comeu",
        "ÊIT"
      ],
      [
        "said",
        "disse",
        "SÉD"
      ],
      [
        "came",
        "veio",
        "KÊIM"
      ],
      [
        "worked",
        "trabalhou",
        "UÂRKT"
      ],
      [
        "played",
        "jogou",
        "PLÊID"
      ],
      [
        "studied",
        "estudou",
        "STÂ-did"
      ],
      [
        "was",
        "era, estava",
        "UÂZ"
      ],
      [
        "were",
        "eram, estavam",
        "UÂR"
      ]
    ]
  },
  {
    "icon": "✨",
    "name": "Adjetivos",
    "phrases": [
      [
        "The room is clean.",
        "O quarto está limpo."
      ],
      [
        "This test is difficult.",
        "Esta prova é difícil."
      ],
      [
        "The bag is blue.",
        "A mochila é azul."
      ],
      [
        "The house is small.",
        "A casa é pequena."
      ],
      [
        "He is funny.",
        "Ele é engraçado."
      ],
      [
        "She is clever.",
        "Ela é inteligente."
      ],
      [
        "He is brave.",
        "Ele é corajoso."
      ],
      [
        "She is famous.",
        "Ela é famosa."
      ],
      [
        "I'm busy.",
        "Estou ocupado."
      ],
      [
        "The movie is boring.",
        "O filme é chato."
      ],
      [
        "Ana is taller than Leo.",
        "Ana é mais alta que Leo."
      ],
      [
        "This book is more interesting.",
        "Este livro é mais interessante."
      ],
      [
        "My car is faster than yours.",
        "Meu carro é mais rápido que o seu."
      ],
      [
        "My bike is faster than yours.",
        "Minha bicicleta é mais rápida que a sua."
      ],
      [
        "My brother is taller than me.",
        "Meu irmão é mais alto que eu."
      ],
      [
        "This phone is more expensive.",
        "Este celular é mais caro."
      ],
      [
        "Today is better than yesterday.",
        "Hoje está melhor que ontem."
      ],
      [
        "A car is faster than a bike.",
        "Um carro é mais rápido que uma bicicleta."
      ],
      [
        "She is the best student.",
        "Ela é a melhor aluna."
      ],
      [
        "It's the most famous city.",
        "É a cidade mais famosa."
      ],
      [
        "That was the worst day.",
        "Aquele foi o pior dia."
      ],
      [
        "Mount Everest is the highest mountain in the world.",
        "O Everest é a montanha mais alta do mundo."
      ]
    ],
    "words": [
      [
        "big",
        "grande",
        "BÍG"
      ],
      [
        "small",
        "pequeno",
        "SMÓL"
      ],
      [
        "new",
        "novo",
        "NÚ"
      ],
      [
        "old",
        "velho",
        "ÔULD"
      ],
      [
        "clean",
        "limpo",
        "CLÍN"
      ],
      [
        "dirty",
        "sujo",
        "DÂR-ti"
      ],
      [
        "easy",
        "fácil",
        "Í-zi"
      ],
      [
        "difficult",
        "difícil",
        "DÍ-fi-kâlt"
      ],
      [
        "strong",
        "forte",
        "STRÓNG"
      ],
      [
        "weak",
        "fraco",
        "UÍK"
      ],
      [
        "funny",
        "engraçado",
        "FÂ-ni"
      ],
      [
        "beautiful",
        "bonito",
        "BIÚ-tâ-fâl"
      ]
    ]
  },
  {
    "icon": "❓",
    "name": "Palavras de perguntas",
    "phrases": [
      [
        "What is your name?",
        "Qual é seu nome?"
      ],
      [
        "Who is calling?",
        "Quem está ligando?"
      ],
      [
        "Which one is yours?",
        "Qual é o seu?"
      ],
      [
        "Whose bag is this?",
        "De quem é esta bolsa?"
      ],
      [
        "What is this?",
        "O que é isto?"
      ],
      [
        "Who is she?",
        "Quem é ela?"
      ],
      [
        "Where is my bag?",
        "Onde está minha bolsa?"
      ],
      [
        "When is your birthday?",
        "Quando é seu aniversário?"
      ],
      [
        "Why are you happy?",
        "Por que você está feliz?"
      ],
      [
        "How is your day?",
        "Como está seu dia?"
      ],
      [
        "How much is it?",
        "Quanto custa?"
      ],
      [
        "How many brothers do you have?",
        "Quantos irmãos você tem?"
      ],
      [
        "How much water do you drink?",
        "Quanta água você bebe?"
      ],
      [
        "How many apples?",
        "Quantas maçãs?"
      ],
      [
        "How much money?",
        "Quanto dinheiro?"
      ],
      [
        "How long does it take?",
        "Quanto tempo demora?"
      ],
      [
        "It takes ten minutes.",
        "Demora dez minutos."
      ],
      [
        "How long does it take to cook rice?",
        "Quanto tempo demora para cozinhar arroz?"
      ],
      [
        "It takes me twenty minutes to get to work.",
        "Levo vinte minutos para chegar ao trabalho."
      ],
      [
        "It took an hour.",
        "Demorou uma hora."
      ],
      [
        "How far is it?",
        "Qual é a distância?"
      ],
      [
        "How far is it to the lake?",
        "Qual é a distância até o lago?"
      ],
      [
        "How far is it from here to town?",
        "Qual é a distância daqui até a cidade?"
      ],
      [
        "It's three kilometers away.",
        "Fica a três quilômetros de distância."
      ],
      [
        "It isn't far from here.",
        "Não fica longe daqui."
      ],
      [
        "It's near the station.",
        "Fica perto da estação."
      ],
      [
        "Do you know what time it starts?",
        "Você sabe a que horas começa?"
      ],
      [
        "Could you tell me where she lives?",
        "Poderia me dizer onde ela mora?"
      ],
      [
        "Do you know where he works?",
        "Você sabe onde ele trabalha?"
      ]
    ],
    "words": [
      [
        "what",
        "o quê",
        "UÂT"
      ],
      [
        "who",
        "quem",
        "HÚ"
      ],
      [
        "where",
        "onde",
        "UÉR"
      ],
      [
        "when",
        "quando",
        "UÉN"
      ],
      [
        "why",
        "por quê",
        "UÁI"
      ],
      [
        "how",
        "como",
        "HÁU"
      ],
      [
        "which",
        "qual",
        "UÍTCH"
      ],
      [
        "whose",
        "de quem",
        "HÚZ"
      ]
    ]
  },
  {
    "icon": "💬",
    "name": "Expressões do dia a dia",
    "phrases": [
      [
        "What's up?",
        "E aí?"
      ],
      [
        "Long time no see!",
        "Quanto tempo!"
      ],
      [
        "How's it going?",
        "Como vai?"
      ],
      [
        "Take care!",
        "Se cuida!"
      ],
      [
        "See you around!",
        "A gente se vê!"
      ],
      [
        "Make yourself at home.",
        "Fique à vontade."
      ],
      [
        "My pleasure!",
        "O prazer é meu!"
      ],
      [
        "Have fun!",
        "Divirta-se!"
      ],
      [
        "Good luck!",
        "Boa sorte!"
      ],
      [
        "Excuse me.",
        "Com licença."
      ],
      [
        "I'm so sorry.",
        "Sinto muito."
      ],
      [
        "No problem!",
        "Sem problema!"
      ],
      [
        "Don't mention it!",
        "Não há de quê!"
      ],
      [
        "After you.",
        "Depois de você."
      ],
      [
        "Bless you!",
        "Saúde! (após espirro)"
      ],
      [
        "Well done!",
        "Muito bem!"
      ],
      [
        "That's very kind.",
        "Muito gentil."
      ],
      [
        "May I come in?",
        "Posso entrar?"
      ],
      [
        "I agree.",
        "Concordo."
      ],
      [
        "I disagree.",
        "Discordo."
      ],
      [
        "No way!",
        "De jeito nenhum!"
      ],
      [
        "That's true.",
        "É verdade."
      ],
      [
        "You're right.",
        "Você tem razão."
      ],
      [
        "I'm not sure.",
        "Não tenho certeza."
      ],
      [
        "It depends.",
        "Depende."
      ],
      [
        "Fair enough.",
        "Justo."
      ],
      [
        "You're kidding!",
        "Você está brincando!"
      ],
      [
        "What a pity!",
        "Que pena!"
      ],
      [
        "That's awesome!",
        "Que incrível!"
      ],
      [
        "Oh my God!",
        "Meu Deus!"
      ],
      [
        "How cool!",
        "Que legal!"
      ],
      [
        "Poor thing!",
        "Coitado(a)!"
      ],
      [
        "I can't believe it!",
        "Não acredito!"
      ],
      [
        "What a surprise!",
        "Que surpresa!"
      ],
      [
        "Calm down!",
        "Calma!"
      ],
      [
        "Let me think.",
        "Deixa eu pensar."
      ],
      [
        "Guess what!",
        "Adivinha!"
      ],
      [
        "Never mind.",
        "Deixa pra lá."
      ],
      [
        "Can you help me?",
        "Pode me ajudar?"
      ],
      [
        "What does it mean?",
        "O que significa?"
      ],
      [
        "Can you repeat, please?",
        "Pode repetir, por favor?"
      ],
      [
        "Speak slowly, please.",
        "Fale devagar, por favor."
      ],
      [
        "I don't understand.",
        "Não entendo."
      ],
      [
        "What do you mean?",
        "Como assim?"
      ],
      [
        "Could you write it down?",
        "Poderia escrever?"
      ],
      [
        "I have a question.",
        "Tenho uma pergunta."
      ],
      [
        "Got it!",
        "Entendi!"
      ],
      [
        "Right away!",
        "Agora mesmo!"
      ],
      [
        "Sooner or later.",
        "Mais cedo ou mais tarde."
      ],
      [
        "Once in a while.",
        "De vez em quando."
      ],
      [
        "From now on.",
        "De agora em diante."
      ],
      [
        "So far, so good.",
        "Até agora, tudo bem."
      ],
      [
        "I'm in a hurry.",
        "Estou com pressa."
      ],
      [
        "Take your time.",
        "Sem pressa."
      ],
      [
        "It's about time!",
        "Já era hora!"
      ],
      [
        "As soon as possible.",
        "O quanto antes."
      ],
      [
        "At last!",
        "Finalmente!"
      ],
      [
        "Piece of cake!",
        "Moleza!"
      ],
      [
        "It's raining cats and dogs.",
        "Está chovendo canivetes."
      ],
      [
        "Break a leg!",
        "Boa sorte! (para artistas)"
      ],
      [
        "Hang in there!",
        "Aguenta firme!"
      ],
      [
        "It's up to you.",
        "Você que sabe."
      ],
      [
        "Better late than never.",
        "Antes tarde do que nunca."
      ],
      [
        "No pain, no gain.",
        "Sem esforço não há conquista."
      ],
      [
        "The sooner, the better.",
        "Quanto antes, melhor."
      ],
      [
        "Out of the blue.",
        "Do nada."
      ],
      [
        "I'm on it!",
        "Deixa comigo!"
      ],
      [
        "Keep me posted.",
        "Me mantenha informado(a)."
      ],
      [
        "It's a deal!",
        "Fechado!"
      ],
      [
        "Let's get started!",
        "Vamos começar!"
      ],
      [
        "Time is up!",
        "O tempo acabou!"
      ],
      [
        "Good point!",
        "Boa observação!"
      ],
      [
        "I'm off today.",
        "Estou de folga hoje."
      ],
      [
        "It's due tomorrow.",
        "O prazo é amanhã."
      ],
      [
        "Any questions?",
        "Alguma pergunta?"
      ],
      [
        "That works for me.",
        "Para mim funciona."
      ],
      [
        "See you soon!",
        "Até logo!"
      ],
      [
        "Talk to you later!",
        "Falamos depois!"
      ],
      [
        "I have to go.",
        "Tenho que ir."
      ],
      [
        "It was nice talking to you!",
        "Foi bom falar com você!"
      ],
      [
        "Keep in touch!",
        "Mantenha contato!"
      ],
      [
        "Say hi to your family!",
        "Mande um oi para a família!"
      ],
      [
        "Have a good one!",
        "Tenha um bom dia!"
      ],
      [
        "Safe travels!",
        "Boa viagem!"
      ],
      [
        "Until next time!",
        "Até a próxima!"
      ],
      [
        "All the best!",
        "Tudo de bom!"
      ]
    ],
    "words": [
      [
        "really",
        "sério",
        "RÍ-li"
      ],
      [
        "exactly",
        "exatamente",
        "ig-ZÉKT-li"
      ],
      [
        "absolutely",
        "com certeza",
        "ÉB-sâ-lut-li"
      ],
      [
        "anyway",
        "enfim",
        "É-ni-uêi"
      ],
      [
        "maybe",
        "talvez",
        "MÊI-bi"
      ],
      [
        "sorry",
        "desculpe",
        "SÓ-ri"
      ],
      [
        "please",
        "por favor",
        "PLÍZ"
      ],
      [
        "thanks",
        "obrigado",
        "THÉNKS"
      ],
      [
        "sure",
        "claro",
        "SHUR"
      ],
      [
        "great",
        "ótimo",
        "GRÊIT"
      ],
      [
        "okay",
        "tudo bem",
        "ou-KÊI"
      ],
      [
        "wow",
        "uau",
        "UÁU"
      ]
    ]
  },
  {
    "icon": "💻",
    "name": "Tecnologia",
    "phrases": [
      [
        "I forgot my password.",
        "Esqueci minha senha."
      ],
      [
        "Can you send me the link?",
        "Pode me enviar o link?"
      ],
      [
        "My computer is slow.",
        "Meu computador está lento."
      ],
      [
        "My phone needs an update.",
        "Meu celular precisa de atualização."
      ],
      [
        "I downloaded a new app and it works great!",
        "Eu baixei um novo aplicativo e ele funciona muito bem!"
      ],
      [
        "I posted a photo.",
        "Postei uma foto."
      ],
      [
        "I uploaded a photo and tagged my friend.",
        "Eu enviei uma foto e marquei meu amigo."
      ],
      [
        "What do you usually post online?",
        "O que você costuma postar na internet?"
      ],
      [
        "Who do you follow on social media?",
        "Quem você segue nas redes sociais?"
      ],
      [
        "Do you like sharing your photos?",
        "Você gosta de compartilhar suas fotos?"
      ],
      [
        "Can everyone see my screen?",
        "Todos veem minha tela?"
      ],
      [
        "Let's start the meeting.",
        "Vamos iniciar a reunião."
      ],
      [
        "Can you share your screen?",
        "Você pode compartilhar sua tela?"
      ],
      [
        "I'll send the link in the chat.",
        "Vou enviar o link no chat."
      ],
      [
        "Let's follow up on the deadline.",
        "Vamos acompanhar o prazo."
      ],
      [
        "We had a video call this morning to discuss the project workflow.",
        "Tivemos uma videochamada hoje de manhã para discutir o fluxo de trabalho do projeto."
      ],
      [
        "I shared my screen to show the timeline and the team agreed on a new deadline.",
        "Compartilhei minha tela para mostrar o cronograma e a equipe concordou com um novo prazo."
      ],
      [
        "We'll follow up on Slack and update the tasks on Trello.",
        "Vamos acompanhar pelo Slack e atualizar as tarefas no Trello."
      ]
    ],
    "words": [
      [
        "computer",
        "computador",
        "kâm-PIÚ-târ"
      ],
      [
        "laptop",
        "notebook",
        "LÉP-táp"
      ],
      [
        "tablet",
        "tablet",
        "TÉ-blât"
      ],
      [
        "camera",
        "câmera",
        "KÉ-mâ-râ"
      ],
      [
        "keyboard",
        "teclado",
        "KÍ-bord"
      ],
      [
        "mouse",
        "mouse",
        "MÁUS"
      ],
      [
        "app",
        "aplicativo",
        "ÉP"
      ],
      [
        "password",
        "senha",
        "PÉS-uârd"
      ],
      [
        "screen",
        "tela",
        "SKRÍN"
      ],
      [
        "download",
        "baixar",
        "DÁUN-loud"
      ],
      [
        "update",
        "atualização",
        "ÂP-deit"
      ],
      [
        "device",
        "dispositivo",
        "di-VÁIS"
      ]
    ]
  },
  {
    "icon": "🎸",
    "name": "Hobbies e lazer",
    "phrases": [
      [
        "I like reading.",
        "Gosto de ler."
      ],
      [
        "What do you do in your free time?",
        "O que você faz no tempo livre?"
      ],
      [
        "My hobby is cooking.",
        "Meu hobby é cozinhar."
      ],
      [
        "I like playing soccer and listening to music.",
        "Eu gosto de jogar futebol e de ouvir música."
      ],
      [
        "My hobby is reading.",
        "Meu hobby é ler."
      ],
      [
        "I play soccer on weekends.",
        "Jogo futebol nos fins de semana."
      ],
      [
        "She goes running.",
        "Ela corre."
      ],
      [
        "Do you play soccer?",
        "Você joga futebol?"
      ],
      [
        "Does he go swimming?",
        "Ele nada?"
      ],
      [
        "Do they do yoga?",
        "Eles fazem ioga?"
      ],
      [
        "I listen to rock.",
        "Ouço rock."
      ],
      [
        "I like action movies.",
        "Gosto de filmes de ação."
      ],
      [
        "I like pop music.",
        "Gosto de música pop."
      ],
      [
        "I watch horror movies on weekends.",
        "Assisto a filmes de terror nos fins de semana."
      ],
      [
        "What's your favorite band?",
        "Qual sua banda favorita?"
      ],
      [
        "I enjoy reading.",
        "Curto ler."
      ],
      [
        "She finished working.",
        "Ela terminou de trabalhar."
      ],
      [
        "Swimming is fun.",
        "Nadar é divertido."
      ],
      [
        "I avoid eating late.",
        "Evito comer tarde."
      ]
    ],
    "words": [
      [
        "reading",
        "leitura",
        "RÍ-din"
      ],
      [
        "cooking",
        "culinária",
        "KÚ-kin"
      ],
      [
        "gaming",
        "jogar videogame",
        "GÊI-min"
      ],
      [
        "painting",
        "pintura",
        "PÊIN-tin"
      ],
      [
        "traveling",
        "viajar",
        "TRÉ-vâ-lin"
      ],
      [
        "soccer",
        "futebol",
        "SÁ-kâr"
      ],
      [
        "tennis",
        "tênis",
        "TÉ-nis"
      ],
      [
        "swimming",
        "natação",
        "SUÍ-min"
      ],
      [
        "running",
        "corrida",
        "RÂ-nin"
      ],
      [
        "music",
        "música",
        "MIÚ-zik"
      ],
      [
        "dancing",
        "dança",
        "DÉN-sin"
      ],
      [
        "chess",
        "xadrez",
        "TCHÉS"
      ]
    ]
  },
  {
    "icon": "🔗",
    "name": "Phrasal verbs",
    "phrases": [
      [
        "I get up at 6.",
        "Eu levanto às 6."
      ],
      [
        "Do you get along with your boss?",
        "Você se dá bem com seu chefe?"
      ],
      [
        "She got over the flu.",
        "Ela se recuperou da gripe."
      ],
      [
        "We got off the bus and walked home.",
        "Descemos do ônibus e fomos a pé para casa."
      ],
      [
        "The plane took off at 9.",
        "O avião decolou às 9."
      ],
      [
        "I took up yoga.",
        "Comecei a fazer ioga."
      ],
      [
        "She takes after her father.",
        "Ela puxou ao pai."
      ],
      [
        "Take off your shoes, please.",
        "Tire os sapatos, por favor."
      ],
      [
        "They made up after the fight.",
        "Eles fizeram as pazes depois da briga."
      ],
      [
        "He made up a story.",
        "Ele inventou uma história."
      ],
      [
        "Can I make it out?",
        "Consigo entender isso?"
      ],
      [
        "He made up an excuse for being late.",
        "Ele inventou uma desculpa para atrasar."
      ],
      [
        "They made up after the argument.",
        "Eles fizeram as pazes depois da discussão."
      ],
      [
        "Put on your coat.",
        "Vista seu casaco."
      ],
      [
        "They put off the meeting.",
        "Adiaram a reunião."
      ],
      [
        "Put on your shoes.",
        "Calce seus sapatos."
      ],
      [
        "They put off the trip.",
        "Eles adiaram a viagem."
      ],
      [
        "I'm looking for my keys.",
        "Estou procurando minhas chaves."
      ],
      [
        "I look forward to seeing you.",
        "Estou ansioso para te ver."
      ],
      [
        "I look forward to hearing from you.",
        "Aguardo seu retorno."
      ],
      [
        "I'm looking for a new job.",
        "Estou procurando um novo emprego."
      ],
      [
        "She looks after her grandmother.",
        "Ela cuida da avó dela."
      ],
      [
        "Turn off the lights.",
        "Apague as luzes."
      ],
      [
        "She turned down the offer.",
        "Ela recusou a oferta."
      ],
      [
        "Can you turn on the TV?",
        "Você pode ligar a TV?"
      ],
      [
        "He turned down the job offer.",
        "Ele recusou a oferta de emprego."
      ],
      [
        "She brought up an interesting point.",
        "Ela levantou um ponto interessante."
      ],
      [
        "It brought back memories.",
        "Trouxe lembranças de volta."
      ],
      [
        "Don't bring up that topic again.",
        "Não mencione esse assunto de novo."
      ],
      [
        "That song brings back good memories.",
        "Essa canção traz boas lembranças."
      ],
      [
        "I came across an old photo.",
        "Encontrei uma foto antiga por acaso."
      ],
      [
        "She came up with a plan.",
        "Ela bolou um plano."
      ],
      [
        "I came across a great restaurant.",
        "Encontrei um ótimo restaurante por acaso."
      ],
      [
        "Can you come up with a solution?",
        "Você pode bolar uma solução?"
      ],
      [
        "They broke up last year.",
        "Eles terminaram no ano passado."
      ],
      [
        "My car broke down.",
        "Meu carro quebrou."
      ],
      [
        "I ran into an old friend.",
        "Encontrei um velho amigo por acaso."
      ],
      [
        "We ran out of milk.",
        "Ficamos sem leite."
      ],
      [
        "We ran out of time.",
        "Ficamos sem tempo."
      ],
      [
        "We set off at dawn.",
        "Partimos ao amanhecer."
      ],
      [
        "They set up a new company.",
        "Eles criaram uma nova empresa."
      ],
      [
        "They set up a meeting.",
        "Eles organizaram uma reunião."
      ],
      [
        "Please carry on speaking.",
        "Por favor, continue falando."
      ],
      [
        "We carried out a survey.",
        "Realizamos uma pesquisa."
      ]
    ],
    "words": [
      [
        "get",
        "obter",
        "GÉT"
      ],
      [
        "take",
        "pegar",
        "TÊIK"
      ],
      [
        "make",
        "fazer",
        "MÊIK"
      ],
      [
        "put",
        "pôr",
        "PUT"
      ],
      [
        "look",
        "olhar",
        "LUK"
      ],
      [
        "turn",
        "virar",
        "TÂRN"
      ],
      [
        "bring",
        "trazer",
        "BRÍNG"
      ],
      [
        "come",
        "vir",
        "KÂM"
      ],
      [
        "break",
        "quebrar",
        "BRÊIK"
      ],
      [
        "run",
        "correr",
        "RÂN"
      ],
      [
        "set",
        "estabelecer",
        "SÉT"
      ],
      [
        "carry",
        "carregar",
        "KÉ-ri"
      ]
    ]
  },
  {
    "icon": "🧩",
    "name": "Conectores",
    "phrases": [
      [
        "I'm late because of traffic.",
        "Estou atrasado por causa do trânsito."
      ],
      [
        "Since it's raining, we'll stay.",
        "Já que está chovendo, vamos ficar."
      ],
      [
        "It rained. However, we went out.",
        "Choveu. Porém, saímos."
      ],
      [
        "Although it rained, we went out.",
        "Embora chovesse, saímos."
      ],
      [
        "Although I was tired, I studied.",
        "Embora estivesse cansado, estudei."
      ],
      [
        "In spite of feeling tired, she ran.",
        "Apesar de se sentir cansada, correu."
      ],
      [
        "Despite the rain, we walked.",
        "Apesar da chuva, caminhamos."
      ],
      [
        "Despite the traffic, I arrived.",
        "Apesar do trânsito, cheguei."
      ],
      [
        "She speaks French as well.",
        "Ela também fala francês."
      ],
      [
        "I study English. I also read daily.",
        "Estudo inglês. Também leio todos os dias."
      ],
      [
        "He likes tea as well.",
        "Ele também gosta de chá."
      ],
      [
        "She called in order to confirm.",
        "Ela ligou para confirmar."
      ],
      [
        "I study to get a better job.",
        "Estudo para conseguir emprego melhor."
      ],
      [
        "I went out to buy milk.",
        "Saí para comprar leite."
      ],
      [
        "It rained. Therefore, we stayed.",
        "Choveu. Portanto, ficamos."
      ],
      [
        "I was tired, so I rested.",
        "Estava cansado, então descansei."
      ],
      [
        "It was late, so we left.",
        "Era tarde, então saímos."
      ],
      [
        "I like coffee. However, I prefer tea.",
        "Gosto de café. Porém, prefiro chá."
      ],
      [
        "She studied hard, so she passed.",
        "Ela estudou muito, então passou."
      ],
      [
        "I love summer. However, I hate the heat.",
        "Eu amo o verão. Porém, odeio o calor."
      ],
      [
        "Despite the rain, we went out.",
        "Apesar da chuva, saímos."
      ],
      [
        "It rained, but we went out.",
        "Choveu, mas saímos."
      ],
      [
        "It rained, so we stayed.",
        "Choveu, então ficamos."
      ],
      [
        "Due to the storm, flights were cancelled.",
        "Devido à tempestade, os voos foram cancelados."
      ],
      [
        "The road was closed, so we took another route.",
        "A estrada estava fechada, então pegamos outra rota."
      ],
      [
        "Moreover, the results improved.",
        "Ademais, os resultados melhoraram."
      ],
      [
        "Nevertheless, challenges remain.",
        "No entanto, ainda há desafios."
      ],
      [
        "Costs rose, consequently, prices increased.",
        "Os custos subiram, consequentemente, os preços aumentaram."
      ]
    ],
    "words": [
      [
        "and",
        "e",
        "ÉND"
      ],
      [
        "but",
        "mas",
        "BÂT"
      ],
      [
        "because",
        "porque",
        "bi-CÂZ"
      ],
      [
        "however",
        "porém",
        "hau-É-vâr"
      ],
      [
        "although",
        "embora",
        "ól-DHÔU"
      ],
      [
        "therefore",
        "portanto",
        "DHÉR-for"
      ],
      [
        "moreover",
        "além disso",
        "mor-ÔU-vâr"
      ],
      [
        "also",
        "também",
        "ÓL-sou"
      ],
      [
        "then",
        "então",
        "DHÉN"
      ],
      [
        "finally",
        "por fim",
        "FÁI-nâ-li"
      ],
      [
        "since",
        "já que",
        "SÍNS"
      ],
      [
        "nevertheless",
        "ainda assim",
        "né-vâr-dhâ-LÉS"
      ]
    ]
  },
  {
    "icon": "📈",
    "name": "Inglês de negócios",
    "phrases": [
      [
        "Our revenue increased this year.",
        "Nossa receita aumentou este ano."
      ],
      [
        "We need to review the budget.",
        "Precisamos revisar o orçamento."
      ],
      [
        "Can everyone see my screen?",
        "Todos veem minha tela?"
      ],
      [
        "Let's start the meeting.",
        "Vamos iniciar a reunião."
      ],
      [
        "Can you share your screen?",
        "Você pode compartilhar sua tela?"
      ],
      [
        "I'll send the link in the chat.",
        "Vou enviar o link no chat."
      ],
      [
        "Let's follow up on the deadline.",
        "Vamos acompanhar o prazo."
      ],
      [
        "We had a video call this morning to discuss the project workflow.",
        "Tivemos uma videochamada hoje de manhã para discutir o fluxo de trabalho do projeto."
      ],
      [
        "I shared my screen to show the timeline and the team agreed on a new deadline.",
        "Compartilhei minha tela para mostrar o cronograma e a equipe concordou com um novo prazo."
      ],
      [
        "We'll follow up on Slack and update the tasks on Trello.",
        "Vamos acompanhar pelo Slack e atualizar as tarefas no Trello."
      ],
      [
        "What do you do?",
        "O que você faz?"
      ],
      [
        "Let's keep in touch.",
        "Vamos manter contato."
      ],
      [
        "It was great meeting you.",
        "Foi ótimo conhecê-lo(a)."
      ],
      [
        "I enjoyed our conversation.",
        "Eu gostei da nossa conversa."
      ],
      [
        "What brings you to this event?",
        "O que te trouxe a este evento?"
      ],
      [
        "Do you have a business card?",
        "Você tem um cartão de visitas?"
      ],
      [
        "Hi, I'm Ana. I work in marketing.",
        "Oi, eu sou a Ana. Trabalho com marketing."
      ],
      [
        "Nice to meet you, Ana! I'm Bruno.",
        "Prazer em te conhecer, Ana! Eu sou o Bruno."
      ],
      [
        "I'm a financial analyst.",
        "Eu sou analista financeiro."
      ],
      [
        "Great! Let's keep in touch.",
        "Ótimo! Vamos manter contato."
      ],
      [
        "Sure! Here's my card.",
        "Claro! Aqui está meu cartão."
      ],
      [
        "Thank you for your time.",
        "Obrigado pelo seu tempo."
      ],
      [
        "I am writing to confirm our meeting.",
        "Escrevo para confirmar nossa reunião."
      ],
      [
        "May I add something?",
        "Posso acrescentar algo?"
      ],
      [
        "Could you clarify?",
        "Poderia esclarecer?"
      ],
      [
        "Let's move on to the next topic.",
        "Vamos passar ao próximo assunto."
      ],
      [
        "Could you clarify that point?",
        "Você poderia esclarecer esse ponto?"
      ],
      [
        "The data were collected.",
        "Os dados foram coletados."
      ],
      [
        "The issue was identified.",
        "O problema foi identificado."
      ],
      [
        "Further action is required.",
        "É necessária uma ação adicional."
      ],
      [
        "The findings indicate a 12% increase in sales.",
        "Os resultados indicam aumento de 12% nas vendas."
      ],
      [
        "It is recommended that staff receive further training.",
        "Recomenda-se que a equipe receba treinamento adicional."
      ],
      [
        "We propose to automate the process, reducing costs by 20%.",
        "Propomos automatizar o processo, reduzindo os custos em 20%."
      ],
      [
        "We propose to implement a digital platform to improve efficiency.",
        "Propomos implementar uma plataforma digital para melhorar a eficiência."
      ],
      [
        "Could we revisit this?",
        "Poderíamos rever isso?"
      ],
      [
        "Let's align our goals.",
        "Vamos alinhar nossos objetivos."
      ],
      [
        "We need stakeholder approval.",
        "Precisamos da aprovação das partes interessadas."
      ],
      [
        "We can leverage this data to improve our KPI.",
        "Podemos aproveitar esses dados para melhorar nosso indicador."
      ],
      [
        "The stakeholders approved the project.",
        "As partes interessadas aprovaram o projeto."
      ]
    ],
    "words": [
      [
        "business",
        "negócio",
        "BÍZ-nâs"
      ],
      [
        "revenue",
        "receita",
        "RÉ-vâ-nu"
      ],
      [
        "profit",
        "lucro",
        "PRÁ-fit"
      ],
      [
        "budget",
        "orçamento",
        "BÂ-djit"
      ],
      [
        "client",
        "cliente",
        "CLÁI-ânt"
      ],
      [
        "contract",
        "contrato",
        "CÁN-trékt"
      ],
      [
        "proposal",
        "proposta",
        "prâ-PÔU-zâl"
      ],
      [
        "strategy",
        "estratégia",
        "STRÉ-tâ-dji"
      ],
      [
        "stakeholder",
        "parte interessada",
        "STÊIK-houl-dâr"
      ],
      [
        "growth",
        "crescimento",
        "GRÔUTH"
      ],
      [
        "investment",
        "investimento",
        "in-VÉST-mânt"
      ],
      [
        "market",
        "mercado",
        "MÁR-kât"
      ]
    ]
  },
  {
    "icon": "⚠️",
    "name": "Falsos amigos",
    "phrases": [
      [
        "I borrowed a book from the library.",
        "Peguei um livro emprestado na biblioteca."
      ],
      [
        "My parents live nearby.",
        "Meus pais moram perto."
      ],
      [
        "This fabric is soft.",
        "Este tecido é macio."
      ],
      [
        "She gave a lecture.",
        "Ela deu uma palestra."
      ],
      [
        "That's a sensible decision.",
        "Essa é uma decisão sensata."
      ],
      [
        "Actually, I didn't know about the meeting.",
        "Na verdade, eu não sabia sobre a reunião."
      ],
      [
        "We worked hard, and eventually we achieved our goal.",
        "Trabalhamos duro, e por fim alcançamos nosso objetivo."
      ],
      [
        "He's just pretending to be happy.",
        "Ele está apenas fingindo estar feliz."
      ],
      [
        "Please push the door to open it.",
        "Por favor, empurre a porta para abri-la."
      ],
      [
        "Actually, the movie was better than I expected.",
        "Na verdade, o filme foi melhor do que eu esperava."
      ]
    ],
    "words": [
      [
        "actually",
        "na verdade",
        "ÉK-tchu-â-li"
      ],
      [
        "eventually",
        "por fim",
        "i-VÉN-tchu-â-li"
      ],
      [
        "pretend",
        "fingir",
        "pri-TÉND"
      ],
      [
        "push",
        "empurrar",
        "PUSH"
      ],
      [
        "library",
        "biblioteca",
        "LÁI-bré-ri"
      ],
      [
        "parents",
        "pais",
        "PÉ-rânts"
      ],
      [
        "fabric",
        "tecido",
        "FÉ-brik"
      ],
      [
        "college",
        "faculdade",
        "CÁ-lidj"
      ],
      [
        "lecture",
        "palestra",
        "LÉK-tchâr"
      ],
      [
        "costume",
        "fantasia",
        "CÁS-tum"
      ],
      [
        "sensible",
        "sensato",
        "SÉN-sâ-bâl"
      ],
      [
        "assist",
        "ajudar",
        "â-SÍST"
      ]
    ]
  }
];
