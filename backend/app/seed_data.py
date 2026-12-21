"""Dados iniciais extraídos da planilha Plano_Alimentar_Debora_Barboza-v3."""

PLAN_META = {
    "patient": "Débora Barbosa da Silva",
    "nutritionist": "Mayara Oliveira",
    "crn": "CRN3 41416",
    "instagram": "@bruma.nutri",
    "water_goal_ml": 2500,
    "version": "v3",
}

MENU_ITEMS = [
  {
    "id": "m1",
    "meal": "Café da Manhã",
    "option": "Opção 1",
    "name": "Ovos e Pão Integral",
    "ingredients": [
      "Ovos mexidos: 2 unidades (100 g)",
      "Pão integral: 2 fatias (50 g)",
      "Tomate: à vontade",
      "Café: 100 ml",
      "Leite desnatado: 150 ml"
    ],
    "tip": "Refeição salgada clássica e prática.",
    "profile": "Salgado",
    "is_extra": false
  },
  {
    "id": "m2",
    "meal": "Café da Manhã",
    "option": "Opção 2",
    "name": "Panqueca de Banana",
    "ingredients": [
      "Banana: 1 unidade média (80 g)",
      "Ovo: 1 unidade",
      "Farelo de aveia: 30 g",
      "Canela: a gosto",
      "Pasta de amendoim integral: 10 g OU Geleia zero: 20 g",
      "Café com leite: 200 ml"
    ],
    "tip": "Amassar a banana, adicionar o ovo e a aveia. Misturar e dourar em frigideira antiaderente.",
    "profile": "Doce",
    "is_extra": false
  },
  {
    "id": "m3",
    "meal": "Café da Manhã",
    "option": "Opção 3",
    "name": "Cuscuz com Ovos",
    "ingredients": [
      "Cuscuz de milho cozido: 100 g",
      "Ovos: 2 unidades",
      "Queijo minas frescal: 30 g",
      "Café: 100 ml"
    ],
    "tip": "Opção sem glúten, rápida e com boa saciedade.",
    "profile": "Salgado",
    "is_extra": false
  },
  {
    "id": "m4",
    "meal": "Café da Manhã",
    "option": "Opção 4",
    "name": "Tapioca Recheada",
    "ingredients": [
      "Goma de tapioca: 50 g",
      "Frango desfiado: 80 g",
      "Requeijão light: 20 g",
      "Café com leite: 200 ml"
    ],
    "tip": "Rechear a tapioca com o frango e o requeijão light.",
    "profile": "Salgado",
    "is_extra": false
  },
  {
    "id": "m5",
    "meal": "Almoço (12h)",
    "option": "Opção 1",
    "name": "Prato Feito com Frango",
    "ingredients": [
      "Arroz cozido: 80 g",
      "Feijão: 80 g",
      "Filé de frango grelhado: 150 g",
      "Legumes cozidos: 150 g",
      "Salada verde: à vontade",
      "Azeite: 5 ml"
    ],
    "tip": "Finalizar a salada ou os legumes com os 5 ml de azeite.",
    "profile": "Tradicional",
    "is_extra": false
  },
  {
    "id": "m6",
    "meal": "Almoço (12h)",
    "option": "Opção 2",
    "name": "Carne Bovina Magra",
    "ingredients": [
      "Arroz cozido: 80 g",
      "Feijão: 80 g",
      "Patinho ou coxão mole: 130 g",
      "Legumes refogados: 150 g",
      "Salada verde: à vontade"
    ],
    "tip": "Preparar a carne grelhada, cozida ou moída.",
    "profile": "Tradicional",
    "is_extra": false
  },
  {
    "id": "m7",
    "meal": "Almoço (12h)",
    "option": "Opção 3",
    "name": "Macarrão com Frango",
    "ingredients": [
      "Macarrão cozido: 100 g",
      "Frango desfiado: 130 g",
      "Molho de tomate natural: 80 g",
      "Abobrinha ou cenoura: 150 g",
      "Parmesão ralado: 10 g"
    ],
    "tip": "Envolver o macarrão no molho natural com frango e legumes.",
    "profile": "Massa",
    "is_extra": false
  },
  {
    "id": "m8",
    "meal": "Almoço (12h)",
    "option": "Opção 4",
    "name": "Poke de Salmão",
    "ingredients": [
      "Arroz japonês cozido: 90 g",
      "Salmão grelhado: 100 g",
      "Manga: 40 g  |  Pepino: 50 g",
      "Cenoura: 40 g  |  Edamame: 40 g",
      "Gergelim: 5 g",
      "Shoyu reduzido em sódio: 10 ml"
    ],
    "tip": "Montar em tigela (bowl) e finalizar com gergelim e shoyu light.",
    "profile": "Oriental",
    "is_extra": false
  },
  {
    "id": "m9",
    "meal": "Almoço (12h)",
    "option": "Opção 5",
    "name": "Poke de Frango",
    "ingredients": [
      "Arroz japonês cozido: 120 g",
      "Frango grelhado em cubos: 130 g",
      "Manga: 40 g  |  Pepino: 50 g",
      "Cenoura: 40 g",
      "Cream cheese: 20 g  |  Gergelim: 5 g"
    ],
    "tip": "Montar em tigela (bowl) com o frango em cubos.",
    "profile": "Oriental",
    "is_extra": false
  },
  {
    "id": "m10",
    "meal": "Sobremesa",
    "option": "Única",
    "name": "Escolher 1 Opção",
    "ingredients": [
      "1 porção de fruta (ver aba Lista de Frutas)",
      "OU Chocolate: 20 g",
      "OU 1 bombom",
      "OU Gelatina zero"
    ],
    "tip": "Escolher apenas 1 das opções após o almoço.",
    "profile": "Doce / Fruta",
    "is_extra": false
  },
  {
    "id": "m11",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 1",
    "name": "Panqueca Proteica de Banana",
    "ingredients": [
      "Ovo: 1 unidade (50 g)",
      "Banana: 1 unidade pequena (80 g)",
      "Whey protein: 25 g",
      "Aveia: 20 g",
      "Canela: a gosto"
    ],
    "tip": "Amassar a banana, misturar os ingredientes e dourar em frigideira antiaderente.",
    "profile": "Doce / Proteico",
    "is_extra": false
  },
  {
    "id": "m12",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 2",
    "name": "Mousse Proteico de Chocolate",
    "ingredients": [
      "Iogurte natural: 170 g",
      "Whey protein: 20 g",
      "Cacau em pó: 5 g",
      "Adoçante: a gosto"
    ],
    "tip": "Misturar bem e deixar na geladeira por 30 minutos.",
    "profile": "Doce / Gelado",
    "is_extra": false
  },
  {
    "id": "m13",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 3",
    "name": "Overnight Proteico",
    "ingredients": [
      "Iogurte natural: 170 g",
      "Whey protein: 20 g",
      "Aveia: 30 g",
      "Morangos: 80 g",
      "Leite: 50 ml"
    ],
    "tip": "Misturar tudo em um pote e deixar na geladeira durante a noite.",
    "profile": "Doce / Gelado",
    "is_extra": false
  },
  {
    "id": "m14",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 4",
    "name": "Sanduíche Natural",
    "ingredients": [
      "Pão integral: 2 fatias (50 g)",
      "Frango desfiado: 80 g",
      "Requeijão light: 20 g",
      "Alface e tomate"
    ],
    "tip": "Opção prática para transportar e comer fora de casa.",
    "profile": "Salgado",
    "is_extra": false
  },
  {
    "id": "m15",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 5",
    "name": "Creme de Morango",
    "ingredients": [
      "Iogurte natural: 170 g",
      "Whey protein baunilha: 20 g",
      "Morangos: 100 g",
      "Chia: 10 g"
    ],
    "tip": "Misturar os ingredientes e deixar gelar antes de consumir.",
    "profile": "Doce / Gelado",
    "is_extra": false
  },
  {
    "id": "m16",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 6",
    "name": "Bolinho Proteico de Caneca",
    "ingredients": [
      "Ovo: 1 unidade  |  Whey protein: 20 g",
      "Farinha de aveia: 20 g",
      "Cacau em pó: 5 g",
      "Leite: 30 ml  |  Fermento: 3 g"
    ],
    "tip": "Misturar tudo na caneca e levar ao micro-ondas por ~1 min e 30 seg.",
    "profile": "Doce / Quente",
    "is_extra": false
  },
  {
    "id": "m17",
    "meal": "Lanche da Tarde (16h)",
    "option": "Opção 7",
    "name": "Vitamina Proteica",
    "ingredients": [
      "Leite desnatado: 200 ml",
      "Banana: 80 g",
      "Whey protein: 20 g",
      "Pasta de amendoim: 10 g"
    ],
    "tip": "Bater todos os ingredientes no liquidificador.",
    "profile": "Líquido",
    "is_extra": false
  },
  {
    "id": "m18",
    "meal": "Jantar",
    "option": "Opção 1",
    "name": "Crepioca de Frango",
    "ingredients": [
      "Ovo: 1 unidade",
      "Goma de tapioca: 50 g",
      "Frango desfiado: 100 g",
      "Muçarela: 20 g",
      "Salada verde: à vontade"
    ],
    "tip": "Misturar ovo e tapioca, dourar na frigideira e rechear.",
    "profile": "Salgado / Rápido",
    "is_extra": false
  },
  {
    "id": "m19",
    "meal": "Jantar",
    "option": "Opção 2",
    "name": "Omelete Completo",
    "ingredients": [
      "Ovos: 2 unidades",
      "Frango desfiado: 80 g",
      "Legumes: 100 g",
      "Pão integral: 2 fatias (50 g)"
    ],
    "tip": "Preparar o omelete recheado e acompanhar com o pão integral.",
    "profile": "Salgado / Rápido",
    "is_extra": false
  },
  {
    "id": "m20",
    "meal": "Jantar",
    "option": "Opção 3",
    "name": "Prato Tradicional",
    "ingredients": [
      "Arroz cozido: 100 g",
      "Feijão: 70 g",
      "Carne bovina magra: 120 g",
      "Legumes: 150 g",
      "Salada verde: à vontade"
    ],
    "tip": "Refeição completa para quem prefere comida de panela à noite.",
    "profile": "Tradicional",
    "is_extra": false
  },
  {
    "id": "m21",
    "meal": "Jantar",
    "option": "Opção 4",
    "name": "Pizza de Pão Sírio",
    "ingredients": [
      "Pão sírio pequeno: 1 unidade (50 g)",
      "Frango desfiado: 100 g",
      "Muçarela: 30 g",
      "Tomate e orégano: a gosto"
    ],
    "tip": "Montar a pizza e levar à air fryer até derreter o queijo.",
    "profile": "Lanche / Air Fryer",
    "is_extra": false
  },
  {
    "id": "m22",
    "meal": "Jantar",
    "option": "Opção 5",
    "name": "Hambúrguer Artesanal",
    "ingredients": [
      "Pão de hambúrguer integral: 50 g",
      "Hambúrguer caseiro de patinho: 100 g",
      "Muçarela: 20 g",
      "Alface, tomate, cebola e mostarda",
      "Batata na air fryer: 150 g"
    ],
    "tip": "Grelhar o hambúrguer de patinho e assar as batatas na air fryer.",
    "profile": "Lanche / Air Fryer",
    "is_extra": false
  },
  {
    "id": "m23",
    "meal": "Jantar",
    "option": "Opção 6",
    "name": "Jantar Japonês",
    "ingredients": [
      "Sashimi de salmão: 120 g",
      "Sushi ou niguiris: 4 unidades",
      "Sunomono: 1 porção",
      "Shoyu reduzido em sódio: até 10 ml"
    ],
    "tip": "Preferir preparações sem fritura e controlar o excesso de molhos.",
    "profile": "Oriental",
    "is_extra": false
  },
  {
    "id": "m24",
    "meal": "Jantar",
    "option": "Opção 7",
    "name": "Torta de Frango de Frigideira",
    "ingredients": [
      "Ovo: 1 unidade",
      "Goma de tapioca: 40 g",
      "Frango desfiado: 100 g",
      "Muçarela: 20 g",
      "Tomate e temperos naturais"
    ],
    "tip": "Misturar o ovo com a tapioca, juntar o recheio e dourar em frigideira antiaderente.",
    "profile": "Salgado / Rápido",
    "is_extra": false
  },
  {
    "id": "n1",
    "meal": "Café da Manhã",
    "option": "Extra",
    "name": "Mingau Proteico de Aveia & Banana",
    "ingredients": [
      "Aveia em flocos ou farelo",
      "Leite desnatado",
      "Banana amassada + canela",
      "Whey protein (após desligar o fogo)"
    ],
    "tip": "Cozinhe a aveia com leite e canela; adicione o whey fora do fogo para não empelotar.",
    "profile": "Doce / Quente",
    "is_extra": true
  },
  {
    "id": "n2",
    "meal": "Café da Manhã",
    "option": "Extra",
    "name": "Wrap de Tapioca com Ovo e Minas",
    "ingredients": [
      "Goma de tapioca",
      "Ovos mexidos bem temperados",
      "Queijo minas frescal em cubinhos",
      "Tomate e orégano"
    ],
    "tip": "Dobre a tapioca com os ovos mexidos ainda úmidos para derreter levemente o queijo.",
    "profile": "Salgado / Rápido",
    "is_extra": true
  },
  {
    "id": "n3",
    "meal": "Almoço (12h)",
    "option": "Extra",
    "name": "Strogonoff Fit de Iogurte Natural",
    "ingredients": [
      "Frango em cubos ou desfiado",
      "Molho de tomate natural",
      "Iogurte natural (no lugar do creme de leite)",
      "Alho, cebola e mostarda"
    ],
    "tip": "Refogue o frango e o molho; desligue o fogo antes de misturar o iogurte natural.",
    "profile": "Tradicional",
    "is_extra": true
  },
  {
    "id": "n4",
    "meal": "Almoço (12h)",
    "option": "Extra",
    "name": "Bowl Oriental de Patinho Moído",
    "ingredients": [
      "Patinho moído com shoyu light",
      "Arroz japonês ou tradicional",
      "Cenoura ralada e pepino fatiado",
      "Gergelim salpicado"
    ],
    "tip": "Variação econômica para o poke, usando alho, cebola e shoyu reduzido em sódio.",
    "profile": "Oriental",
    "is_extra": true
  },
  {
    "id": "n5",
    "meal": "Lanche da Tarde (16h)",
    "option": "Extra",
    "name": "Iogurte Bowl Crocante de Frutas",
    "ingredients": [
      "Iogurte natural gelado",
      "Whey protein sabor baunilha ou chocolate",
      "Morango e banana fatiados",
      "Chia + aveia para textura"
    ],
    "tip": "Sirva em tigela gelada — rápido, refrescante e com boa saciedade.",
    "profile": "Doce / Gelado",
    "is_extra": true
  },
  {
    "id": "n6",
    "meal": "Lanche da Tarde (16h)",
    "option": "Extra",
    "name": "Torrada Integral com Pasta de Amendoim",
    "ingredients": [
      "Pão integral tostado",
      "Pasta de amendoim integral",
      "Banana em rodelas",
      "Canela por cima"
    ],
    "tip": "Se quiser mais doce, finalize com uma camada fina de geleia zero açúcar.",
    "profile": "Doce / Rápido",
    "is_extra": true
  },
  {
    "id": "n7",
    "meal": "Jantar",
    "option": "Extra",
    "name": "Beirute Fit no Pão Sírio",
    "ingredients": [
      "Pão sírio aberto e recheado",
      "Frango desfiado ou patinho",
      "Muçarela + requeijão light",
      "Alface, tomate e cebola"
    ],
    "tip": "Leve à air fryer ou sanduicheira só para derreter o queijo e dourar a borda.",
    "profile": "Lanche / Air Fryer",
    "is_extra": true
  },
  {
    "id": "n8",
    "meal": "Jantar",
    "option": "Extra",
    "name": "Escondidinho Rápido de Patinho",
    "ingredients": [
      "Batata amassada (cozida ou da air fryer)",
      "Patinho moído com molho de tomate natural",
      "Muçarela ou parmesão para gratinar",
      "Orégano e cheiro-verde"
    ],
    "tip": "Monte em pote individual e finalize na air fryer até dourar.",
    "profile": "Tradicional",
    "is_extra": true
  },
  {
    "id": "n9",
    "meal": "Jantar",
    "option": "Extra",
    "name": "Wrap de Folhas Verdes com Frango",
    "ingredients": [
      "Folhas grandes de alface como base",
      "Frango desfiado com requeijão light",
      "Cenoura ralada e tomate picado",
      "Mostarda ou azeite com limão"
    ],
    "tip": "Jantar ultraleve para dias de menos fome.",
    "profile": "Salgado / Leve",
    "is_extra": true
  },
  {
    "id": "n10",
    "meal": "Jantar",
    "option": "Extra",
    "name": "Omelete Pizza na Frigideira",
    "ingredients": [
      "Ovos batidos com orégano",
      "Molho de tomate natural por cima",
      "Frango desfiado + muçarela",
      "Tomate em rodelas"
    ],
    "tip": "Tampe a frigideira em fogo baixo para assar a base e derreter o queijo.",
    "profile": "Salgado / Rápido",
    "is_extra": true
  }
]

FRUITS = [
  {
    "group": "Cítricas & Tropicais",
    "name": "Abacaxi",
    "quantity": "120 g",
    "measure": "2 fatias médias",
    "note": "Ótima opção digestiva pós-almoço"
  },
  {
    "group": "Cítricas & Tropicais",
    "name": "Kiwi",
    "quantity": "100 g",
    "measure": "2 unidades pequenas",
    "note": "Rico em vitamina C"
  },
  {
    "group": "Cítricas & Tropicais",
    "name": "Laranja",
    "quantity": "150 g",
    "measure": "1 unidade média",
    "note": "Consumir preferencialmente com o bagaço"
  },
  {
    "group": "Cítricas & Tropicais",
    "name": "Manga",
    "quantity": "100 g",
    "measure": "1/2 unidade média",
    "note": "Também usada nos pokes (40 g no poke)"
  },
  {
    "group": "Cítricas & Tropicais",
    "name": "Maracujá",
    "quantity": "100 g",
    "measure": "Polpa de 2 unidades",
    "note": "Pode ser consumido puro ou sobre iogurte"
  },
  {
    "group": "Cítricas & Tropicais",
    "name": "Mexerica / Tangerina",
    "quantity": "150 g",
    "measure": "1 unidade média",
    "note": "Prática e rica em fibras"
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Ameixa",
    "quantity": "120 g",
    "measure": "2 a 3 unidades",
    "note": "Rica em fibras"
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Cereja",
    "quantity": "100 g",
    "measure": "Aproximadamente 15 unidades",
    "note": "Rica em antioxidantes"
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Frutas vermelhas",
    "quantity": "150 g",
    "measure": "1 xícara",
    "note": "Mix de morango, amora, framboesa, etc."
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Mirtilo",
    "quantity": "100 g",
    "measure": "1/2 a 1 xícara (porção de 100 g)",
    "note": "Rico em antioxidantes"
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Morango",
    "quantity": "150 g",
    "measure": "1 xícara cheia",
    "note": "Usado também no overnight e creme de morango"
  },
  {
    "group": "Vermelhas & Roxas",
    "name": "Uva",
    "quantity": "100 g",
    "measure": "15 a 20 unidades",
    "note": "Fácil de porcionar"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Banana",
    "quantity": "80-90 g",
    "measure": "1 unidade pequena",
    "note": "Também usada nas panquecas e vitaminas"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Caqui",
    "quantity": "100 g",
    "measure": "1 unidade pequena",
    "note": "Fruta sazonal"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Goiaba",
    "quantity": "120 g",
    "measure": "1 unidade média",
    "note": "Alta saciedade"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Maçã",
    "quantity": "130 g",
    "measure": "1 unidade média",
    "note": "Prática para transportar"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Mamão",
    "quantity": "150 g",
    "measure": "1 fatia média",
    "note": "Auxilia no trânsito intestinal"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Melancia",
    "quantity": "200 g",
    "measure": "2 fatias médias",
    "note": "Alta concentração de água"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Melão",
    "quantity": "180 g",
    "measure": "2 fatias médias",
    "note": "Refrescante e leve"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Pera",
    "quantity": "130 g",
    "measure": "1 unidade média",
    "note": "Boa fonte de fibras"
  },
  {
    "group": "Dia a Dia & Leves",
    "name": "Pêssego",
    "quantity": "150 g",
    "measure": "2 unidades pequenas",
    "note": "Leve e refrescante"
  }
]

GUIDELINES = [
  "1. Planeje sua refeição livre: Escolha um momento para consumir algo de sua preferência, sem transformar o dia inteiro em exceção.",
  "2. Não fique em jejum: Não pule refeições antes ou depois para compensar. Mantenha sua rotina alimentar normalmente.",
  "3. Coma com atenção: Aproveite a refeição, mastigue devagar e respeite os sinais de fome e saciedade.",
  "4. Tenha equilíbrio nas escolhas: Se desejar pizza, hambúrguer, churrasco ou sobremesa, aproveite com moderação, evitando exageros.",
  "5. Evite o pensamento de tudo ou nada: Uma refeição fora do planejamento não compromete seus resultados; o que importa é a consistência.",
  "6. Não faça compensações: Evite restringir a alimentação no dia seguinte ou fazer exercícios físicos como forma de compensar.",
  "7. Cuidado com as bebidas: Prefira água e evite o consumo excessivo de refrigerantes, sucos açucarados e bebidas alcoólicas.",
  "8. Retome normalmente: Após a refeição livre, volte à alimentação habitual na próxima refeição, sem culpa ou preocupação.",
  "💛 Lembrete: Refeição livre não é dia livre. Aproveite os alimentos de que gosta e continue cuidando da sua saúde."
]

SUPPLEMENTS = [
  {
    "id": "whey",
    "name": "Whey / Beef Protein",
    "detail": "Growth, Dux ou New Millen"
  },
  {
    "id": "lavitan",
    "name": "Lavitan",
    "detail": "1 cápsula após almoço ou jantar"
  },
  {
    "id": "creatina",
    "name": "Creatina",
    "detail": "Uso diário constante"
  }
]

DEFAULT_SHOPPING = [
  {
    "id": "sh1",
    "sector": "Proteínas",
    "item": "Ovos",
    "status": "Comprar"
  },
  {
    "id": "sh2",
    "sector": "Proteínas",
    "item": "Peito de frango (filé / desfiar)",
    "status": "Comprar"
  },
  {
    "id": "sh3",
    "sector": "Proteínas",
    "item": "Carne bovina magra (patinho / coxão mole)",
    "status": "Comprar"
  },
  {
    "id": "sh4",
    "sector": "Proteínas",
    "item": "Filé de salmão",
    "status": "Comprar"
  },
  {
    "id": "sh5",
    "sector": "Proteínas",
    "item": "Whey protein ou beef protein (growth, dux, new millen)",
    "status": "Comprar"
  },
  {
    "id": "sh6",
    "sector": "Laticínios",
    "item": "Leite desnatado",
    "status": "Comprar"
  },
  {
    "id": "sh7",
    "sector": "Laticínios",
    "item": "Iogurte natural",
    "status": "Comprar"
  },
  {
    "id": "sh8",
    "sector": "Laticínios",
    "item": "Queijo minas frescal",
    "status": "Comprar"
  },
  {
    "id": "sh9",
    "sector": "Laticínios",
    "item": "Requeijão light",
    "status": "Comprar"
  },
  {
    "id": "sh10",
    "sector": "Laticínios",
    "item": "Queijo muçarela",
    "status": "Comprar"
  },
  {
    "id": "sh11",
    "sector": "Laticínios",
    "item": "Cream cheese",
    "status": "Comprar"
  },
  {
    "id": "sh12",
    "sector": "Laticínios",
    "item": "Queijo parmesão ralado",
    "status": "Comprar"
  },
  {
    "id": "sh13",
    "sector": "Carboidratos",
    "item": "Pão integral (fatias e hambúrguer)",
    "status": "Comprar"
  },
  {
    "id": "sh14",
    "sector": "Carboidratos",
    "item": "Pão sírio pequeno",
    "status": "Comprar"
  },
  {
    "id": "sh15",
    "sector": "Carboidratos",
    "item": "Goma de tapioca",
    "status": "Comprar"
  },
  {
    "id": "sh16",
    "sector": "Carboidratos",
    "item": "Flocos/farinha de milho (cuscuz)",
    "status": "Comprar"
  },
  {
    "id": "sh17",
    "sector": "Carboidratos",
    "item": "Aveia (farelo / farinha / flocos)",
    "status": "Comprar"
  },
  {
    "id": "sh18",
    "sector": "Carboidratos",
    "item": "Arroz branco/integral e arroz japonês",
    "status": "Comprar"
  },
  {
    "id": "sh19",
    "sector": "Carboidratos",
    "item": "Feijão",
    "status": "Comprar"
  },
  {
    "id": "sh20",
    "sector": "Carboidratos",
    "item": "Macarrão",
    "status": "Comprar"
  },
  {
    "id": "sh21",
    "sector": "Carboidratos",
    "item": "Batata (para air fryer)",
    "status": "Comprar"
  },
  {
    "id": "sh22",
    "sector": "Hortifrúti",
    "item": "Banana, morango, manga e frutas variadas",
    "status": "Comprar"
  },
  {
    "id": "sh23",
    "sector": "Hortifrúti",
    "item": "Folhas verdes (alface, rúcula, etc.)",
    "status": "Comprar"
  },
  {
    "id": "sh24",
    "sector": "Hortifrúti",
    "item": "Tomate, cebola, pepino, cenoura, abobrinha",
    "status": "Comprar"
  },
  {
    "id": "sh25",
    "sector": "Mercearia",
    "item": "Pasta de amendoim integral",
    "status": "Comprar"
  },
  {
    "id": "sh26",
    "sector": "Mercearia",
    "item": "Geleia zero açúcar",
    "status": "Comprar"
  },
  {
    "id": "sh27",
    "sector": "Mercearia",
    "item": "Cacau em pó 100%",
    "status": "Comprar"
  },
  {
    "id": "sh28",
    "sector": "Mercearia",
    "item": "Semente de chia e gergelim",
    "status": "Comprar"
  },
  {
    "id": "sh29",
    "sector": "Mercearia",
    "item": "Azeite de oliva extra virgem",
    "status": "Comprar"
  },
  {
    "id": "sh30",
    "sector": "Mercearia",
    "item": "Shoyu com teor reduzido de sódio",
    "status": "Comprar"
  },
  {
    "id": "sh31",
    "sector": "Mercearia",
    "item": "Molho de tomate natural",
    "status": "Comprar"
  },
  {
    "id": "sh32",
    "sector": "Mercearia",
    "item": "Café, canela, orégano, mostarda, fermento",
    "status": "Comprar"
  },
  {
    "id": "sh33",
    "sector": "Mercearia",
    "item": "Chocolate (20 g), bombom ou gelatina zero",
    "status": "Comprar"
  },
  {
    "id": "sh34",
    "sector": "Extras",
    "item": "Manteiga",
    "status": "Comprar"
  },
  {
    "id": "sh35",
    "sector": "Extras",
    "item": "Cebola",
    "status": "Comprar"
  },
  {
    "id": "sh36",
    "sector": "Extras",
    "item": "Leite",
    "status": "Comprar"
  },
  {
    "id": "sh37",
    "sector": "Extras",
    "item": "Alho",
    "status": "Comprar"
  }
]

DEFAULT_PLANNER = {
  "meals": {
    "Café da Manhã": [
      "Opção 1 - Ovos e Pão Integral",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "Almoço (12h)": [
      "Opção 1 - Prato Feito com Frango",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "Sobremesa": [
      "1 porção de fruta",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "Lanche da Tarde (16h)": [
      "Opção 2 - Mousse Proteico de Chocolate",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "Jantar": [
      "Opção 1 - Crepioca de Frango",
      "",
      "",
      "",
      "",
      "",
      ""
    ]
  },
  "water": [
    true,
    false,
    false,
    false,
    false,
    false,
    false
  ]
}
