
    // =========================================================================
    // =========================================================================
    // DADOS CARREGADOS VIA ./data.json
    // =========================================================================
    let MEAL_META = {};
    let MEAL_ORDER = [];
    let MENU_ITEMS = [];
    let LAB_SUGGESTIONS = [];
    let FRUITS = [];
    let GUIDELINES = [];
    let SUPPLEMENTS = [];
    let DEFAULT_SHOPPING = [];
    let DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    let MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    let DEFAULT_PLANNER = { meals: {}, water: [false, false, false, false, false, false, false] };
    let DEFAULT_BIKE_GOAL_KM = 10000;
    let DEFAULT_BIKE_RIDES = [];

    const FALLBACK_DATA = {"mealMeta": {"Café da Manhã": {"key": "cafe", "short": "Café", "horario": "Manhã", "objetivo": "Energia e proteína para iniciar o dia", "color": "#d97745", "icon": "sunrise"}, "Almoço (12h)": {"key": "almoco", "short": "Almoço", "horario": "12:00", "objetivo": "Refeição principal completa", "color": "#739e7a", "icon": "sun"}, "Sobremesa": {"key": "sobremesa", "short": "Sobremesa", "horario": "Pós-almoço", "objetivo": "Doce controlado ou fruta", "color": "#c47b8c", "icon": "candy"}, "Lanche da Tarde (16h)": {"key": "lanche", "short": "Lanche", "horario": "16:00", "objetivo": "Praticidade e aporte proteico", "color": "#9f8bb5", "icon": "coffee"}, "Jantar": {"key": "jantar", "short": "Jantar", "horario": "Noite", "objetivo": "Refeições leves, práticas ou especiais", "color": "#6c96b2", "icon": "moon"}}, "menuItems": [{"id": "c1", "meal": "Café da Manhã", "option": "Opção 1", "name": "Ovos e Pão Integral", "ingredients": ["Ovos mexidos: 2 unidades (100 g)", "Pão integral: 2 fatias (50 g)", "Tomate: à vontade", "Café: 100 ml", "Leite desnatado: 150 ml"], "tip": "Refeição salgada clássica e prática.", "profile": "Salgado", "isNew": false}, {"id": "c2", "meal": "Café da Manhã", "option": "Opção 2", "name": "Panqueca de Banana", "ingredients": ["Banana: 1 unidade média (80 g)", "Ovo: 1 unidade", "Farelo de aveia: 30 g", "Canela: a gosto", "Pasta de amendoim integral: 10 g OU Geleia zero: 20 g", "Café com leite: 200 ml"], "tip": "Amassar a banana, adicionar o ovo e a aveia. Misturar e dourar em frigideira antiaderente.", "profile": "Doce", "isNew": false}, {"id": "c3", "meal": "Café da Manhã", "option": "Opção 3", "name": "Cuscuz com Ovos", "ingredients": ["Cuscuz de milho cozido: 100 g", "Ovos: 2 unidades", "Queijo minas frescal: 30 g", "Café: 100 ml"], "tip": "Opção sem glúten, rápida e com boa saciedade.", "profile": "Salgado", "isNew": false}, {"id": "c4", "meal": "Café da Manhã", "option": "Opção 4", "name": "Tapioca Recheada", "ingredients": ["Goma de tapioca: 50 g", "Frango desfiado: 80 g", "Requeijão light: 20 g", "Café com leite: 200 ml"], "tip": "Rechear a tapioca com o frango e o requeijão light.", "profile": "Salgado", "isNew": false}, {"id": "a1", "meal": "Almoço (12h)", "option": "Opção 1", "name": "Prato Feito com Frango", "ingredients": ["Arroz cozido: 80 g", "Feijão: 80 g", "Filé de frango grelhado: 150 g", "Legumes cozidos: 150 g", "Salada verde: à vontade", "Azeite: 5 ml"], "tip": "Finalizar a salada ou os legumes com os 5 ml de azeite.", "profile": "Tradicional", "isNew": false}, {"id": "a2", "meal": "Almoço (12h)", "option": "Opção 2", "name": "Carne Bovina Magra", "ingredients": ["Arroz cozido: 80 g", "Feijão: 80 g", "Patinho ou coxão mole: 130 g", "Legumes refogados: 150 g", "Salada verde: à vontade"], "tip": "Preparar a carne grelhada, cozida ou moída.", "profile": "Tradicional", "isNew": false}, {"id": "a3", "meal": "Almoço (12h)", "option": "Opção 3", "name": "Macarrão com Frango", "ingredients": ["Macarrão cozido: 100 g", "Frango desfiado: 130 g", "Molho de tomate natural: 80 g", "Abobrinha ou cenoura: 150 g", "Parmesão ralado: 10 g"], "tip": "Envolver o macarrão no molho natural com frango e legumes.", "profile": "Massa", "isNew": false}, {"id": "a4", "meal": "Almoço (12h)", "option": "Opção 4", "name": "Poke de Salmão", "ingredients": ["Arroz japonês cozido: 90 g", "Salmão grelhado: 100 g", "Manga: 40 g | Pepino: 50 g", "Cenoura: 40 g | Edamame: 40 g", "Gergelim: 5 g", "Shoyu reduzido em sódio: 10 ml"], "tip": "Montar em tigela (bowl) e finalizar com gergelim e shoyu light.", "profile": "Oriental", "isNew": false}, {"id": "a5", "meal": "Almoço (12h)", "option": "Opção 5", "name": "Poke de Frango", "ingredients": ["Arroz japonês cozido: 120 g", "Frango grelhado em cubos: 130 g", "Manga: 40 g | Pepino: 50 g", "Cenoura: 40 g", "Cream cheese: 20 g | Gergelim: 5 g"], "tip": "Montar em tigela (bowl) com o frango em cubos.", "profile": "Oriental", "isNew": false}, {"id": "s1", "meal": "Sobremesa", "option": "Única", "name": "Escolher 1 Opção", "ingredients": ["1 porção de fruta (ver aba Frutas & guia)", "OU Chocolate: 20 g", "OU 1 bombom", "OU Gelatina zero"], "tip": "Escolher apenas 1 das opções após o almoço.", "profile": "Doce / Fruta", "isNew": false}, {"id": "l1", "meal": "Lanche da Tarde (16h)", "option": "Opção 1", "name": "Panqueca Proteica de Banana", "ingredients": ["Ovo: 1 unidade (50 g)", "Banana: 1 unidade pequena (80 g)", "Whey protein: 25 g", "Aveia: 20 g", "Canela: a gosto"], "tip": "Amassar a banana, misturar os ingredientes e dourar em frigideira antiaderente.", "profile": "Doce / Proteico", "isNew": false}, {"id": "l2", "meal": "Lanche da Tarde (16h)", "option": "Opção 2", "name": "Mousse Proteico de Chocolate", "ingredients": ["Iogurte natural: 170 g", "Whey protein: 20 g", "Cacau em pó: 5 g", "Adoçante: a gosto"], "tip": "Misturar bem e deixar na geladeira por 30 minutos.", "profile": "Doce / Gelado", "isNew": false}, {"id": "l3", "meal": "Lanche da Tarde (16h)", "option": "Opção 3", "name": "Overnight Proteico", "ingredients": ["Iogurte natural: 170 g", "Whey protein: 20 g", "Aveia: 30 g", "Morangos: 80 g", "Leite: 50 ml"], "tip": "Misturar tudo em um pote e deixar na geladeira durante a noite.", "profile": "Doce / Gelado", "isNew": false}, {"id": "l4", "meal": "Lanche da Tarde (16h)", "option": "Opção 4", "name": "Sanduíche Natural", "ingredients": ["Pão integral: 2 fatias (50 g)", "Frango desfiado: 80 g", "Requeijão light: 20 g", "Alface e tomate"], "tip": "Opção prática para transportar e comer fora de casa.", "profile": "Salgado", "isNew": false}, {"id": "l5", "meal": "Lanche da Tarde (16h)", "option": "Opção 5", "name": "Creme de Morango", "ingredients": ["Iogurte natural: 170 g", "Whey protein baunilha: 20 g", "Morangos: 100 g", "Chia: 10 g"], "tip": "Misturar os ingredientes e deixar gelar antes de consumir.", "profile": "Doce / Gelado", "isNew": false}, {"id": "l6", "meal": "Lanche da Tarde (16h)", "option": "Opção 6", "name": "Bolinho Proteico de Caneca", "ingredients": ["Ovo: 1 unidade | Whey protein: 20 g", "Farinha de aveia: 20 g", "Cacau em pó: 5 g", "Leite: 30 ml | Fermento: 3 g"], "tip": "Misturar tudo na caneca e levar ao micro-ondas por ~1 min e 30 seg.", "profile": "Doce / Quente", "isNew": false}, {"id": "l7", "meal": "Lanche da Tarde (16h)", "option": "Opção 7", "name": "Vitamina Proteica", "ingredients": ["Leite desnatado: 200 ml", "Banana: 80 g", "Whey protein: 20 g", "Pasta de amendoim: 10 g"], "tip": "Bater todos os ingredientes no liquidificador.", "profile": "Líquido", "isNew": false}, {"id": "j1", "meal": "Jantar", "option": "Opção 1", "name": "Crepioca de Frango", "ingredients": ["Ovo: 1 unidade", "Goma de tapioca: 50 g", "Frango desfiado: 100 g", "Muçarela: 20 g", "Salada verde: à vontade"], "tip": "Misturar ovo e tapioca, dourar na frigideira e rechear.", "profile": "Salgado / Rápido", "isNew": false}, {"id": "j2", "meal": "Jantar", "option": "Opção 2", "name": "Omelete Completo", "ingredients": ["Ovos: 2 unidades", "Frango desfiado: 80 g", "Legumes: 100 g", "Pão integral: 2 fatias (50 g)"], "tip": "Preparar o omelete recheado e acompanhar com o pão integral.", "profile": "Salgado / Rápido", "isNew": false}, {"id": "j3", "meal": "Jantar", "option": "Opção 3", "name": "Prato Tradicional", "ingredients": ["Arroz cozido: 100 g", "Feijão: 70 g", "Carne bovina magra: 120 g", "Legumes: 150 g", "Salada verde: à vontade"], "tip": "Refeição completa para quem prefere comida de panela à noite.", "profile": "Tradicional", "isNew": false}, {"id": "j4", "meal": "Jantar", "option": "Opção 4", "name": "Pizza de Pão Sírio", "ingredients": ["Pão sírio pequeno: 1 unidade (50 g)", "Frango desfiado: 100 g", "Muçarela: 30 g", "Tomate e orégano: a gosto"], "tip": "Montar a pizza e levar à air fryer até derreter o queijo.", "profile": "Lanche / Air Fryer", "isNew": false}, {"id": "j5", "meal": "Jantar", "option": "Opção 5", "name": "Hambúrguer Artesanal", "ingredients": ["Pão de hambúrguer integral: 50 g", "Hambúrguer caseiro de patinho: 100 g", "Muçarela: 20 g", "Alface, tomate, cebola e mostarda", "Batata na air fryer: 150 g"], "tip": "Grelhar o hambúrguer de patinho e assar as batatas na air fryer.", "profile": "Lanche / Air Fryer", "isNew": false}, {"id": "j6", "meal": "Jantar", "option": "Opção 6", "name": "Jantar Japonês", "ingredients": ["Sashimi de salmão: 120 g", "Sushi ou niguiris: 4 unidades", "Sunomono: 1 porção", "Shoyu reduzido em sódio: até 10 ml"], "tip": "Preferir preparações sem fritura e controlar o excesso de molhos.", "profile": "Oriental", "isNew": false}, {"id": "j7", "meal": "Jantar", "option": "Opção 7", "name": "Torta de Frango de Frigideira", "ingredients": ["Ovo: 1 unidade", "Goma de tapioca: 40 g", "Frango desfiado: 100 g", "Muçarela: 20 g", "Tomate e temperos naturais"], "tip": "Misturar o ovo com a tapioca, juntar o recheio e dourar em frigideira antiaderente.", "profile": "Salgado / Rápido", "isNew": false}], "labSuggestions": [{"id": "n1", "meal": "Café da Manhã", "option": "Extra", "name": "Mingau Proteico de Aveia & Banana", "ingredients": ["Aveia em flocos ou farelo", "Leite desnatado", "Banana amassada + canela", "Whey protein (após desligar o fogo)"], "tip": "Cozinhe a aveia com leite e canela; adicione o whey fora do fogo para não empelotar.", "profile": "Doce / Quente", "isNew": true}, {"id": "n2", "meal": "Café da Manhã", "option": "Extra", "name": "Wrap de Tapioca com Ovo e Minas", "ingredients": ["Goma de tapioca", "Ovos mexidos bem temperados", "Queijo minas frescal em cubinhos", "Tomate e orégano"], "tip": "Dobre a tapioca com os ovos mexidos ainda úmidos para derreter levemente o queijo.", "profile": "Salgado / Rápido", "isNew": true}, {"id": "n3", "meal": "Almoço (12h)", "option": "Extra", "name": "Strogonoff Fit de Iogurte Natural", "ingredients": ["Frango em cubos ou desfiado", "Molho de tomate natural", "Iogurte natural (no lugar do creme de leite)", "Alho, cebola e mostarda"], "tip": "Refogue o frango e o molho; desligue o fogo antes de misturar o iogurte natural.", "profile": "Tradicional", "isNew": true}, {"id": "n4", "meal": "Almoço (12h)", "option": "Extra", "name": "Bowl Oriental de Patinho Moído", "ingredients": ["Patinho moído com shoyu light", "Arroz japonês ou tradicional", "Cenoura ralada e pepino fatiado", "Gergelim salpicado"], "tip": "Variação econômica para o poke, usando alho, cebola e shoyu reduzido em sódio.", "profile": "Oriental", "isNew": true}, {"id": "n5", "meal": "Lanche da Tarde (16h)", "option": "Extra", "name": "Iogurte Bowl Crocante de Frutas", "ingredients": ["Iogurte natural gelado", "Whey protein sabor baunilha ou chocolate", "Morango e banana fatiados", "Chia + aveia para textura"], "tip": "Sirva em tigela gelada — rápido, refrescante e com boa saciedade.", "profile": "Doce / Gelado", "isNew": true}, {"id": "n6", "meal": "Lanche da Tarde (16h)", "option": "Extra", "name": "Torrada Integral com Pasta de Amendoim", "ingredients": ["Pão integral tostado", "Pasta de amendoim integral", "Banana em rodelas", "Canela por cima"], "tip": "Se quiser mais doce, finalize com uma camada fina de geleia zero açúcar.", "profile": "Doce / Rápido", "isNew": true}, {"id": "n7", "meal": "Jantar", "option": "Extra", "name": "Beirute Fit no Pão Sírio", "ingredients": ["Pão sírio aberto e recheado", "Frango desfiado ou patinho", "Muçarela + requeijão light", "Alface, tomate e cebola"], "tip": "Leve à air fryer ou sanduicheira só para derreter o queijo e dourar a borda.", "profile": "Lanche / Air Fryer", "isNew": true}, {"id": "n8", "meal": "Jantar", "option": "Extra", "name": "Escondidinho Rápido de Patinho", "ingredients": ["Batata amassada (cozida ou da air fryer)", "Patinho moído com molho de tomate natural", "Muçarela ou parmesão para gratinar", "Orégano e cheiro-verde"], "tip": "Monte em pote individual e finalize na air fryer até dourar.", "profile": "Tradicional", "isNew": true}, {"id": "n9", "meal": "Jantar", "option": "Extra", "name": "Wrap de Folhas Verdes com Frango", "ingredients": ["Folhas grandes de alface como base", "Frango desfiado com requeijão light", "Cenoura ralada e tomate picado", "Mostarda ou azeite com limão"], "tip": "Jantar ultraleve para dias de menos fome.", "profile": "Salgado / Leve", "isNew": true}, {"id": "n10", "meal": "Jantar", "option": "Extra", "name": "Omelete Pizza na Frigideira", "ingredients": ["Ovos batidos com orégano", "Molho de tomate natural por cima", "Frango desfiado + muçarela", "Tomate em rodelas"], "tip": "Tampe a frigideira em fogo baixo para assar a base e derreter o queijo.", "profile": "Salgado / Rápido", "isNew": true}], "fruits": [{"group": "Cítricas & Tropicais", "name": "Abacaxi", "qty": "120 g", "measure": "2 fatias médias", "note": "Ótima opção digestiva pós-almoço"}, {"group": "Cítricas & Tropicais", "name": "Kiwi", "qty": "100 g", "measure": "2 unidades pequenas", "note": "Rico em vitamina C"}, {"group": "Cítricas & Tropicais", "name": "Laranja", "qty": "150 g", "measure": "1 unidade média", "note": "Consumir preferencialmente com o bagaço"}, {"group": "Cítricas & Tropicais", "name": "Manga", "qty": "100 g", "measure": "1/2 unidade média", "note": "Também usada nos pokes (40 g no poke)"}, {"group": "Cítricas & Tropicais", "name": "Maracujá", "qty": "100 g", "measure": "Polpa de 2 unidades", "note": "Pode ser consumido puro ou sobre iogurte"}, {"group": "Cítricas & Tropicais", "name": "Mexerica / Tangerina", "qty": "150 g", "measure": "1 unidade média", "note": "Prática e rica em fibras"}, {"group": "Vermelhas & Roxas", "name": "Ameixa", "qty": "120 g", "measure": "2 a 3 unidades", "note": "Rica em fibras"}, {"group": "Vermelhas & Roxas", "name": "Cereja", "qty": "100 g", "measure": "Aproximadamente 15 unidades", "note": "Rica em antioxidantes"}, {"group": "Vermelhas & Roxas", "name": "Frutas vermelhas", "qty": "150 g", "measure": "1 xícara", "note": "Mix de morango, amora, framboesa, etc."}, {"group": "Vermelhas & Roxas", "name": "Mirtilo", "qty": "100 g", "measure": "1/2 a 1 xícara (porção de 100 g)", "note": "Rico em antioxidantes"}, {"group": "Vermelhas & Roxas", "name": "Morango", "qty": "150 g", "measure": "1 xícara cheia", "note": "Usado também no overnight e creme de morango"}, {"group": "Vermelhas & Roxas", "name": "Uva", "qty": "100 g", "measure": "15 a 20 unidades", "note": "Fácil de porcionar"}, {"group": "Dia a Dia & Leves", "name": "Banana", "qty": "80-90 g", "measure": "1 unidade pequena", "note": "Também usada nas panquecas e vitaminas"}, {"group": "Dia a Dia & Leves", "name": "Caqui", "qty": "100 g", "measure": "1 unidade pequena", "note": "Fruta sazonal"}, {"group": "Dia a Dia & Leves", "name": "Goiaba", "qty": "120 g", "measure": "1 unidade média", "note": "Alta saciedade"}, {"group": "Dia a Dia & Leves", "name": "Maçã", "qty": "130 g", "measure": "1 unidade média", "note": "Prática para transportar"}, {"group": "Dia a Dia & Leves", "name": "Mamão", "qty": "150 g", "measure": "1 fatia média", "note": "Auxilia no trânsito intestinal"}, {"group": "Dia a Dia & Leves", "name": "Melancia", "qty": "200 g", "measure": "2 fatias médias", "note": "Alta concentração de água"}, {"group": "Dia a Dia & Leves", "name": "Melão", "qty": "180 g", "measure": "2 fatias médias", "note": "Refrescante e leve"}, {"group": "Dia a Dia & Leves", "name": "Pera", "qty": "130 g", "measure": "1 unidade média", "note": "Boa fonte de fibras"}, {"group": "Dia a Dia & Leves", "name": "Pêssego", "qty": "150 g", "measure": "2 unidades pequenas", "note": "Leve e refrescante"}], "guidelines": ["1. Planeje sua refeição livre: Escolha um momento para consumir algo de sua preferência, sem transformar o dia inteiro em exceção.", "2. Não fique em jejum: Não pule refeições antes ou depois para compensar. Mantenha sua rotina alimentar normalmente.", "3. Coma com atenção: Aproveite a refeição, mastigue devagar e respeite os sinais de fome e saciedade.", "4. Tenha equilíbrio nas escolhas: Se desejar pizza, hambúrguer, churrasco ou sobremesa, aproveite com moderação, evitando exageros.", "5. Evite o pensamento de tudo ou nada: Uma refeição fora do planejamento não compromete seus resultados; o que importa é a consistência.", "6. Não faça compensações: Evite restringir a alimentação no dia seguinte ou fazer exercícios físicos como forma de compensar.", "7. Cuidado com as bebidas: Prefira água e evite o consumo excessivo de refrigerantes, sucos açucarados e bebidas alcoólicas.", "8. Retome normalmente: Após a refeição livre, volte à alimentação habitual na próxima refeição, sem culpa ou preocupação."], "supplements": [{"id": "whey", "name": "Whey / Beef Protein", "detail": "Growth, Dux ou New Millen"}, {"id": "lavitan", "name": "Lavitan", "detail": "1 cápsula após almoço ou jantar"}, {"id": "creatina", "name": "Creatina", "detail": "Uso diário constante"}, {"id": "reconter", "name": "reconter", "detail": "uso diario constante"}], "defaultShopping": [{"id": "sh1", "sector": "Proteínas", "item": "Ovos", "status": "Comprar"}, {"id": "sh2", "sector": "Proteínas", "item": "Peito de frango (filé / desfiar)", "status": "Comprar"}, {"id": "sh3", "sector": "Proteínas", "item": "Carne bovina magra (patinho / coxão mole)", "status": "Comprar"}, {"id": "sh4", "sector": "Proteínas", "item": "Filé de salmão", "status": "Comprar"}, {"id": "sh5", "sector": "Proteínas", "item": "Whey protein ou Beef protein (Growth, Dux, New Millen)", "status": "Comprar"}, {"id": "sh6", "sector": "Laticínios", "item": "Leite desnatado", "status": "Comprar"}, {"id": "sh7", "sector": "Laticínios", "item": "Iogurte natural", "status": "Comprar"}, {"id": "sh8", "sector": "Laticínios", "item": "Queijo minas frescal", "status": "Comprar"}, {"id": "sh9", "sector": "Laticínios", "item": "Requeijão light", "status": "Comprar"}, {"id": "sh10", "sector": "Laticínios", "item": "Queijo muçarela", "status": "Comprar"}, {"id": "sh11", "sector": "Laticínios", "item": "Cream cheese", "status": "Comprar"}, {"id": "sh12", "sector": "Laticínios", "item": "Queijo parmesão ralado", "status": "Comprar"}, {"id": "sh13", "sector": "Carboidratos", "item": "Pão integral (fatias e hambúrguer)", "status": "Comprar"}, {"id": "sh14", "sector": "Carboidratos", "item": "Pão sírio pequeno", "status": "Comprar"}, {"id": "sh15", "sector": "Carboidratos", "item": "Goma de tapioca", "status": "Comprar"}, {"id": "sh16", "sector": "Carboidratos", "item": "Flocos/farinha de milho (cuscuz)", "status": "Comprar"}, {"id": "sh17", "sector": "Carboidratos", "item": "Aveia (farelo / farinha / flocos)", "status": "Comprar"}, {"id": "sh18", "sector": "Carboidratos", "item": "Arroz branco/integral e arroz japonês", "status": "Comprar"}, {"id": "sh19", "sector": "Carboidratos", "item": "Feijão", "status": "Comprar"}, {"id": "sh20", "sector": "Carboidratos", "item": "Macarrão", "status": "Comprar"}, {"id": "sh21", "sector": "Carboidratos", "item": "Batata (para air fryer)", "status": "Comprar"}, {"id": "sh22", "sector": "Hortifrúti", "item": "Banana, morango, manga e frutas variadas", "status": "Comprar"}, {"id": "sh23", "sector": "Hortifrúti", "item": "Folhas verdes (alface, rúcula, etc.)", "status": "Comprar"}, {"id": "sh24", "sector": "Hortifrúti", "item": "Tomate, cebola, pepino, cenoura, abobrinha", "status": "Comprar"}, {"id": "sh25", "sector": "Mercearia", "item": "Pasta de amendoim integral", "status": "Comprar"}, {"id": "sh26", "sector": "Mercearia", "item": "Geleia zero açúcar", "status": "Comprar"}, {"id": "sh27", "sector": "Mercearia", "item": "Cacau em pó 100%", "status": "Comprar"}, {"id": "sh28", "sector": "Mercearia", "item": "Semente de chia e gergelim", "status": "Comprar"}, {"id": "sh29", "sector": "Mercearia", "item": "Azeite de oliva extra virgem", "status": "Comprar"}, {"id": "sh30", "sector": "Mercearia", "item": "Shoyu com teor reduzido de sódio", "status": "Comprar"}, {"id": "sh31", "sector": "Mercearia", "item": "Molho de tomate natural", "status": "Comprar"}, {"id": "sh32", "sector": "Mercearia", "item": "Café, canela, orégano, mostarda, fermento", "status": "Comprar"}, {"id": "sh33", "sector": "Mercearia", "item": "Chocolate (20 g), bombom ou gelatina zero", "status": "Comprar"}, {"id": "sh34", "sector": "Extras", "item": "Manteiga", "status": "Comprar"}, {"id": "sh35", "sector": "Extras", "item": "Cebola", "status": "Comprar"}, {"id": "sh36", "sector": "Extras", "item": "Leite", "status": "Comprar"}, {"id": "sh37", "sector": "Extras", "item": "Alho", "status": "Comprar"}], "days": ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"], "monthNames": ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"], "defaultPlanner": {"meals": {"Café da Manhã": ["Opção 1 - Ovos e Pão Integral", "", "", "", "", "", ""], "Almoço (12h)": ["Opção 1 - Prato Feito com Frango", "", "", "", "", "", ""], "Sobremesa": ["1 porção de fruta", "", "", "", "", "", ""], "Lanche da Tarde (16h)": ["Opção 2 - Mousse Proteico de Chocolate", "", "", "", "", "", ""], "Jantar": ["Opção 1 - Crepioca de Frango", "", "", "", "", "", ""]}, "water": [true, false, false, false, false, false, false]}, "defaultBikeGoalKm": 10000, "defaultBikeRides": [{"id": "bike_2026_12_05", "date": "2026-12-05", "duration": "00:31:37", "distanceKm": 10, "notes": "POS ACADEMIA E ALMOÇO"}, {"id": "bike_2026_12_07", "date": "2026-12-07", "duration": "00:31:09", "distanceKm": 10, "notes": "A NOITE EM JEJUM"}, {"id": "bike_2026_12_17", "date": "2026-12-17", "duration": "00:22:09", "distanceKm": 6.76, "notes": "POS ALMOÇO"}]};

    function applyAppData(d) {
      MEAL_META = d.mealMeta || {};
      MEAL_ORDER = Object.keys(MEAL_META);
      MENU_ITEMS = Array.isArray(d.menuItems) ? d.menuItems : [];
      LAB_SUGGESTIONS = Array.isArray(d.labSuggestions) ? d.labSuggestions : [];
      FRUITS = Array.isArray(d.fruits) ? d.fruits : [];
      GUIDELINES = Array.isArray(d.guidelines) ? d.guidelines : [];
      SUPPLEMENTS = Array.isArray(d.supplements) ? d.supplements : [];
      DEFAULT_SHOPPING = Array.isArray(d.defaultShopping) ? d.defaultShopping : [];
      if (Array.isArray(d.days) && d.days.length) DAYS = d.days;
      if (Array.isArray(d.monthNames) && d.monthNames.length) MONTH_NAMES = d.monthNames;
      if (d.defaultPlanner && d.defaultPlanner.meals) DEFAULT_PLANNER = d.defaultPlanner;
      if (Number(d.defaultBikeGoalKm) > 0) DEFAULT_BIKE_GOAL_KM = Number(d.defaultBikeGoalKm);
      DEFAULT_BIKE_RIDES = Array.isArray(d.defaultBikeRides) ? d.defaultBikeRides : [];
    }

    // Carrega os dados padrão imediatamente (fallback para preview/file://)
    applyAppData(FALLBACK_DATA);

    async function loadAppData() {
      try {
        const res = await fetch('./data.json', { cache: 'no-store' });
        if (!res.ok) return false;
        const d = await res.json();
        applyAppData(d);
        return true;
      } catch (err) {
        // Sem servidor HTTP (ex.: preview ou file://) -> mantém os dados de fallback embutidos
        return false;
      }
    }

    // =========================================================================
    // ESTADO & PERSISTÊNCIA
    // =========================================================================
    const SESSION_KEY = 'diario_alimentar_session_v1';
    const CFG_KEY = 'diario_alimentar_supa_cfg_v1';

    function loadSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }
    function saveSession(sess) {
      try {
        if (sess) localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
        else localStorage.removeItem(SESSION_KEY);
      } catch (e) {}
    }
    function loadSupaConfig() {
      if (SUPABASE_CONFIG.url && SUPABASE_CONFIG.key) return { ...SUPABASE_CONFIG };
      try {
        const raw = localStorage.getItem(CFG_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { url: '', key: '' };
    }
    function saveSupaConfig(cfg) {
      try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {}
    }

    let currentSession = loadSession();
    let localMode = false;
    let STORAGE_KEY = currentSession && currentSession.userId
      ? `nutri_os_user_${currentSession.userId}`
      : 'nutri_os_debora_v3_state';

    function todayIso() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function loadState() {
      const today = todayIso();
      const base = {
        lastActiveDate: today,
        waterMl: 0,
        mealsDone: { 'Café da Manhã': false, 'Almoço (12h)': false, 'Sobremesa': false, 'Lanche da Tarde (16h)': false, 'Jantar': false },
        suppsDone: SUPPLEMENTS.reduce((acc, s) => { acc[s.id] = false; return acc; }, {}),
        planner: JSON.parse(JSON.stringify(DEFAULT_PLANNER)),
        shopping: JSON.parse(JSON.stringify(DEFAULT_SHOPPING)),
        history: {},
        bikeGoalKm: DEFAULT_BIKE_GOAL_KM,
        bikeRides: JSON.parse(JSON.stringify(DEFAULT_BIKE_RIDES)),
        offPlanLogs: [],
        supabase: { url: '', key: '', accessToken: '', refreshToken: '', userEmail: '', userId: '' },
      };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return base;
        const parsed = JSON.parse(raw);
        const merged = {
          ...base,
          ...parsed,
          mealsDone: { ...base.mealsDone, ...(parsed.mealsDone || {}) },
          suppsDone: { ...base.suppsDone, ...(parsed.suppsDone || {}) },
          planner: parsed.planner && parsed.planner.meals && Object.keys(parsed.planner.meals).length ? parsed.planner : base.planner,
          shopping: Array.isArray(parsed.shopping) && parsed.shopping.length ? parsed.shopping : base.shopping,
          history: parsed.history && typeof parsed.history === 'object' ? parsed.history : {},
          bikeGoalKm: Number(parsed.bikeGoalKm) > 0 ? Number(parsed.bikeGoalKm) : DEFAULT_BIKE_GOAL_KM,
          bikeRides: Array.isArray(parsed.bikeRides) ? parsed.bikeRides : JSON.parse(JSON.stringify(DEFAULT_BIKE_RIDES)),
          offPlanLogs: Array.isArray(parsed.offPlanLogs) ? parsed.offPlanLogs : [],
          supabase: parsed.supabase && typeof parsed.supabase === 'object' ? parsed.supabase : { url: '', key: '' },
        };
        if (merged.lastActiveDate !== today) {
          merged.waterMl = 0;
          merged.mealsDone = { ...base.mealsDone };
          merged.suppsDone = { ...base.suppsDone };
          merged.lastActiveDate = today;
        }
        return merged;
      } catch (e) {
        return base;
      }
    }

    let state = loadState();
    const nowDt = new Date();
    let ui = {
      activeTab: 'cockpit',
      menuMeal: 'Todas',
      menuProfile: 'Todos',
      menuSearch: '',
      labMeal: 'Todas',
      fruitGroup: 'Todos',
      fruitSearch: '',
      shopFilter: 'all',
      histYear: nowDt.getFullYear(),
      histMonth: nowDt.getMonth(),
      bikeSortDesc: true,
      bikeChartMode: 'dist',
    };
    let histChartInstance = null;
    let bikeChartInstance = null;

    function syncTodayToHistory() {
      const today = todayIso();
      state.lastActiveDate = today;
      state.history[today] = {
        date: today,
        waterMl: Number(state.waterMl) || 0,
        mealsDone: { ...state.mealsDone },
        suppsDone: { ...state.suppsDone },
      };
    }

    function saveState(skipCloudPush = false) {
      syncTodayToHistory();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      if (!skipCloudPush && state.supabase && state.supabase.accessToken) {
        scheduleAutoPush(todayIso());
      }
    }

    let __pushTimers = {};
    function setSyncStatus(txt) {
      const el = document.getElementById('supa-status');
      if (el) el.textContent = txt;
      const dot = document.getElementById('hdr-sync-dot');
      const htxt = document.getElementById('hdr-sync-txt');
      if (!dot || !htxt) return;
      const low = String(txt || '').toLowerCase();
      dot.classList.remove('sync-pulse');
      if (low.includes('sincronizando') || low.includes('buscando')) {
        dot.style.background = '#c2a85b';
        dot.classList.add('sync-pulse');
        htxt.textContent = 'Sincronizando...';
      } else if (low.includes('sincronizado')) {
        dot.style.background = '#739e7a';
        htxt.textContent = 'Salvo';
      } else if (low.includes('offline') || low.includes('falha')) {
        dot.style.background = '#c47b8c';
        htxt.textContent = 'Offline';
      } else {
        dot.style.background = '#8d8980';
        htxt.textContent = state.supabase && state.supabase.accessToken ? 'Conectado' : 'Local';
      }
    }

    function nowClock() {
      const d = new Date();
      return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }

    function scheduleAutoPush(dateStr) {
      if (!state.supabase || !state.supabase.accessToken) return;
      setSyncStatus('Sincronizando...');
      clearTimeout(__pushTimers[dateStr]);
      __pushTimers[dateStr] = setTimeout(() => {
        pushDayToSupabase(dateStr, true);
      }, 700);
    }

    async function pushDayToSupabase(dateStr, silent = false) {
      const rec = state.history[dateStr];
      if (!rec) return null;
      const res = await supabaseRequest('nutri_daily_logs?on_conflict=user_id,log_date', 'POST', {
        log_date: dateStr,
        water_ml: Number(rec.waterMl) || 0,
        meals_done: rec.mealsDone || {},
        supps_done: rec.suppsDone || {},
      });
      if (res) {
        setSyncStatus(`Sincronizado às ${nowClock()}`);
        if (!silent) showToast('Dia enviado.');
      } else {
        setSyncStatus('Falha ao sincronizar (salvo local)');
      }
      return res;
    }

    async function pullFromSupabase(silent = false) {
      if (!state.supabase || !state.supabase.accessToken) return null;
      setSyncStatus('Buscando nuvem...');
      const rows = await supabaseRequest('nutri_daily_logs?select=log_date,water_ml,meals_done,supps_done&order=log_date.desc&limit=120', 'GET');
      if (Array.isArray(rows)) {
        const today = todayIso();
        rows.forEach(r => {
          state.history[r.log_date] = {
            date: r.log_date,
            waterMl: r.water_ml || 0,
            mealsDone: r.meals_done || {},
            suppsDone: r.supps_done || {},
          };
        });
        if (state.history[today]) {
          state.waterMl = state.history[today].waterMl;
          state.mealsDone = { ...state.mealsDone, ...(state.history[today].mealsDone || {}) };
          state.suppsDone = { ...state.suppsDone, ...(state.history[today].suppsDone || {}) };
        }
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
        renderAll();
        setSyncStatus(`Sincronizado às ${nowClock()}`);
        pullBikeRidesFromSupabase();
        if (!silent) showToast(`${rows.length} dia(s) baixado(s).`);
        return rows;
      }
      setSyncStatus('Offline (usando dados locais)');
      return null;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-text').textContent = msg;
      t.classList.remove('opacity-0', 'translate-y-3');
      t.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        t.classList.add('opacity-0', 'translate-y-3');
        t.classList.remove('opacity-100', 'translate-y-0');
      }, 2200);
    }

    function openModal(kicker, title, htmlContent) {
      document.getElementById('modal-kicker').textContent = kicker;
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = htmlContent;
      const ov = document.getElementById('modal-overlay');
      ov.classList.remove('hidden');
      ov.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function closeModal() {
      const ov = document.getElementById('modal-overlay');
      ov.classList.add('hidden');
      ov.classList.remove('flex');
    }

    function switchTab(tab) {
      ui.activeTab = tab;
      document.querySelectorAll('.tab-panel').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById('tab-' + tab);
      if (target) target.classList.remove('hidden');
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('tab-active', btn.dataset.tab === tab);
      });
      const moreTabs = ['lab', 'planejador', 'frutas', 'historico'];
      document.querySelectorAll('[data-mnav]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.mnav === tab);
      });
      const moreBtn = document.getElementById('btn-mnav-more');
      if (moreBtn) moreBtn.classList.toggle('is-active', moreTabs.includes(tab));
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // =========================================================================
    // HOJE (COCKPIT)
    // =========================================================================
    function renderCockpit() {
      const goal = 2500;
      const ml = Math.max(0, state.waterMl);
      const pct = Math.min(100, (ml / goal) * 100);

      document.getElementById('water-liters').textContent = (ml / 1000).toFixed(1).replace('.', ',');
      document.getElementById('water-bar').style.width = pct + '%';
      const cupEl = document.getElementById('water-cup-fill');
      if (cupEl) cupEl.style.height = Math.min(100, pct) + '%';
      document.getElementById('hdr-water').textContent = `${ml} / ${goal} ml`;
      document.getElementById('water-status-msg').textContent = ml >= goal
        ? 'Meta de 2,5 L atingida.'
        : `Faltam ${(goal - ml).toLocaleString('pt-BR')} ml para a meta.`;

      const filled = Math.floor(ml / 250);
      const cupsEl = document.getElementById('water-cups');
      cupsEl.innerHTML = Array.from({ length: 10 }, (_, i) => {
        const on = i < filled;
        return `<button data-set-water="${(i + 1) * 250}" title="${(i + 1) * 250} ml" class="h-2.5 rounded-sm transition ${on ? 'bg-[#6c96b2]' : 'bg-[#262622] hover:bg-[#3a3a33]'}"></button>`;
      }).join('');
      cupsEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          state.waterMl = Number(btn.dataset.setWater);
          saveState();
          renderCockpit();
        });
      });

      const doneCount = MEAL_ORDER.filter(m => state.mealsDone[m]).length;
      document.getElementById('meals-done-badge').textContent = `${doneCount}/5`;
      const ringEl = document.getElementById('meals-ring-bar');
      if (ringEl) {
        const circ = 87.96;
        ringEl.style.strokeDashoffset = String(circ * (1 - doneCount / 5));
      }

      const mealsEl = document.getElementById('cockpit-meals-list');
      mealsEl.innerHTML = MEAL_ORDER.map(m => {
        const meta = MEAL_META[m];
        const checked = !!state.mealsDone[m];
        return `
          <button data-toggle-meal="${m}" class="flex w-full items-center justify-between py-3 text-left transition hover:opacity-90">
            <div class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full" style="background:${meta.color}"></span>
              <div>
                <p class="text-sm ${checked ? 'text-[#78746c]' : 'text-[#f2f0ea]'}"><span class="strike-anim ${checked ? 'is-done' : ''}">${m}</span></p>
                <p class="text-[11px] text-[#78746c]">${meta.horario}</p>
              </div>
            </div>
            <span class="flex h-4 w-4 items-center justify-center rounded-sm border ${checked ? 'border-[#739e7a] bg-[#739e7a] text-[#111110]' : 'border-[#3a3a33] text-transparent'}">
              <i data-lucide="check" class="h-3 w-3"></i>
            </span>
          </button>`;
      }).join('');
      mealsEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = btn.dataset.toggleMeal;
          const prevDone = MEAL_ORDER.filter(x => state.mealsDone[x]).length;
          state.mealsDone[m] = !state.mealsDone[m];
          saveState();
          renderCockpit();
          const nowDone = MEAL_ORDER.filter(x => state.mealsDone[x]).length;
          if (nowDone === 5 && prevDone < 5) {
            launchPastelConfetti();
            showToast('Dia completo — 5/5 refeições!');
          }
        });
      });

      const suppsEl = document.getElementById('supplements-list');
      suppsEl.innerHTML = SUPPLEMENTS.map(s => {
        const checked = !!state.suppsDone[s.id];
        return `
          <button data-toggle-supp="${s.id}" class="flex w-full items-start justify-between py-3 text-left transition hover:opacity-90">
            <div>
              <p class="text-sm ${checked ? 'text-[#78746c] line-through' : 'text-[#f2f0ea]'}">${s.name}</p>
              <p class="text-[11px] text-[#78746c]">${s.detail}</p>
            </div>
            <span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${checked ? 'border-[#9f8bb5] bg-[#9f8bb5] text-[#111110]' : 'border-[#3a3a33] text-transparent'}">
              <i data-lucide="check" class="h-3 w-3"></i>
            </span>
          </button>`;
      }).join('');
      suppsEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleSupp;
          state.suppsDone[id] = !state.suppsDone[id];
          saveState();
          renderCockpit();
        });
      });

      const hr = new Date().getHours();
      let smartMeal = 'Café da Manhã';
      if (hr >= 11 && hr < 14) smartMeal = 'Almoço (12h)';
      else if (hr >= 14 && hr < 15) smartMeal = 'Sobremesa';
      else if (hr >= 15 && hr < 18) smartMeal = 'Lanche da Tarde (16h)';
      else if (hr >= 18) smartMeal = 'Jantar';
      document.getElementById('smart-moment-hint').innerHTML = `São ${String(hr).padStart(2, '0')}h — pelo horário, o foco agora é <strong class="font-medium text-[#f2f0ea]">${smartMeal}</strong>.`;
      document.getElementById('btn-go-smart').onclick = () => {
        ui.menuMeal = smartMeal;
        switchTab('cardapio');
      };

      const counts = {
        'Café da Manhã': '4 opções',
        'Almoço (12h)': '5 opções',
        'Sobremesa': '4 escolhas',
        'Lanche da Tarde (16h)': '7 opções',
        'Jantar': '7 opções',
      };
      const grid = document.getElementById('color-code-grid');
      grid.innerHTML = MEAL_ORDER.map(m => {
        const meta = MEAL_META[m];
        return `
          <button data-jump-meal="${m}" class="card flex flex-col justify-between rounded-lg p-4 text-left transition hover:border-[#4c4b43]" style="border-top: 2px solid ${meta.color}">
            <div>
              <p class="text-[11px] text-[#78746c]">${meta.horario}</p>
              <h4 class="mt-1 font-serif text-base font-normal text-[#f2f0ea]">${m}</h4>
              <p class="mt-1 text-[11px] leading-snug text-[#9c988f]">${meta.objetivo}</p>
            </div>
            <p class="mt-4 font-mono text-[10px]" style="color:${meta.color}">${counts[m]} →</p>
          </button>`;
      }).join('');
      grid.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.menuMeal = btn.dataset.jumpMeal;
          switchTab('cardapio');
        });
      });

      const waterDays = state.planner.water.filter(Boolean).length;
      const plannedMeals = MEAL_ORDER.reduce((acc, m) => acc + (state.planner.meals[m] || []).filter(Boolean).length, 0);
      const toBuy = state.shopping.filter(i => i.status === 'Comprar').length;
      document.getElementById('stat-water-days').textContent = `${waterDays}/7`;
      document.getElementById('stat-planned-meals').textContent = `${plannedMeals}/35`;
      document.getElementById('stat-to-buy').textContent = String(toBuy);
      if (typeof renderInsights === 'function') renderInsights();
    }

    // =========================================================================
    // CARDÁPIO & IDEIAS EXTRAS
    // =========================================================================
    function mealCardHtml(item) {
      const meta = MEAL_META[item.meal];
      const accent = item.isNew ? '#c2a85b' : meta.color;
      return `
        <article class="card flex flex-col justify-between rounded-lg p-5" style="border-top: 2px solid ${accent}">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px]">
              <span style="color:${accent}">${item.meal}</span>
              <span class="font-mono text-[10px] text-[#78746c]">${item.isNew ? 'Sugestão extra' : item.option}</span>
            </div>
            <h3 class="mt-1.5 font-serif text-lg font-normal text-[#f2f0ea]">${item.name}</h3>
            <ul class="mt-3 space-y-1 text-xs text-[#c9c5bc]">
              ${item.ingredients.map(ing => `<li class="flex items-start gap-2"><span class="mt-1.5 h-1 w-1 shrink-0 rounded-full" style="background:${accent}"></span><span>${ing}</span></li>`).join('')}
            </ul>
            <p class="mt-3 border-t border-[#262622] pt-3 text-[11px] leading-relaxed text-[#8d8980]">${item.tip}</p>
          </div>
          <div class="mt-4 flex items-center justify-between">
            <span class="text-[11px] text-[#78746c]">${item.profile}</span>
            <button data-plan-id="${item.id}" class="plan-item-btn inline-flex items-center gap-1 rounded-md border border-[#3a3a33] bg-[#20201d] px-2.5 py-1 text-[11px] text-[#e6e3db] transition hover:border-[#6e6b62]">
              <i data-lucide="calendar-plus" class="h-3 w-3"></i>
              Planejar
            </button>
          </div>
        </article>`;
    }

    function openPlanModal(item) {
      const label = item.isNew ? `[Extra] ${item.name}` : `${item.option} - ${item.name}`;
      openModal(
        item.meal,
        `Colocar "${item.name}" em:`,
        `<div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
           ${DAYS.map((d, idx) => `<button data-pick-day="${idx}" class="rounded-md border border-[#3a3a33] bg-[#20201d] px-3 py-2 text-xs text-[#e6e3db] hover:border-[#f2f0ea]">${d}</button>`).join('')}
         </div>`
      );
      document.querySelectorAll('[data-pick-day]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.pickDay);
          if (!state.planner.meals[item.meal]) state.planner.meals[item.meal] = ['', '', '', '', '', '', ''];
          state.planner.meals[item.meal][idx] = label;
          saveState();
          closeModal();
          renderAll();
          showToast(`Adicionado em ${DAYS[idx]}.`);
        });
      });
    }

    function renderCardapio() {
      const mf = document.getElementById('menu-meal-filters');
      mf.innerHTML = ['Todas', ...MEAL_ORDER].map(m => {
        const active = ui.menuMeal === m;
        return `<button data-mf="${m}" class="rounded-md border px-3 py-1.5 text-xs transition ${active ? 'pill-active' : 'border-[#2c2c27] bg-[#181816] text-[#a09c93] hover:text-[#f2f0ea]'}">${m}</button>`;
      }).join('');
      mf.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ui.menuMeal = b.dataset.mf; renderCardapio(); }));

      const profiles = ['Todos', ...Array.from(new Set(MENU_ITEMS.map(i => i.profile)))];
      const pf = document.getElementById('menu-profile-filters');
      pf.innerHTML = profiles.map(p => {
        const active = ui.menuProfile === p;
        return `<button data-pf="${p}" class="rounded-md border px-2 py-0.5 text-[11px] transition ${active ? 'border-[#9c988f] bg-[#262622] text-[#f2f0ea]' : 'border-[#262622] bg-transparent text-[#78746c] hover:text-[#c9c5bc]'}">${p}</button>`;
      }).join('');
      pf.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ui.menuProfile = b.dataset.pf; renderCardapio(); }));

      const q = ui.menuSearch.trim().toLowerCase();
      const filtered = MENU_ITEMS.filter(item => {
        if (ui.menuMeal !== 'Todas' && item.meal !== ui.menuMeal) return false;
        if (ui.menuProfile !== 'Todos' && item.profile !== ui.menuProfile) return false;
        if (q && !`${item.name} ${item.meal} ${item.profile} ${item.tip} ${item.ingredients.join(' ')}`.toLowerCase().includes(q)) return false;
        return true;
      });

      const grid = document.getElementById('menu-cards-grid');
      const empty = document.getElementById('menu-empty');
      if (!filtered.length) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
      } else {
        empty.classList.add('hidden');
        grid.innerHTML = filtered.map(mealCardHtml).join('');
        grid.querySelectorAll('.plan-item-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const it = MENU_ITEMS.find(x => x.id === btn.dataset.planId);
            if (it) openPlanModal(it);
          });
        });
      }
    }

    function renderLab() {
      const meals = ['Todas', 'Café da Manhã', 'Almoço (12h)', 'Lanche da Tarde (16h)', 'Jantar'];
      const lf = document.getElementById('lab-meal-filters');
      lf.innerHTML = meals.map(m => {
        const active = ui.labMeal === m;
        return `<button data-lf="${m}" class="rounded-md border px-3 py-1.5 text-xs transition ${active ? 'pill-active' : 'border-[#2c2c27] bg-[#181816] text-[#a09c93] hover:text-[#f2f0ea]'}">${m}</button>`;
      }).join('');
      lf.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ui.labMeal = b.dataset.lf; renderLab(); }));

      const list = LAB_SUGGESTIONS.filter(x => ui.labMeal === 'Todas' || x.meal === ui.labMeal);
      const grid = document.getElementById('lab-cards-grid');
      grid.innerHTML = list.map(mealCardHtml).join('');
      grid.querySelectorAll('.plan-item-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = LAB_SUGGESTIONS.find(x => x.id === btn.dataset.planId);
          if (it) openPlanModal(it);
        });
      });
    }

    let __rouletteTimer = null;
    function openRoulette(onlyLab = false) {
      const pool = onlyLab ? LAB_SUGGESTIONS : [...MENU_ITEMS.filter(x => x.meal !== 'Sobremesa'), ...LAB_SUGGESTIONS];
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      clearTimeout(__rouletteTimer);
      openModal(
        'Sorteando...',
        'Girando as opções',
        `<div id="roulette-stage" class="roulette-slot flex flex-col items-center justify-center rounded-md border border-[#2c2c27] bg-[#141412] px-4 py-6 text-center">
           <p id="roulette-meal-lbl" class="text-[11px] text-[#8d8980]">Preparando...</p>
           <p id="roulette-name-lbl" class="mt-1 font-serif text-xl text-[#f2f0ea]">...</p>
         </div>`
      );
      let step = 0;
      const totalSteps = 14;
      function spinStep() {
        const nameEl = document.getElementById('roulette-name-lbl');
        const mealEl = document.getElementById('roulette-meal-lbl');
        if (!nameEl || !mealEl) return;
        const item = step < totalSteps ? pool[Math.floor(Math.random() * pool.length)] : pick;
        const acc = item.isNew ? '#c2a85b' : (MEAL_META[item.meal] ? MEAL_META[item.meal].color : '#739e7a');
        mealEl.textContent = item.meal;
        mealEl.style.color = acc;
        nameEl.textContent = item.name;
        if (step < totalSteps) {
          step++;
          const delay = 50 + step * 16;
          __rouletteTimer = setTimeout(spinStep, delay);
        } else {
          const accent = pick.isNew ? '#c2a85b' : MEAL_META[pick.meal].color;
          document.getElementById('modal-kicker').textContent = pick.isNew ? 'Sugestão extra' : 'Opção da planilha';
          document.getElementById('modal-title').textContent = pick.name;
          document.getElementById('modal-body').innerHTML = `
            <div class="roulette-land space-y-3">
              <p class="text-xs" style="color:${accent}">${pick.meal} · <span class="text-[#8d8980]">${pick.profile}</span></p>
              <ul class="space-y-1 text-xs text-[#d9d5cc]">${pick.ingredients.map(ing => `<li>· ${ing}</li>`).join('')}</ul>
              <p class="border-t border-[#262622] pt-2.5 text-[11px] text-[#8d8980]">${pick.tip}</p>
              <div class="flex gap-2 pt-2">
                <button id="roleta-again" class="flex-1 rounded-md border border-[#3a3a33] bg-[#20201d] py-2 text-xs text-[#e6e3db] hover:border-[#c2a85b]">Girar outra</button>
                <button id="roleta-plan" class="flex-1 rounded-md bg-[#f2f0ea] py-2 text-xs font-medium text-[#111110] hover:bg-white">Planejar</button>
              </div>
            </div>`;
          document.getElementById('roleta-again').onclick = () => openRoulette(onlyLab);
          document.getElementById('roleta-plan').onclick = () => openPlanModal(pick);
        }
      }
      spinStep();
    }

    // =========================================================================
    // SEMANA (PLANEJADOR)
    // =========================================================================
    function getOptionsForMeal(meal) {
      if (meal === 'Sobremesa') return ['1 porção de fruta', 'Chocolate: 20 g', '1 bombom', 'Gelatina zero', 'Refeição Livre'];
      const orig = MENU_ITEMS.filter(x => x.meal === meal).map(x => `${x.option} - ${x.name}`);
      const labs = LAB_SUGGESTIONS.filter(x => x.meal === meal).map(x => `[Extra] ${x.name}`);
      return [...orig, ...labs, 'Refeição Livre'];
    }

    function renderPlanner() {
      document.getElementById('planner-thead').innerHTML = `
        <tr class="border-b border-[#2c2c27] bg-[#141412] text-[11px] font-medium text-[#8d8980]">
          <th class="sticky left-0 z-10 bg-[#141412] px-3 py-3">Refeição</th>
          ${DAYS.map(d => `<th class="px-2 py-3 text-center">${d}</th>`).join('')}
        </tr>`;

      let rowsHtml = MEAL_ORDER.map(meal => {
        const meta = MEAL_META[meal];
        const opts = getOptionsForMeal(meal);
        const cells = DAYS.map((_, idx) => {
          const val = (state.planner.meals[meal] && state.planner.meals[meal][idx]) || '';
          const isFree = val === 'Refeição Livre';
          const cls = isFree
            ? 'border-[#c2a85b]/60 bg-[#282419] text-[#e8d18a]'
            : val
              ? 'border-[#3a3a33] bg-[#20201d] text-[#f2f0ea]'
              : 'border-[#242420] bg-[#141412] text-[#6f6c64]';
          return `
            <td class="p-1.5 align-top">
              <select data-p-meal="${meal}" data-p-day="${idx}" class="w-full min-w-[120px] rounded-md border px-2 py-1.5 text-[11px] outline-none focus:border-[#78746c] ${cls}">
                <option value="">—</option>
                ${opts.map(o => `<option value="${o.replace(/"/g, '&quot;')}" ${val === o ? 'selected' : ''}>${o}</option>`).join('')}
              </select>
            </td>`;
        }).join('');
        return `
          <tr class="border-b border-[#22221e]">
            <td class="sticky left-0 z-10 bg-[#181816] px-3 py-2.5" style="border-left: 2px solid ${meta.color}">
              <span class="block text-xs font-medium text-[#f2f0ea]">${meta.short}</span>
              <span class="text-[10px] text-[#78746c]">${meta.horario}</span>
            </td>
            ${cells}
          </tr>`;
      }).join('');

      rowsHtml += `
        <tr class="bg-[#151513]">
          <td class="sticky left-0 z-10 bg-[#151513] px-3 py-2.5" style="border-left: 2px solid #6c96b2">
            <span class="block text-xs font-medium text-[#f2f0ea]">Água</span>
            <span class="text-[10px] text-[#78746c]">2,5 L</span>
          </td>
          ${DAYS.map((_, idx) => {
            const ok = !!state.planner.water[idx];
            return `
              <td class="p-1.5 text-center">
                <button data-p-water="${idx}" class="w-full rounded-md border px-2 py-1.5 font-mono text-[10px] transition ${ok ? 'border-[#739e7a] bg-[#739e7a]/20 text-[#9dc4a3]' : 'border-[#242420] bg-[#141412] text-[#6f6c64] hover:border-[#6c96b2]'}">
                  ${ok ? '2,5 L ok' : 'Marcar'}
                </button>
              </td>`;
          }).join('')}
        </tr>`;

      const tbody = document.getElementById('planner-tbody');
      tbody.innerHTML = rowsHtml;

      tbody.querySelectorAll('select').forEach(sel => {
        sel.addEventListener('change', () => {
          state.planner.meals[sel.dataset.pMeal][Number(sel.dataset.pDay)] = sel.value;
          saveState();
          renderPlanner();
          renderCockpit();
        });
      });

      tbody.querySelectorAll('[data-p-water]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.pWater);
          state.planner.water[i] = !state.planner.water[i];
          saveState();
          renderPlanner();
          renderCockpit();
        });
      });

      const waterDays = state.planner.water.filter(Boolean).length;
      const plannedMeals = MEAL_ORDER.reduce((acc, m) => acc + (state.planner.meals[m] || []).filter(Boolean).length, 0);
      document.getElementById('planner-water-count').textContent = `${waterDays} / 7`;
      document.getElementById('planner-meals-count').textContent = `${plannedMeals} / 35`;
    }

    // =========================================================================
    // FRUTAS & ORIENTAÇÕES
    // =========================================================================
    function renderFrutas() {
      const groups = ['Todos', 'Cítricas & Tropicais', 'Vermelhas & Roxas', 'Dia a Dia & Leves'];
      const gf = document.getElementById('fruit-group-filters');
      gf.innerHTML = groups.map(g => {
        const active = ui.fruitGroup === g;
        return `<button data-fg="${g}" class="rounded-md border px-3 py-1.5 text-xs transition ${active ? 'pill-active' : 'border-[#2c2c27] bg-[#181816] text-[#a09c93] hover:text-[#f2f0ea]'}">${g}</button>`;
      }).join('');
      gf.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { ui.fruitGroup = b.dataset.fg; renderFrutas(); }));

      const q = ui.fruitSearch.trim().toLowerCase();
      const rows = FRUITS.filter(f => {
        if (ui.fruitGroup !== 'Todos' && f.group !== ui.fruitGroup) return false;
        if (q && !`${f.name} ${f.group} ${f.note}`.toLowerCase().includes(q)) return false;
        return true;
      });

      const dotMap = {
        'Cítricas & Tropicais': '#d97745',
        'Vermelhas & Roxas': '#c47b8c',
        'Dia a Dia & Leves': '#739e7a',
      };

      document.getElementById('fruit-tbody').innerHTML = rows.map(f => `
        <tr class="transition hover:bg-[#181816]">
          <td class="py-2.5 pr-3 text-[#8d8980]"><span class="inline-flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full" style="background:${dotMap[f.group]}"></span>${f.group}</span></td>
          <td class="py-2.5 pr-3 font-medium text-[#f2f0ea]">${f.name}</td>
          <td class="tabular py-2.5 pr-3 font-mono text-[#c9c5bc]">${f.qty}</td>
          <td class="py-2.5 pr-3 text-[#a09c93]">${f.measure}</td>
          <td class="py-2.5 text-[#78746c]">${f.note}</td>
        </tr>`).join('');

      document.getElementById('guidelines-grid').innerHTML = GUIDELINES.map(g => `
        <p class="border-b border-[#22221e] pb-3 text-xs leading-relaxed text-[#b8b4ab]">${g}</p>`).join('');
    }

    // =========================================================================
    // HISTÓRICO MENSAL, BACKUP JSON & SUPABASE
    // =========================================================================
    function calcDayScore(rec) {
      if (!rec) return null;
      const waterRatio = Math.min(1, (Number(rec.waterMl) || 0) / 2500);
      const mealsOk = MEAL_ORDER.filter(m => rec.mealsDone && rec.mealsDone[m]).length;
      const suppsOk = SUPPLEMENTS.filter(s => rec.suppsDone && rec.suppsDone[s.id]).length;
      if ((Number(rec.waterMl) || 0) === 0 && mealsOk === 0 && suppsOk === 0) return null;
      const pct = Math.round(((waterRatio * 0.35) + ((mealsOk / 5) * 0.5) + ((suppsOk / 3) * 0.15)) * 100);
      return { pct, waterMl: Number(rec.waterMl) || 0, mealsOk, suppsOk };
    }

    function openDayEditModal(dateStr) {
      const rec = state.history[dateStr] || {
        date: dateStr,
        waterMl: 0,
        mealsDone: { 'Café da Manhã': false, 'Almoço (12h)': false, 'Sobremesa': false, 'Lanche da Tarde (16h)': false, 'Jantar': false },
        suppsDone: SUPPLEMENTS.reduce((acc, s) => { acc[s.id] = false; return acc; }, {}),
      };
      openModal(
        'Registro do dia',
        dateStr.split('-').reverse().join('/'),
        `<div class="space-y-3">
           <div>
             <label class="text-[11px] text-[#8d8980]">Água consumida (ml)</label>
             <input id="edit-day-water" type="number" min="0" max="6000" step="250" value="${rec.waterMl || 0}" class="mt-1 w-full rounded-md border border-[#2c2c27] bg-[#141412] px-3 py-2 font-mono text-sm text-[#f2f0ea] outline-none focus:border-[#78746c]" />
           </div>
           <div class="divide-y divide-[#262622]">
             ${MEAL_ORDER.map(m => `
               <label class="flex items-center justify-between py-2 text-xs text-[#d9d5cc]">
                 <span>${m}</span>
                 <input type="checkbox" data-edit-meal="${m}" ${rec.mealsDone && rec.mealsDone[m] ? 'checked' : ''} class="h-4 w-4 accent-[#739e7a]" />
               </label>`).join('')}
           </div>
           <div class="flex gap-2 pt-2">
             <button id="edit-day-cancel" class="flex-1 rounded-md border border-[#3a3a33] bg-[#20201d] py-2 text-xs text-[#c9c5bc]">Cancelar</button>
             <button id="edit-day-save" class="flex-1 rounded-md bg-[#f2f0ea] py-2 text-xs font-medium text-[#111110]">Salvar</button>
           </div>
         </div>`
      );
      document.getElementById('edit-day-cancel').onclick = closeModal;
      document.getElementById('edit-day-save').onclick = () => {
        const w = Math.max(0, Math.min(6000, Number(document.getElementById('edit-day-water').value) || 0));
        const newMeals = {};
        document.querySelectorAll('[data-edit-meal]').forEach(ch => { newMeals[ch.dataset.editMeal] = ch.checked; });
        state.history[dateStr] = { date: dateStr, waterMl: w, mealsDone: newMeals, suppsDone: { ...(rec.suppsDone || {}) } };
        if (dateStr === todayIso()) {
          state.waterMl = w;
          state.mealsDone = { ...newMeals };
        }
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
        if (state.supabase && state.supabase.accessToken) scheduleAutoPush(dateStr);
        closeModal();
        renderAll();
        showToast('Registro atualizado.');
      };
    }

    function renderHistorico() {
      const todayEl = document.getElementById('hist-today-label');
      if (todayEl) todayEl.textContent = todayIso().split('-').reverse().join('/');
      document.getElementById('hist-month-title').textContent = `${MONTH_NAMES[ui.histMonth]} ${ui.histYear}`;

      const daysInMonth = new Date(ui.histYear, ui.histMonth + 1, 0).getDate();
      const firstWeekday = new Date(ui.histYear, ui.histMonth, 1).getDay();

      let regDays = 0, waterHits = 0, totalMeals = 0, totalPct = 0;
      const labels = [], waterSeries = [], mealSeries = [];
      let calHtml = '';
      for (let i = 0; i < firstWeekday; i++) calHtml += `<div class="h-9"></div>`;

      const today = todayIso();
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${ui.histYear}-${String(ui.histMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const score = calcDayScore(state.history[iso]);
        labels.push(String(d));
        waterSeries.push(score ? +(score.waterMl / 1000).toFixed(2) : 0);
        mealSeries.push(score ? score.mealsOk : 0);

        let bgCls = 'bg-[#20201d] text-[#6f6c64] border-[#292924]';
        if (score) {
          regDays++;
          if (score.waterMl >= 2500) waterHits++;
          totalMeals += score.mealsOk;
          totalPct += score.pct;
          if (score.pct >= 90) bgCls = 'bg-[#739e7a] text-[#111110] font-semibold border-[#739e7a]';
          else if (score.pct >= 60) bgCls = 'bg-[#6c96b2]/75 text-[#f2f0ea] border-[#6c96b2]';
          else bgCls = 'bg-[#c2a85b]/60 text-[#f2f0ea] border-[#c2a85b]';
        }
        const ring = iso === today ? 'ring-1 ring-[#f2f0ea] ring-offset-1 ring-offset-[#181816]' : '';
        calHtml += `<button data-hist-day="${iso}" class="h-9 rounded-sm border font-mono text-[11px] transition hover:opacity-85 ${bgCls} ${ring}">${d}</button>`;
      }

      const calEl = document.getElementById('hist-calendar-grid');
      calEl.innerHTML = calHtml;
      calEl.querySelectorAll('[data-hist-day]').forEach(btn => {
        btn.addEventListener('click', () => openDayEditModal(btn.dataset.histDay));
      });

      document.getElementById('hist-kpi-days').textContent = `${regDays}/${daysInMonth}`;
      document.getElementById('hist-kpi-water').textContent = String(waterHits);
      document.getElementById('hist-kpi-meals').textContent = regDays ? `${(totalMeals / regDays).toFixed(1)}/5` : '0.0/5';
      document.getElementById('hist-kpi-pct').textContent = regDays ? `${Math.round(totalPct / regDays)}%` : '0%';

      const canvas = document.getElementById('hist-chart');
      if (canvas && window.Chart && ui.activeTab === 'historico') {
        if (histChartInstance) histChartInstance.destroy();
        histChartInstance = new Chart(canvas.getContext('2d'), {
          type: 'bar',
          data: {
            labels,
            datasets: [
              { label: 'Água (L)', data: waterSeries, backgroundColor: 'rgba(108, 150, 178, 0.7)', borderRadius: 2, yAxisID: 'y' },
              { type: 'line', label: 'Refeições (0–5)', data: mealSeries, borderColor: '#739e7a', backgroundColor: '#739e7a', tension: 0.25, pointRadius: 2, yAxisID: 'y1' }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: { legend: { labels: { color: '#a09c93', font: { size: 11 } } } },
            scales: {
              x: { ticks: { color: '#6f6c64', font: { size: 10 } }, grid: { display: false } },
              y: { position: 'left', beginAtZero: true, suggestedMax: 3, ticks: { color: '#6c96b2', font: { size: 10 } }, grid: { color: 'rgba(156,152,143,0.1)' } },
              y1: { position: 'right', beginAtZero: true, max: 5, ticks: { stepSize: 1, color: '#739e7a', font: { size: 10 } }, grid: { display: false } }
            }
          }
        });
      }

      const st = document.getElementById('supa-status');
      const uEmail = document.getElementById('supa-user-email');
      const hdrUser = document.getElementById('hdr-user');
      const logged = !!(state.supabase && state.supabase.accessToken && state.supabase.userEmail);
      if (uEmail) uEmail.textContent = logged ? state.supabase.userEmail : 'Modo local (este navegador)';
      if (hdrUser) hdrUser.textContent = logged ? state.supabase.userEmail : 'Local';
      if (st && st.textContent === 'Aguardando login') {
        st.textContent = logged ? 'Sync automático ativo' : 'Salvo apenas neste navegador';
      }
    }

    const SUPA_SQL = `create table if not exists nutri_daily_logs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  log_date date not null,
  water_ml int not null default 0,
  meals_done jsonb not null default '{}',
  supps_done jsonb not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (user_id, log_date)
);

alter table nutri_daily_logs enable row level security;

create policy "select_own_logs" on nutri_daily_logs
  for select using (auth.uid() = user_id);

create policy "insert_own_logs" on nutri_daily_logs
  for insert with check (auth.uid() = user_id);

create policy "update_own_logs" on nutri_daily_logs
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "delete_own_logs" on nutri_daily_logs
  for delete using (auth.uid() = user_id);

-- Opcional: tabela para sincronizar pedais da aba Bike
create table if not exists bike_rides (
  id text not null,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  ride_date date not null,
  duration text not null,
  distance_km numeric(10,2) not null,
  notes text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table bike_rides enable row level security;

create policy "select_own_rides" on bike_rides
  for select using (auth.uid() = user_id);

create policy "insert_own_rides" on bike_rides
  for insert with check (auth.uid() = user_id);

create policy "update_own_rides" on bike_rides
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "delete_own_rides" on bike_rides
  for delete using (auth.uid() = user_id);`;

    function getSupaBase() {
      const cfg = loadSupaConfig();
      const url = (cfg.url || '').trim().replace(/\/+$/, '');
      const key = (cfg.key || '').trim();
      if (!url || !key) return null;
      if (!url.startsWith('https://')) return null;
      return { url, key };
    }

    function hideAuthGate() {
      const g = document.getElementById('auth-gate');
      if (g) g.classList.add('hidden');
    }
    function showAuthGate() {
      const g = document.getElementById('auth-gate');
      if (g) g.classList.remove('hidden');
    }

    async function supabaseAuth(endpoint, payload) {
      const cfg = getSupaBase();
      if (!cfg) return null;
      try {
        const res = await fetch(`${cfg.url}/auth/v1/${endpoint}`, {
          method: 'POST',
          headers: { 'apikey': cfg.key, 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error_description || data.msg || data.message || `HTTP ${res.status}`);
        state.supabase.url = cfg.url;
        state.supabase.key = cfg.key;
        if (data.access_token) {
          state.supabase.accessToken = data.access_token;
          state.supabase.refreshToken = data.refresh_token || '';
          state.supabase.userEmail = (data.user && data.user.email) || payload.email || '';
          state.supabase.userId = (data.user && data.user.id) || '';
          currentSession = { ...state.supabase };
          saveSession(currentSession);
          STORAGE_KEY = state.supabase.userId ? `nutri_os_user_${state.supabase.userId}` : 'nutri_os_debora_v3_state';
        }
        saveState(true);
        renderHistorico();
        return data;
      } catch (e) {
        showToast(e.message || 'Falha na autenticação.');
        return null;
      }
    }

    async function supabaseRequest(path, method = 'GET', body = null) {
      const cfg = getSupaBase();
      if (!cfg) return null;
      if (!state.supabase.accessToken) {
        showToast('Faça login primeiro.');
        return null;
      }
      try {
        const headers = {
          'apikey': cfg.key,
          'Authorization': `Bearer ${state.supabase.accessToken}`,
          'Content-Type': 'application/json',
        };
        if (method === 'POST') headers['Prefer'] = 'resolution=merge-duplicates,return=representation';
        const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
          method,
          headers,
          body: body ? JSON.stringify(body) : undefined,
        });
        if (res.status === 401 && state.supabase.refreshToken) {
          const refreshed = await supabaseAuth('token?grant_type=refresh_token', { refresh_token: state.supabase.refreshToken });
          if (refreshed && refreshed.access_token) {
            headers['Authorization'] = `Bearer ${refreshed.access_token}`;
            const retry = await fetch(`${cfg.url}/rest/v1/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
            if (!retry.ok) throw new Error(`HTTP ${retry.status}`);
            return await retry.json();
          }
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } catch (e) {
        showToast('Erro no Supabase (' + (e.message || 'verifique RLS') + ').');
        return null;
      }
    }

    // =========================================================================
    // COMPRAS
    // =========================================================================
    function renderCompras() {
      const cntBuy = state.shopping.filter(i => i.status === 'Comprar').length;
      const cntStock = state.shopping.filter(i => i.status === 'Em estoque').length;
      document.getElementById('cnt-buy').textContent = String(cntBuy);
      document.getElementById('cnt-stock').textContent = String(cntStock);
      document.getElementById('nav-buy-count').textContent = String(cntBuy);

      document.querySelectorAll('.shop-filter-btn').forEach(b => {
        b.classList.toggle('pill-active', b.dataset.shopFilter === ui.shopFilter);
      });

      const visible = state.shopping.filter(i => ui.shopFilter === 'all' || i.status === ui.shopFilter);
      const sectors = ['Proteínas', 'Laticínios', 'Carboidratos', 'Hortifrúti', 'Mercearia', 'Extras'];

      const html = sectors.map(sec => {
        const items = visible.filter(i => i.sector === sec);
        if (!items.length) return '';
        return `
          <div class="card rounded-lg p-5">
            <div class="mb-2 flex items-baseline justify-between border-b border-[#262622] pb-2">
              <h3 class="font-serif text-base font-normal text-[#f2f0ea]">${sec}</h3>
              <span class="font-mono text-[10px] text-[#78746c]">${items.length}</span>
            </div>
            <div class="divide-y divide-[#22221e]">
              ${items.map(it => {
                const isBuy = it.status === 'Comprar';
                return `
                  <div class="flex items-center justify-between gap-2 py-2.5">
                    <span class="text-xs ${isBuy ? 'text-[#e6e3db]' : 'text-[#6f6c64] line-through'}">${it.item}</span>
                    <button data-toggle-shop="${it.id}" class="shrink-0 font-mono text-[10px] transition ${isBuy ? 'text-[#d97745] hover:underline' : 'text-[#739e7a] hover:underline'}">
                      ${it.status}
                    </button>
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      }).join('');

      const grid = document.getElementById('shopping-sectors-grid');
      grid.innerHTML = html || `<div class="card col-span-full rounded-lg p-8 text-center text-xs text-[#9c988f]">Nenhum item nesse filtro.</div>`;
      grid.querySelectorAll('[data-toggle-shop]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = state.shopping.find(x => x.id === btn.dataset.toggleShop);
          if (item) {
            item.status = item.status === 'Comprar' ? 'Em estoque' : 'Comprar';
            saveState();
            renderCompras();
            renderCockpit();
          }
        });
      });
    }

    function copyTextSafe(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Copiado.')).catch(() => fallbackCopy(text));
      } else fallbackCopy(text);
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Copiado.'); } catch (e) { showToast('Erro ao copiar.'); }
      document.body.removeChild(ta);
    }

    // =========================================================================
    // BIKE (META 10.000 KM)
    // =========================================================================
    function parseDurationSec(str) {
      const clean = String(str || '').trim();
      if (!clean) return 0;
      const parts = clean.split(':').map(n => Number(n));
      if (parts.some(n => Number.isNaN(n) || n < 0)) return 0;
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      if (parts.length === 1) return parts[0] * 60;
      return 0;
    }

    function formatSecondsHms(totalSec) {
      const s = Math.max(0, Math.round(totalSec || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }

    function formatDateBr(iso) {
      if (!iso) return '—';
      const [y, m, d] = String(iso).split('-');
      if (!y || !m || !d) return iso;
      return `${d}/${m}/${y}`;
    }

    function computeBikeStats() {
      const rides = Array.isArray(state.bikeRides) ? state.bikeRides : [];
      const goalKm = Number(state.bikeGoalKm) > 0 ? Number(state.bikeGoalKm) : DEFAULT_BIKE_GOAL_KM;
      let totalKm = 0;
      let totalSec = 0;
      let maxKm = 0;
      rides.forEach(r => {
        const km = Number(r.distanceKm) || 0;
        const sec = parseDurationSec(r.duration);
        totalKm += km;
        totalSec += sec;
        if (km > maxKm) maxKm = km;
      });
      const count = rides.length;
      const remainingKm = Math.max(0, goalKm - totalKm);
      const progressPct = goalKm > 0 ? Math.min(100, (totalKm / goalKm) * 100) : 0;
      const avgDist = count > 0 ? totalKm / count : 0;
      const avgSpeed = totalSec > 0 ? totalKm / (totalSec / 3600) : 0;
      return { count, goalKm, totalKm, totalSec, maxKm, remainingKm, progressPct, avgDist, avgSpeed };
    }

    function updateBikeSpeedPreview() {
      const durEl = document.getElementById('bike-duration');
      const distEl = document.getElementById('bike-distance');
      const outEl = document.getElementById('bike-speed-preview');
      if (!durEl || !distEl || !outEl) return;
      const sec = parseDurationSec(durEl.value);
      const km = Number(distEl.value) || 0;
      if (sec > 0 && km > 0) {
        const spd = km / (sec / 3600);
        outEl.textContent = `${spd.toFixed(1).replace('.', ',')} km/h`;
      } else {
        outEl.textContent = '— km/h';
      }
    }

    function resetBikeForm() {
      const editId = document.getElementById('bike-edit-id');
      if (!editId) return;
      editId.value = '';
      document.getElementById('bike-date').value = todayIso();
      document.getElementById('bike-duration').value = '';
      document.getElementById('bike-distance').value = '';
      document.getElementById('bike-notes').value = '';
      document.getElementById('bike-form-title').textContent = 'Registrar pedal';
      document.getElementById('bike-form-submit').textContent = 'Salvar pedal';
      document.getElementById('bike-form-cancel').classList.add('hidden');
      updateBikeSpeedPreview();
    }

    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderBikeChart() {
      const canvas = document.getElementById('bike-chart');
      if (!canvas || !window.Chart) return;
      const rides = [...(Array.isArray(state.bikeRides) ? state.bikeRides : [])]
        .sort((a, b) => String(a.date).localeCompare(String(b.date)));

      const labels = rides.map(r => formatDateBr(r.date).slice(0, 5));
      let data = [];
      let label = '';
      let isCum = ui.bikeChartMode === 'cum';
      if (isCum) {
        let acc = 0;
        data = rides.map(r => {
          acc += Number(r.distanceKm) || 0;
          return Number(acc.toFixed(2));
        });
        label = 'Km acumulado';
      } else {
        data = rides.map(r => Number((Number(r.distanceKm) || 0).toFixed(2)));
        label = 'Distância (km)';
      }

      const subEl = document.getElementById('bike-chart-subtitle');
      if (subEl) subEl.textContent = isCum ? 'Evolução acumulada rumo à meta (km)' : 'Distância individual por treino (km)';

      const btnDist = document.getElementById('bike-chart-mode-dist');
      const btnCum = document.getElementById('bike-chart-mode-cum');
      if (btnDist && btnCum) {
        btnDist.classList.toggle('pill-active', !isCum);
        btnCum.classList.toggle('pill-active', isCum);
      }

      if (bikeChartInstance) bikeChartInstance.destroy();
      bikeChartInstance = new Chart(canvas.getContext('2d'), {
        type: isCum ? 'line' : 'bar',
        data: {
          labels,
          datasets: [{
            label,
            data,
            backgroundColor: isCum ? 'rgba(115, 158, 122, 0.16)' : '#739e7a',
            borderColor: '#739e7a',
            borderWidth: isCum ? 2 : 0,
            borderRadius: isCum ? 0 : 4,
            fill: isCum,
            tension: 0.25,
            pointRadius: isCum ? 4 : 0,
            pointBackgroundColor: '#f2f0ea',
            pointBorderColor: '#739e7a',
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1b1b18',
              borderColor: '#3a3a33',
              borderWidth: 1,
              titleColor: '#f2f0ea',
              bodyColor: '#c9c5bc',
              callbacks: {
                label: ctx => `${ctx.parsed.y.toFixed(2).replace('.', ',')} km`,
              },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: '#8d8980', font: { size: 11 } },
            },
            y: {
              beginAtZero: true,
              grid: { color: '#262622' },
              ticks: {
                color: '#8d8980',
                font: { size: 11 },
                callback: v => `${v} km`,
              },
            },
          },
        },
      });
    }

    function renderBike() {
      const st = computeBikeStats();
      const fmtKm2 = n => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmtKm1 = n => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      const fmtGoal = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
      const fmtPct = n => `${n.toFixed(2).replace('.', ',')}%`;
      const barWidth = st.totalKm > 0 ? Math.max(0.8, st.progressPct) : 0;

      // Nav & cockpit summary
      const navBadge = document.getElementById('nav-bike-km');
      if (navBadge) navBadge.textContent = fmtKm1(st.totalKm);
      const cpKm = document.getElementById('cockpit-bike-km');
      if (cpKm) {
        cpKm.textContent = fmtKm2(st.totalKm);
        document.getElementById('cockpit-bike-goal').textContent = `de ${fmtGoal(st.goalKm)} km`;
        document.getElementById('cockpit-bike-pct').textContent = fmtPct(st.progressPct);
        document.getElementById('cockpit-bike-bar').style.width = `${Math.min(100, barWidth)}%`;
        document.getElementById('cockpit-bike-meta').textContent = `${st.count} ${st.count === 1 ? 'pedal' : 'pedais'} · ${fmtKm1(st.avgSpeed)} km/h média`;
      }

      // Bike tab KPIs
      const elTotal = document.getElementById('bike-total-km');
      if (!elTotal) return;
      elTotal.textContent = fmtKm2(st.totalKm);
      document.getElementById('bike-goal-label').textContent = `de ${fmtGoal(st.goalKm)} km`;
      document.getElementById('bike-progress-pct').textContent = fmtPct(st.progressPct);
      document.getElementById('bike-progress-bar').style.width = `${Math.min(100, barWidth)}%`;
      const riderEl = document.getElementById('bike-rider-pos');
      if (riderEl) {
        const riderPct = 9 + (Math.min(100, st.progressPct) * 0.8);
        riderEl.style.left = `${riderPct.toFixed(2)}%`;
      }
      document.getElementById('bike-remaining-km').textContent = st.remainingKm <= 0 ? 'Meta atingida!' : `Faltam ${fmtKm2(st.remainingKm)} km`;
      document.getElementById('bike-rides-count').textContent = `${st.count} ${st.count === 1 ? 'pedal' : 'pedais'}`;

      document.getElementById('bike-kpi-count').textContent = String(st.count);
      document.getElementById('bike-kpi-avg-dist').textContent = `${fmtKm2(st.avgDist)} km`;
      document.getElementById('bike-kpi-max-dist').textContent = `${fmtKm2(st.maxKm)} km`;
      document.getElementById('bike-kpi-total-time').textContent = formatSecondsHms(st.totalSec);
      document.getElementById('bike-kpi-avg-speed').textContent = `${fmtKm1(st.avgSpeed)} km/h`;
      document.getElementById('bike-kpi-remaining').textContent = `${fmtKm1(st.remainingKm)} km`;

      const sortLabel = document.getElementById('bike-sort-label');
      if (sortLabel) sortLabel.textContent = ui.bikeSortDesc ? 'Mais recentes' : 'Mais antigos';

      const tbody = document.getElementById('bike-rides-tbody');
      const rides = [...(Array.isArray(state.bikeRides) ? state.bikeRides : [])].sort((a, b) => {
        const cmp = String(a.date).localeCompare(String(b.date));
        return ui.bikeSortDesc ? -cmp : cmp;
      });

      if (!rides.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="px-6 py-8 text-center text-xs text-[#78746c]">Nenhum pedal registrado ainda.</td></tr>';
      } else {
        tbody.innerHTML = rides.map(r => {
          const km = Number(r.distanceKm) || 0;
          const sec = parseDurationSec(r.duration);
          const spd = sec > 0 ? km / (sec / 3600) : 0;
          return `
            <tr class="transition hover:bg-[#1a1a17]">
              <td class="whitespace-nowrap px-6 py-3 font-mono text-[#e6e3db]">${formatDateBr(r.date)}</td>
              <td class="whitespace-nowrap px-4 py-3 font-mono text-[#c9c5bc]">${escapeHtml(r.duration)}</td>
              <td class="whitespace-nowrap px-4 py-3 font-mono text-[#f2f0ea]">${fmtKm2(km)} km</td>
              <td class="whitespace-nowrap px-4 py-3 font-mono text-[#739e7a]">${fmtKm1(spd)} km/h</td>
              <td class="px-4 py-3 text-[#a8a49b]">${escapeHtml(r.notes || '—')}</td>
              <td class="whitespace-nowrap px-6 py-3 text-right">
                <button data-bike-edit="${escapeHtml(r.id)}" type="button" class="mr-2 text-[11px] text-[#c9c5bc] underline-offset-4 hover:text-[#f2f0ea] hover:underline">Editar</button>
                <button data-bike-del="${escapeHtml(r.id)}" type="button" class="text-[11px] text-[#c47b8c] underline-offset-4 hover:text-[#e39baa] hover:underline">Excluir</button>
              </td>
            </tr>`;
        }).join('');

        tbody.querySelectorAll('[data-bike-edit]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.bikeEdit;
            const ride = state.bikeRides.find(x => x.id === id);
            if (!ride) return;
            document.getElementById('bike-edit-id').value = ride.id;
            document.getElementById('bike-date').value = ride.date;
            document.getElementById('bike-duration').value = ride.duration;
            document.getElementById('bike-distance').value = ride.distanceKm;
            document.getElementById('bike-notes').value = ride.notes || '';
            document.getElementById('bike-form-title').textContent = 'Editar pedal';
            document.getElementById('bike-form-submit').textContent = 'Atualizar pedal';
            document.getElementById('bike-form-cancel').classList.remove('hidden');
            updateBikeSpeedPreview();
            document.getElementById('bike-ride-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
          });
        });

        tbody.querySelectorAll('[data-bike-del]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.bikeDel;
            const ride = state.bikeRides.find(x => x.id === id);
            if (!ride) return;
            openModal(
              'Confirmação',
              'Excluir este pedal?',
              `<p class="text-xs text-[#a09c93]">${formatDateBr(ride.date)} · ${fmtKm2(Number(ride.distanceKm) || 0)} km (${escapeHtml(ride.duration)}).</p>
               <div class="mt-4 flex gap-2">
                 <button id="confirm-del-bike-no" class="flex-1 rounded-md border border-[#3a3a33] bg-[#20201d] py-2 text-xs text-[#c9c5bc]">Cancelar</button>
                 <button id="confirm-del-bike-yes" class="flex-1 rounded-md bg-[#c47b8c] py-2 text-xs font-medium text-[#111110]">Excluir</button>
               </div>`
            );
            document.getElementById('confirm-del-bike-no').onclick = closeModal;
            document.getElementById('confirm-del-bike-yes').onclick = () => {
              state.bikeRides = state.bikeRides.filter(x => x.id !== id);
              saveState();
              closeModal();
              renderBike();
              if (state.supabase && state.supabase.accessToken) {
                supabaseRequest(`bike_rides?id=eq.${encodeURIComponent(id)}`, 'DELETE').catch(() => {});
              }
              showToast('Pedal excluído.');
            };
          });
        });
      }

      if (ui.activeTab === 'bike') renderBikeChart();
    }

    async function pushBikeRideToSupabase(ride) {
      if (!state.supabase || !state.supabase.accessToken || !ride) return null;
      try {
        return await supabaseRequest('bike_rides?on_conflict=user_id,id', 'POST', {
          id: ride.id,
          ride_date: ride.date,
          duration: ride.duration,
          distance_km: Number(ride.distanceKm) || 0,
          notes: ride.notes || '',
        });
      } catch (e) { return null; }
    }

    async function pullBikeRidesFromSupabase() {
      if (!state.supabase || !state.supabase.accessToken) return null;
      try {
        const rows = await supabaseRequest('bike_rides?select=id,ride_date,duration,distance_km,notes&order=ride_date.desc&limit=500', 'GET');
        if (Array.isArray(rows) && rows.length) {
          state.bikeRides = rows.map(r => ({
            id: r.id,
            date: r.ride_date,
            duration: r.duration,
            distanceKm: Number(r.distance_km) || 0,
            notes: r.notes || '',
          }));
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
          const badge = document.getElementById('bike-sync-badge');
          if (badge) badge.textContent = 'Nuvem sincronizada';
          renderBike();
          return rows;
        }
      } catch (e) {}
      return null;
    }


    // =========================================================================
    // TEMA PASTEL (PADRÃO) / MODO ESCURO
    // =========================================================================
    const THEME_KEY = 'diario_alimentar_theme_v1';

    function applyTheme(mode) {
      const isDark = mode === 'dark';
      const root = document.documentElement;
      root.classList.toggle('dark', isDark);
      root.classList.toggle('theme-pastel', !isDark);

      const labelText = isDark ? 'Modo claro' : 'Modo escuro';
      const iconName = isDark ? 'sun' : 'moon';
      const l1 = document.getElementById('theme-toggle-label');
      const l2 = document.getElementById('gate-theme-label');
      const i1 = document.getElementById('theme-toggle-icon');
      const i2 = document.getElementById('gate-theme-icon');
      if (l1) l1.textContent = labelText;
      if (l2) l2.textContent = labelText;
      if (i1) i1.setAttribute('data-lucide', iconName);
      if (i2) i2.setAttribute('data-lucide', iconName);
      if (window.lucide) lucide.createIcons();
    }

    function initTheme() {
      let saved = 'pastel';
      try { saved = localStorage.getItem(THEME_KEY) || 'pastel'; } catch (e) {}
      applyTheme(saved);
    }


    function launchPastelConfetti() {
      const colors = ['#dfa07c', '#7eaa87', '#d895a6', '#a896c8', '#7fa7c4', '#f3dc8c'];
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;';
      document.body.appendChild(wrap);
      const count = 28;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        const size = 6 + Math.random() * 5;
        const left = 15 + Math.random() * 70;
        const color = colors[i % colors.length];
        dot.style.cssText = `position:absolute;top:-12px;left:${left}%;width:${size}px;height:${size}px;background:${color};border-radius:${Math.random() > 0.4 ? '9999px' : '2px'};opacity:0.95;`;
        wrap.appendChild(dot);
        const drift = (Math.random() - 0.5) * 180;
        const dur = 1100 + Math.random() * 850;
        dot.animate([
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
          { transform: `translate(${drift}px, ${window.innerHeight * 0.72}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(0.22, 0.7, 0.35, 1)', fill: 'forwards' });
      }
      setTimeout(() => wrap.remove(), 2200);
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.contains('dark');
      const next = isDark ? 'pastel' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
      const ic1 = document.getElementById('theme-toggle-icon');
      const ic2 = document.getElementById('gate-theme-icon');
      [ic1, ic2].forEach(ic => { if (ic) { ic.classList.remove('theme-spin'); void ic.offsetWidth; ic.classList.add('theme-spin'); } });
    }


    // =========================================================================
    // CANTINHO DA JACADA (SEM CULPA!)
    // =========================================================================
    let selectedJacadaTag = 'Pizza';
    const JACADA_REPLIES = [
      'Anotado! Vida real segue normal.',
      'Tudo certo — nada de jejum nem culpa.',
      'Registrado com sinceridade. Próxima refeição normal!',
      'Acontece nas melhores famílias!'
    ];

    function renderJacada() {
      const listEl = document.getElementById('jacada-list');
      const badgeEl = document.getElementById('jacada-week-badge');
      if (!listEl || !badgeEl) return;

      document.querySelectorAll('.jacada-chip').forEach(btn => {
        btn.classList.toggle('pill-active', btn.dataset.jacadaTag === selectedJacadaTag);
      });

      const logs = Array.isArray(state.offPlanLogs) ? state.offPlanLogs : [];
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      const weekCount = logs.filter(x => (x.ts || 0) >= sevenDaysAgo).length;
      badgeEl.textContent = `${weekCount}/sem`;

      const recent = logs.slice(0, 4);
      if (!recent.length) {
        listEl.innerHTML = '<p class="py-1 text-[11px] text-[#78746c]">Nenhuma confissão por enquanto.</p>';
        return;
      }
      listEl.innerHTML = recent.map(item => `
        <div class="flex items-center justify-between gap-2 rounded-md border border-[#262622] bg-[#151513] px-3 py-2 text-[11px]">
          <div class="min-w-0">
            <span class="font-medium text-[#c47b8c]">${escapeHtml(item.tag)}</span>
            <span class="mx-1 text-[#5f5d55]">·</span>
            <span class="text-[#c9c5bc]">${escapeHtml(item.note || 'Sem detalhes')}</span>
            <span class="ml-1.5 font-mono text-[10px] text-[#78746c]">${formatDateBr(item.date).slice(0, 5)}</span>
          </div>
          <button type="button" data-del-jacada="${escapeHtml(item.id)}" class="shrink-0 text-[10px] text-[#78746c] hover:text-[#c47b8c]" aria-label="Remover">×</button>
        </div>`).join('');

      listEl.querySelectorAll('[data-del-jacada]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.offPlanLogs = state.offPlanLogs.filter(x => x.id !== btn.dataset.delJacada);
          saveState();
          renderJacada();
          renderInsights();
        });
      });
    }


    // =========================================================================
    // INSIGHTS ESTILO GARMIN (ÁGUA, REFEIÇÕES, BIKE E EQUILÍBRIO)
    // =========================================================================
    function computeInsights() {
      const items = [];
      const hour = new Date().getHours();
      const waterMl = Math.max(0, Number(state.waterMl) || 0);
      const mealsDoneCount = MEAL_ORDER.filter(m => state.mealsDone && state.mealsDone[m]).length;
      const suppsDoneCount = SUPPLEMENTS.filter(s => state.suppsDone && state.suppsDone[s.id]).length;

      const histKeys = Object.keys(state.history || {}).sort().slice(-7);
      let waterSum = 0;
      const mealMisses = {};
      histKeys.forEach(k => {
        const rec = state.history[k] || {};
        waterSum += Number(rec.waterMl) || 0;
        const md = rec.mealsDone || {};
        MEAL_ORDER.forEach(m => {
          if (!md[m]) mealMisses[m] = (mealMisses[m] || 0) + 1;
        });
      });

      const expectedWater = hour <= 8 ? 250 : Math.min(2500, Math.round(((hour - 7) / 13) * 2500));
      if (waterMl >= 2500) {
        items.push({
          color: '#739e7a',
          title: 'Hidratação batida',
          text: `Você já chegou em ${(waterMl / 1000).toFixed(1).replace('.', ',')} L hoje. Ótima constância para recuperação e saciedade.`
        });
      } else if (hour >= 14 && waterMl < expectedWater - 400) {
        const diff = Math.max(250, Math.round((expectedWater - waterMl) / 250) * 250);
        items.push({
          color: '#6c96b2',
          title: 'Água um pouco abaixo do ritmo',
          text: `Pelo horário (${hour}h), um copo de ${diff} ml já te deixa alinhada com a meta de 2,5 L.`
        });
      } else {
        items.push({
          color: '#6c96b2',
          title: 'Água no caminho certo',
          text: `Faltam ${(2500 - waterMl).toLocaleString('pt-BR')} ml para fechar a meta de hoje${histKeys.length > 1 ? ` (média recente: ${((waterSum / histKeys.length) / 1000).toFixed(1).replace('.', ',')} L/dia)` : ''}.`
        });
      }

      if (mealsDoneCount === 5) {
        items.push({
          color: '#739e7a',
          title: 'Plano alimentar completo',
          text: '5/5 refeições registradas hoje — consistência assim vale mais que perfeição.'
        });
      } else if (hour >= 17 && mealsDoneCount <= 2) {
        items.push({
          color: '#d97745',
          title: 'Poucas refeições marcadas hoje',
          text: `Só ${mealsDoneCount}/5 até agora. Se comeu fora do app, vale marcar; se comeu pouco, priorize proteína e fruta no jantar sem pular refeição.`
        });
      } else if (histKeys.length >= 3) {
        const topMiss = Object.entries(mealMisses).sort((a, b) => b[1] - a[1])[0];
        if (topMiss && topMiss[1] >= 2) {
          items.push({
            color: '#d97745',
            title: `Atenção ao ${topMiss[0].split(' (')[0]}`,
            text: `Foi a refeição menos marcada nos últimos ${histKeys.length} dias (${topMiss[1]}x). Deixar algo pré-pronto ajuda a manter o ritmo.`
          });
        }
      } else {
        items.push({
          color: '#739e7a',
          title: 'Dia em andamento',
          text: `${mealsDoneCount}/5 refeições concluídas hoje e ${suppsDoneCount}/${SUPPLEMENTS.length} itens da rotina diária.`
        });
      }

      const rides = [...(Array.isArray(state.bikeRides) ? state.bikeRides : [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
      if (rides.length > 0) {
        const last = rides[rides.length - 1];
        const lastDt = new Date(String(last.date) + 'T12:00:00');
        const diffDays = Math.max(0, Math.floor((Date.now() - lastDt.getTime()) / (1000 * 60 * 60 * 24)));
        const st = computeBikeStats();
        if (diffDays >= 5) {
          items.push({
            color: '#c2a85b',
            title: 'Hora de girar a bike?',
            text: `Seu último pedal registrado foi há ${diffDays} dias (${formatDateBr(last.date)}). Mesmo um giro curto de 20 min soma na meta de ${(st.goalKm).toLocaleString('pt-BR')} km.`
          });
        } else {
          items.push({
            color: '#739e7a',
            title: 'Bike em movimento',
            text: `Último treino em ${formatDateBr(last.date)} (${Number(last.distanceKm).toFixed(2).replace('.', ',')} km). Sua média geral está em ${st.avgSpeed.toFixed(1).replace('.', ',')} km/h.`
          });
        }
      } else {
        items.push({
          color: '#c2a85b',
          title: 'Comece a somar km',
          text: 'Registre seu primeiro pedal na aba Bike para destravar médias e ritmo.'
        });
      }

      const jacadas = Array.isArray(state.offPlanLogs) ? state.offPlanLogs : [];
      const sevenAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      const recentJac = jacadas.filter(j => (j.ts || 0) >= sevenAgo);
      if (recentJac.length === 0 && jacadas.length > 0) {
        items.push({
          color: '#9f8bb5',
          title: 'Semana bem equilibrada',
          text: 'Nenhuma jacada registrada nos últimos 7 dias — ótimo ritmo sem radicalismo.'
        });
      } else if (recentJac.length >= 3) {
        const counts = {};
        recentJac.forEach(j => { counts[j.tag] = (counts[j.tag] || 0) + 1; });
        const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
        items.push({
          color: '#c47b8c',
          title: `${recentJac.length} momentos livres na semana`,
          text: `O mais comum foi ${top[0]}. Sem culpa nem jejum para compensar — só volte para o plano normal na próxima refeição.`
        });
      } else if (recentJac.length > 0) {
        items.push({
          color: '#9f8bb5',
          title: 'Equilíbrio em dia',
          text: `${recentJac.length} momento(s) livre(s) registrado(s) na semana — cabe super bem na rotina constante.`
        });
      }

      const waterScore = Math.min(40, Math.round((waterMl / 2500) * 40));
      const mealScore = Math.round((mealsDoneCount / 5) * 45);
      const suppScore = SUPPLEMENTS.length ? Math.round((suppsDoneCount / SUPPLEMENTS.length) * 15) : 15;
      const score = waterScore + mealScore + suppScore;

      return { score, items: items.slice(0, 4) };
    }

    function renderInsights() {
      const listEl = document.getElementById('insights-list');
      const pillEl = document.getElementById('insights-score-pill');
      if (!listEl || !pillEl) return;
      const { score, items } = computeInsights();
      pillEl.textContent = `Ritmo ${score}/100`;
      pillEl.style.color = score >= 75 ? '#739e7a' : score >= 45 ? '#c2a85b' : '#c47b8c';
      listEl.innerHTML = items.map(it => `
        <div class="flex items-start gap-2.5 rounded-md border border-[#262622] bg-[#151513] px-3 py-2.5">
          <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full" style="background:${it.color}"></span>
          <div class="min-w-0">
            <p class="text-xs font-medium text-[#f2f0ea]">${escapeHtml(it.title)}</p>
            <p class="mt-0.5 text-[11px] leading-relaxed text-[#a8a49b]">${escapeHtml(it.text)}</p>
          </div>
        </div>`).join('');
    }

    function renderAll() {
      renderCockpit();
      renderCardapio();
      renderLab();
      renderPlanner();
      renderFrutas();
      renderCompras();
      renderHistorico();
      renderBike();
      renderJacada();
      renderInsights();
      if (window.lucide) lucide.createIcons();
    }

    document.addEventListener('DOMContentLoaded', async () => {
      initTheme();
      document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);
      const gtb = document.getElementById('btn-gate-theme-toggle');
      if (gtb) gtb.addEventListener('click', toggleTheme);
      document.querySelectorAll('.login-fruit').forEach(el => {
        el.addEventListener('click', () => {
          el.classList.remove('fruit-hop');
          void el.offsetWidth;
          el.classList.add('fruit-hop');
          setTimeout(() => el.classList.remove('fruit-hop'), 580);
        });
      });

      await loadAppData();
      state = loadState();
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      document.querySelectorAll('.water-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.waterMl = Math.min(5000, state.waterMl + Number(btn.dataset.addWater));
          saveState();
          renderCockpit();
          const wl = document.getElementById('water-liters');
          if (wl) { wl.classList.remove('water-splash'); void wl.offsetWidth; wl.classList.add('water-splash'); }
          if (state.waterMl === 2500) { launchPastelConfetti(); showToast('Meta de 2,5 L atingida!'); }
        });
      });

      document.getElementById('btn-water-reset').addEventListener('click', () => {
        state.waterMl = 0;
        saveState();
        renderCockpit();
        showToast('Água zerada.');
      });

      document.getElementById('btn-roleta-top').addEventListener('click', () => openRoulette(false));
      document.getElementById('btn-roleta-cockpit').addEventListener('click', () => openRoulette(false));
      document.getElementById('btn-roleta-lab').addEventListener('click', () => openRoulette(true));

      document.getElementById('menu-search').addEventListener('input', e => {
        ui.menuSearch = e.target.value;
        renderCardapio();
        if (window.lucide) lucide.createIcons();
      });
      document.getElementById('fruit-search').addEventListener('input', e => {
        ui.fruitSearch = e.target.value;
        renderFrutas();
      });

      document.getElementById('btn-copy-mon').addEventListener('click', () => {
        MEAL_ORDER.forEach(m => {
          const mon = state.planner.meals[m][0] || '';
          state.planner.meals[m] = Array(7).fill(mon);
        });
        saveState();
        renderPlanner();
        renderCockpit();
        showToast('Segunda repetida na semana.');
      });

      document.getElementById('btn-clear-week').addEventListener('click', () => {
        openModal(
          'Confirmação',
          'Limpar a semana inteira?',
          `<p class="text-xs text-[#a09c93]">Apaga as escolhas de segunda a domingo e desmarca os dias de água.</p>
           <div class="mt-4 flex gap-2">
             <button id="confirm-clear-no" class="flex-1 rounded-md border border-[#3a3a33] bg-[#20201d] py-2 text-xs text-[#c9c5bc]">Cancelar</button>
             <button id="confirm-clear-yes" class="flex-1 rounded-md bg-[#c47b8c] py-2 text-xs font-medium text-[#111110]">Limpar</button>
           </div>`
        );
        document.getElementById('confirm-clear-no').onclick = closeModal;
        document.getElementById('confirm-clear-yes').onclick = () => {
          MEAL_ORDER.forEach(m => { state.planner.meals[m] = ['', '', '', '', '', '', '']; });
          state.planner.water = [false, false, false, false, false, false, false];
          saveState();
          closeModal();
          renderPlanner();
          renderCockpit();
          showToast('Semana limpa.');
        };
      });

      document.querySelectorAll('.shop-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.shopFilter = btn.dataset.shopFilter;
          renderCompras();
        });
      });

      document.getElementById('add-shop-form').addEventListener('submit', e => {
        e.preventDefault();
        const inp = document.getElementById('new-shop-item');
        const sec = document.getElementById('new-shop-sector').value;
        const val = inp.value.trim();
        if (!val) return;
        state.shopping.unshift({ id: 'cust_' + Date.now(), sector: sec, item: val, status: 'Comprar' });
        inp.value = '';
        saveState();
        renderCompras();
        renderCockpit();
        showToast('Item adicionado.');
      });

      document.getElementById('btn-all-buy').addEventListener('click', () => {
        state.shopping.forEach(i => { i.status = 'Comprar'; });
        saveState();
        renderCompras();
        renderCockpit();
        showToast('Tudo marcado como Comprar.');
      });

      document.getElementById('btn-copy-shopping').addEventListener('click', () => {
        const toBuy = state.shopping.filter(i => i.status === 'Comprar');
        if (!toBuy.length) { showToast('Tudo em estoque.'); return; }
        const grouped = {};
        toBuy.forEach(i => { (grouped[i.sector] = grouped[i.sector] || []).push(`- ${i.item}`); });
        const text = `Lista de Compras — Débora\n\n` + Object.entries(grouped).map(([s, arr]) => `*${s}*\n${arr.join('\n')}`).join('\n\n');
        copyTextSafe(text);
      });


      // Bike events
      document.getElementById('btn-go-bike').addEventListener('click', () => switchTab('bike'));
      document.getElementById('bike-date').value = todayIso();
      document.getElementById('bike-duration').addEventListener('input', updateBikeSpeedPreview);
      document.getElementById('bike-distance').addEventListener('input', updateBikeSpeedPreview);
      document.getElementById('bike-form-cancel').addEventListener('click', resetBikeForm);

      document.getElementById('bike-ride-form').addEventListener('submit', e => {
        e.preventDefault();
        const editId = document.getElementById('bike-edit-id').value;
        const date = document.getElementById('bike-date').value || todayIso();
        const duration = document.getElementById('bike-duration').value.trim();
        const distanceKm = Number(document.getElementById('bike-distance').value);
        const notes = document.getElementById('bike-notes').value.trim();
        if (!parseDurationSec(duration) || !(distanceKm > 0)) {
          showToast('Informe tempo (HH:MM:SS) e distância válidos.');
          return;
        }
        let ride;
        if (editId) {
          const idx = state.bikeRides.findIndex(x => x.id === editId);
          if (idx >= 0) {
            state.bikeRides[idx] = { ...state.bikeRides[idx], date, duration, distanceKm, notes };
            ride = state.bikeRides[idx];
          }
          showToast('Pedal atualizado.');
        } else {
          ride = { id: 'bike_' + Date.now(), date, duration, distanceKm, notes };
          state.bikeRides.push(ride);
          launchPastelConfetti(); showToast('Pedal registrado!');
        }
        saveState();
        resetBikeForm();
        renderBike();
        if (ride && state.supabase && state.supabase.accessToken) {
          pushBikeRideToSupabase(ride);
        }
      });

      document.getElementById('btn-bike-sort').addEventListener('click', () => {
        ui.bikeSortDesc = !ui.bikeSortDesc;
        renderBike();
      });

      document.getElementById('bike-chart-mode-dist').addEventListener('click', () => {
        ui.bikeChartMode = 'dist';
        renderBikeChart();
      });
      document.getElementById('bike-chart-mode-cum').addEventListener('click', () => {
        ui.bikeChartMode = 'cum';
        renderBikeChart();
      });

      let __bikeSprintTimer = null;
      function triggerBikeSprint() {
        const stage = document.getElementById('bike-stage');
        if (!stage) return;
        stage.classList.remove('is-paused');
        const tBtn = document.getElementById('btn-bike-toggle-anim');
        if (tBtn) tBtn.textContent = 'Pausar';
        stage.classList.add('is-sprint');
        clearTimeout(__bikeSprintTimer);
        __bikeSprintTimer = setTimeout(() => stage.classList.remove('is-sprint'), 2400);
      }

      document.getElementById('btn-bike-sprint').addEventListener('click', triggerBikeSprint);
      document.getElementById('btn-bike-toggle-anim').addEventListener('click', () => {
        const stage = document.getElementById('bike-stage');
        const btn = document.getElementById('btn-bike-toggle-anim');
        if (!stage || !btn) return;
        const paused = stage.classList.toggle('is-paused');
        btn.textContent = paused ? 'Retomar' : 'Pausar';
      });

      document.getElementById('bike-ride-form').addEventListener('submit', () => {
        setTimeout(triggerBikeSprint, 120);
      });

      document.getElementById('btn-bike-edit-goal').addEventListener('click', () => {
        const current = Number(state.bikeGoalKm) || DEFAULT_BIKE_GOAL_KM;
        openModal(
          'Meta de Bike',
          'Ajustar distância alvo',
          `<label class="mb-1 block text-[11px] text-[#8d8980]">Meta total (km)</label>
           <input id="modal-bike-goal-input" type="number" min="1" step="100" value="${current}" class="w-full rounded-md border border-[#2c2c27] bg-[#141412] px-3 py-2 font-mono text-xs text-[#f2f0ea] outline-none focus:border-[#739e7a]" />
           <button id="modal-bike-goal-save" class="mt-4 w-full rounded-md bg-[#f2f0ea] py-2 text-xs font-medium text-[#111110]">Salvar meta</button>`
        );
        document.getElementById('modal-bike-goal-save').onclick = () => {
          const val = Number(document.getElementById('modal-bike-goal-input').value);
          if (!(val > 0)) { showToast('Informe uma meta válida.'); return; }
          state.bikeGoalKm = val;
          saveState();
          closeModal();
          renderBike();
          showToast('Meta atualizada.');
        };
      });

      document.getElementById('btn-prev-month').addEventListener('click', () => {
        ui.histMonth--;
        if (ui.histMonth < 0) { ui.histMonth = 11; ui.histYear--; }
        renderHistorico();
      });
      document.getElementById('btn-next-month').addEventListener('click', () => {
        ui.histMonth++;
        if (ui.histMonth > 11) { ui.histMonth = 0; ui.histYear++; }
        renderHistorico();
      });

      document.getElementById('btn-export-json').addEventListener('click', () => {
        syncTodayToHistory();
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `diario-alimentar-${todayIso()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        showToast('Backup baixado.');
      });

      document.getElementById('input-import-json').addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result));
            if (data.history) state.history = { ...state.history, ...data.history };
            if (data.planner && data.planner.meals) state.planner = data.planner;
            if (Array.isArray(data.shopping)) state.shopping = data.shopping;
            if (Array.isArray(data.bikeRides)) state.bikeRides = data.bikeRides;
            if (Number(data.bikeGoalKm) > 0) state.bikeGoalKm = Number(data.bikeGoalKm);
            if (Array.isArray(data.offPlanLogs)) state.offPlanLogs = data.offPlanLogs;
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) {}
            renderAll();
            showToast('Backup importado.');
          } catch (err) {
            showToast('Arquivo JSON inválido.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      // Auth Gate logic
      let gateMode = 'login';
      const btnModeLogin = document.getElementById('gate-mode-login');
      const btnModeSignup = document.getElementById('gate-mode-signup');
      const btnGateSubmit = document.getElementById('gate-submit');
      const gateErr = document.getElementById('gate-error');

      function setGateMode(mode) {
        gateMode = mode;
        const isLogin = mode === 'login';
        btnModeLogin.className = `border-b-2 pb-2 font-medium ${isLogin ? 'border-[#f2f0ea] text-[#f2f0ea]' : 'border-transparent text-[#8d8980] hover:text-[#e6e3db]'}`;
        btnModeSignup.className = `border-b-2 pb-2 font-medium ${!isLogin ? 'border-[#f2f0ea] text-[#f2f0ea]' : 'border-transparent text-[#8d8980] hover:text-[#e6e3db]'}`;
        btnGateSubmit.textContent = isLogin ? 'Entrar' : 'Criar conta';
        gateErr.classList.add('hidden');
      }
      btnModeLogin.addEventListener('click', () => setGateMode('login'));
      btnModeSignup.addEventListener('click', () => setGateMode('signup'));

      document.getElementById('gate-toggle-cfg').addEventListener('click', () => {
        const box = document.getElementById('gate-cfg-box');
        box.classList.toggle('hidden');
        const cfg = loadSupaConfig();
        document.getElementById('gate-supa-url').value = cfg.url || '';
        document.getElementById('gate-supa-key').value = cfg.key || '';
      });

      document.getElementById('gate-supa-save').addEventListener('click', () => {
        const url = document.getElementById('gate-supa-url').value.trim();
        const key = document.getElementById('gate-supa-key').value.trim();
        saveSupaConfig({ url, key });
        document.getElementById('gate-cfg-box').classList.add('hidden');
        showToast('Servidor Supabase salvo.');
      });

      document.getElementById('gate-skip-local').addEventListener('click', () => {
        localMode = true;
        hideAuthGate();
        renderAll();
      });

      document.getElementById('gate-form').addEventListener('submit', async e => {
        e.preventDefault();
        gateErr.classList.add('hidden');
        const cfg = getSupaBase();
        if (!cfg) {
          gateErr.textContent = 'Configure a URL e a Anon Key do Supabase (link abaixo ou no código).';
          gateErr.classList.remove('hidden');
          document.getElementById('gate-cfg-box').classList.remove('hidden');
          return;
        }
        const email = document.getElementById('gate-email').value.trim();
        const password = document.getElementById('gate-password').value;
        btnGateSubmit.disabled = true;
        btnGateSubmit.textContent = gateMode === 'login' ? 'Entrando...' : 'Criando...';
        const data = await supabaseAuth(gateMode === 'login' ? 'token?grant_type=password' : 'signup', { email, password });
        btnGateSubmit.disabled = false;
        btnGateSubmit.textContent = gateMode === 'login' ? 'Entrar' : 'Criar conta';
        if (data && data.access_token) {
          // Recarrega o storage isolado do usuário recém-logado
          state = loadState();
          state.supabase = { ...currentSession };
          document.getElementById('gate-password').value = '';
          hideAuthGate();
          renderAll();
          await pullFromSupabase(true);
          showToast('Bem-vinda! Dados sincronizados.');
        } else if (data && gateMode === 'signup') {
          gateErr.textContent = 'Conta criada! Confirme o e-mail recebido para entrar.';
          gateErr.classList.remove('hidden');
        } else {
          gateErr.textContent = 'E-mail ou senha inválidos.';
          gateErr.classList.remove('hidden');
        }
      });

      function doLogout() {
        saveSession(null);
        currentSession = null;
        localMode = false;
        STORAGE_KEY = 'nutri_os_debora_v3_state';
        state = loadState();
        state.supabase = { url: '', key: '', accessToken: '', refreshToken: '', userEmail: '', userId: '' };
        renderAll();
        showAuthGate();
        showToast('Sessão encerrada.');
      }

      document.getElementById('btn-supa-logout').addEventListener('click', doLogout);
      document.getElementById('btn-hdr-logout').addEventListener('click', doLogout);

      document.getElementById('btn-supa-push').addEventListener('click', async () => {
        syncTodayToHistory();
        await pushDayToSupabase(todayIso(), false);
      });

      document.getElementById('btn-supa-pull').addEventListener('click', async () => {
        await pullFromSupabase(false);
      });

      document.getElementById('btn-supa-sql').addEventListener('click', () => {
        openModal(
          'Supabase SQL Editor',
          'Tabela + Policies RLS',
          `<pre class="max-h-64 overflow-auto rounded-md border border-[#2c2c27] bg-[#141412] p-3 font-mono text-[10px] text-[#9dc4a3]">${SUPA_SQL}</pre>
           <button id="copy-sql-btn" class="mt-3 w-full rounded-md bg-[#f2f0ea] py-2 text-xs font-medium text-[#111110]">Copiar SQL completo</button>`
        );
        document.getElementById('copy-sql-btn').onclick = () => copyTextSafe(SUPA_SQL);
      });


      // Mobile bottom nav
      document.querySelectorAll('[data-mnav]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.mnav));
      });
      document.getElementById('btn-mnav-more').addEventListener('click', () => {
        openModal(
          'Navegação',
          'Mais seções',
          `<div class="grid grid-cols-2 gap-2.5">
             <button data-more-tab="lab" class="rounded-lg border border-[#2c2c27] bg-[#181816] px-4 py-3 text-left text-xs text-[#f2f0ea] hover:border-[#c2a85b]">Ideias extras</button>
             <button data-more-tab="planejador" class="rounded-lg border border-[#2c2c27] bg-[#181816] px-4 py-3 text-left text-xs text-[#f2f0ea] hover:border-[#739e7a]">Semana</button>
             <button data-more-tab="frutas" class="rounded-lg border border-[#2c2c27] bg-[#181816] px-4 py-3 text-left text-xs text-[#f2f0ea] hover:border-[#d97745]">Frutas &amp; guia</button>
             <button data-more-tab="historico" class="rounded-lg border border-[#2c2c27] bg-[#181816] px-4 py-3 text-left text-xs text-[#f2f0ea] hover:border-[#6c96b2]">Histórico</button>
           </div>`
        );
        document.querySelectorAll('[data-more-tab]').forEach(b => {
          b.onclick = () => { closeModal(); switchTab(b.dataset.moreTab); };
        });
      });

      // Close modal with Escape key
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
      });

      // Auto-mask HH:MM:SS on bike-duration (digits only -> 00:31:37)
      document.getElementById('bike-duration').addEventListener('input', e => {
        const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
        let formatted = digits;
        if (digits.length > 4) formatted = `${digits.slice(0,2)}:${digits.slice(2,4)}:${digits.slice(4)}`;
        else if (digits.length > 2) formatted = `${digits.slice(0,2)}:${digits.slice(2)}`;
        if (e.target.value !== formatted) e.target.value = formatted;
        updateBikeSpeedPreview();
      });

      // "Só o que falta" quick toggle in Compras
      document.getElementById('btn-shop-only-missing').addEventListener('click', () => {
        ui.shopFilter = ui.shopFilter === 'Comprar' ? 'all' : 'Comprar';
        renderCompras();
        document.getElementById('btn-shop-only-missing').classList.toggle('pill-active', ui.shopFilter === 'Comprar');
      });

      // Cantinho da Jacada events
      document.querySelectorAll('.jacada-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedJacadaTag = btn.dataset.jacadaTag;
          renderJacada();
        });
      });
      document.getElementById('jacada-form').addEventListener('submit', e => {
        e.preventDefault();
        const noteInp = document.getElementById('jacada-note');
        const note = noteInp.value.trim();
        state.offPlanLogs = Array.isArray(state.offPlanLogs) ? state.offPlanLogs : [];
        state.offPlanLogs.unshift({
          id: 'jac_' + Date.now(),
          date: todayIso(),
          ts: Date.now(),
          tag: selectedJacadaTag,
          note
        });
        noteInp.value = '';
        saveState();
        renderJacada();
        renderInsights();
        showToast(JACADA_REPLIES[Math.floor(Math.random() * JACADA_REPLIES.length)]);
      });

      document.getElementById('modal-close').addEventListener('click', closeModal);
      document.getElementById('modal-overlay').addEventListener('click', e => {
        if (e.target.id === 'modal-overlay') closeModal();
      });

      if (currentSession && currentSession.accessToken) {
        state.supabase = { ...currentSession };
        hideAuthGate();
        renderAll();
        pullFromSupabase(true);
      } else {
        renderAll();
        showAuthGate();
      }
    });
