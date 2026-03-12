/**
 * India Recipe Finder — Final
 * - Female voice TTS for English + Telugu (attempts to pick female voices)
 * - Name screen removed: Splash -> Language -> Ingredients
 * - On Ingredients screen (Screen 3) the labels "bottle gourd" and "mullakai" are hidden visually
 *   (they still work internally and are present in recipe data)
 * - At least 23 recipes included (localized)
 * - STAPLES, SYNONYMS, RECIPE_DATA are constants at top
 * - Splash auto-advances after exactly 4 seconds
 */

/* =========================
   Constants
   ========================= */
const STAPLES = ['salt','water','oil','turmeric','chili powder'];

const SYNONYMS = {
  'aloo':'potato','aaloo':'potato','potatoes':'potato','potatoe':'potato',
  'chilli':'chili','chillies':'green chilli','green chillies':'green chilli',
  'tomatoes':'tomato','onions':'onion','capsicum':'bell pepper','besan':'gram flour',
  'ghee':'oil','curd':'yogurt','dahi':'yogurt','lauki':'bottle gourd','sorakaya':'bottle gourd',
  'bottleguard':'bottle gourd','mullakai':'mullakai','mullakaya':'mullakai'
};

const HIDDEN_ON_SCREEN3 = new Set(['bottle gourd','mullakai']); // hidden only visually on screen 3

const I18N = {
  en: {
    choose_language:"Choose language",
    enter_ingredients:"Enter ingredients",
    ingredients_hint:"Type comma-separated or add one-by-one. Quick taps available.",
    choose_state:"Choose a state style",
    state_hint:"Filter by regional style (optional)",
    find_recipes:"Find recipes",
    results_header:"You have:",
    results_sub:"Recipes matching all mandatory ingredients (staples allowed)",
    no_matches:"No matches found. Try adding:",
    edit_ingredients:"Edit ingredients",
    clear:"Clear",
    how_many:"How many people?",
    ingredients:"Ingredients",
    steps:"Steps",
    start_cooking:"Start cooking",
    start_timer:"Start",
    pause:"Pause",
    skip_step:"Skip step",
    mark_done:"Mark done",
    exit:"Exit",
    cooking_mode:"Cooking",
    optional:"optional",
    back:"Back",
    view:"View",
    serves:"serves"
  },
  te: {
    choose_language:"భాషను ఎంచుకోండి",
    enter_ingredients:"పదార్థాలను నమోదు చేయండి",
    ingredients_hint:"కామాతో వేరుచేసి లేదా ఒక్కొక్కదిగా జోడించండి. త్వరిత సూచనలు అందుబాటులో ఉన్నాయి.",
    choose_state:"రాష్ట్ర శైలి ఎంచుకోండి",
    state_hint:"ప్రాంతీయ శైలితో ఫిల్టర్ చేయండి (ఐచ్ఛికం)",
    find_recipes:"రెసిపీలు కనుగొనండి",
    results_header:"మీ వద్ద ఉన్నాయి:",
    results_sub:"అన్ని తప్పనిసరి పదార్థాలు ఉండాలి (స్టాపల్స్ అనుమతించబడతాయి)",
    no_matches:"పట్టినవి లేవు. ఈ పదార్థాలు జోడించండి:",
    edit_ingredients:"పదార్థాలు సవరించు",
    clear:"రద్దు చేయి",
    how_many:"ఎన్ని మందికి?",
    ingredients:"పదార్థాలు",
    steps:"దశలు",
    start_cooking:"వంట ప్రారంభించు",
    start_timer:"ప్రారంభించు",
    pause:"విరామం",
    skip_step:"దశ దాటించు",
    mark_done:"సిధ్ధం",
    exit:"నిష్క్రమించు",
    cooking_mode:"వండుతున్నది",
    optional:"ఐచ్ఛికం",
    back:"వెనుకకు",
    view:"చూడు",
    serves:"సర్వ్స్"
  }
};

function __(key){
  const lang = state.lang || 'en';
  return (I18N[lang] && I18N[lang][key]) || I18N['en'][key] || key;
}

/* =========================
   RECIPE_DATA (>=23)
   - Each recipe follows the schema and includes en/te localizations.
   ========================= */
const RECIPE_DATA = [
  /* 1 */ { id:"tomato-chutney", state:"All", type:"veg", base_servings:2,
    name:{en:"Tomato Chutney", te:"టమోటా పచ్చడి"}, short_desc:{en:"Easy tangy chutney for idli/dosa", te:"ఇడ్లీ/దోసాకు పచ్చడి"},
    ingredients:[
      {key:"tomato", name:{en:"tomato",te:"టమాటా"}, qty:"3", unit:"piece", mandatory:true},
      {key:"red chilli", name:{en:"red chilli",te:"ఎర్ర మిరప"}, qty:"3", unit:"piece", mandatory:false},
      {key:"garlic", name:{en:"garlic",te:"వెల్లులి"}, qty:"4", unit:"cloves", mandatory:false},
      {key:"onion", name:{en:"onion",te:"ఉల్లిపాయ"}, qty:"1", unit:"piece", mandatory:false}
    ],
    steps:[
      { text:{en:"Heat 1 tbsp oil on medium flame. Add red chillies and fry until they puff.", te:"మధ్య మంటపై 1 టేబుల్ స్పూన్ నూనె వేడి చేసి ఎర్ర మిరపలు వేయండి."}, time_seconds:30, flame:"medium", tip:{en:"Use less oil for healthier chutney", te:"తక్కువ నూనె వాడండి"} },
      { text:{en:"Add garlic and chopped onion; fry until soft and light brown.", te:"వెల్లులి, తరిగిన ఉల్లిపాయలు వేసి సన్నగా బంగారు అయ్యేవరకూ వేయించండి."}, time_seconds:120, flame:"medium", tip:{en:"Stir frequently", te:"సరయిన రీతిలో కలపండి"} },
      { text:{en:"Add chopped tomatoes, salt; cook 5–7 minutes until mushy.", te:"తరిగిన టమోటాలు, ఉప్పు జత చేసి 5-7 నిమిషాలు వండండి."}, time_seconds:300, flame:"medium", tip:{en:"Cook longer for concentrated flavor", te:"రుచికి ఎక్కువగా వండండి"} },
      { text:{en:"Cool & grind to desired consistency; add tamarind if desired.", te:"చల్లార్చి కావలసినట్టుగా గ్రైండ్ చేయండి; పులిహోర కావాలంటే జోడించండి."}, time_seconds:120, flame:"low", tip:{en:"Blend smooth or coarse", te:"స్మూత్ లేదా కొంచెం దప్పుగా గ్రైండ్ చేయండి"} }
    ], prep_time_seconds:300, cook_time_seconds:570, tags:["condiment"] },
  /* 2 */ { id:"bottle-gourd-curry", state:"Andhra Pradesh", type:"veg", base_servings:2,
    name:{en:"Bottle Gourd Curry", te:"సొరకాయ కూర"}, short_desc:{en:"Home-style lauki curry", te:"ఇంటి శైలిలో సొరకాయ కూర"},
    ingredients:[
      {key:"bottle gourd", name:{en:"bottle gourd",te:"సొరకాయ"}, qty:"300", unit:"g", mandatory:true},
      {key:"onion", name:{en:"onion",te:"ఉల్లిపాయ"}, qty:"1", unit:"piece", mandatory:false}
    ],
    steps:[
      { text:{en:"Peel and cube bottle gourd.", te:"సొరకాయ తొక్క తీసి ముక్కలుగా కట్ చేయండి."}, time_seconds:120, flame:"low", tip:{en:"Remove fibrous parts", te:"పొడిక భాగాలను తీసేయండి"} },
      { text:{en:"Heat oil, sauté onions until translucent.", te:"నూనె వేడి చేసి ఉల్లిపాయలు పరదలా అయ్యేవరకు వేయించండి."}, time_seconds:180, flame:"medium", tip:{en:"Use low flame to soften", te:"క్రింది మంట వాడండి"} },
      { text:{en:"Add bottle gourd, salt, turmeric and 50 ml water; simmer until tender.", te:"సొరకాయ, ఉప్పు, పసుపు, 50 ml నీరు జత చేసి మృదువుగా అయ్యేవరకు ఉడికించండి."}, time_seconds:720, flame:"low", tip:{en:"Stir occasionally", te:"కొందిసేపు కలపండి"} }
    ], prep_time_seconds:180, cook_time_seconds:1020, tags:["veg","bottle gourd"] },
  /* 3 */ { id:"mullakai-curry", state:"Tamil Nadu", type:"veg", base_servings:2,
    name:{en:"Mullakai Curry", te:"ముల్లకాయ కూర"}, short_desc:{en:"Coconut-mullakai curry", te:"కొబ్బరి ముల్లకాయ కూర"},
    ingredients:[
      {key:"mullakai", name:{en:"mullakai",te:"ముల్లకాయ"}, qty:"250", unit:"g", mandatory:true},
      {key:"coconut", name:{en:"coconut",te:"కొబ్బరి"}, qty:"30", unit:"g", mandatory:false}
    ],
    steps:[
      { text:{en:"Trim and cut mullakai into pieces.", te:"ముల్లకాయను తరిగి ముక్కలుగా చేయండి."}, time_seconds:120, flame:"low", tip:{en:"Use fresh mullakai", te:"తాజాగా వాడండి"} },
      { text:{en:"Temper mustard and curry leaves, add mullakai and coconut paste; simmer until tender.", te:"ఆవాలు, కరివేపాకు తడ్కా చేసి ముల్లకాయ, కొబ్బరి పేస్ట్ జత చేసి ఉడికించండి."}, time_seconds:600, flame:"low", tip:{en:"Do not overcook", te:"ఎక్కువగా వండకు"} }
    ], prep_time_seconds:180, cook_time_seconds:720, tags:["veg","south"] },
  /* 4 */ { id:"potato-onion-sabzi", state:"All", type:"veg", base_servings:2,
    name:{en:"Potato Onion Sabzi", te:"బంగాళాదుంప ఉల్లిపాయ కూర"}, short_desc:{en:"Aromatic potato sabzi", te:"సువాసన బంగాళా కూర"},
    ingredients:[
      {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"2", unit:"piece", mandatory:true},
      {key:"onion", name:{en:"onion",te:"ఉల్లిపాయ"}, qty:"1", unit:"piece", mandatory:true}
    ],
    steps:[
      { text:{en:"Peel and dice potatoes; shallow fry until light golden.", te:"బంగాళాదుంపలు తొక్కించి ముక్కలుగా చేసి తేలికగా బంగారు అయ్యేవరకు వేయించండి."}, time_seconds:420, flame:"high", tip:{en:"Use medium-high heat", te:"మధ్య-బలమైన మంట వాడండి"} },
      { text:{en:"Sauté onions, add spices, combine with potatoes and finish.", te:"ఉల్లిపాయలు వేయించి మసాలాలు జత చేసి బంగాళాదుంపలతో కలపండి."}, time_seconds:180, flame:"medium", tip:{en:"Adjust seasoning", te:"రుచికి ఉప్పు చేర్చండి"} }
    ], prep_time_seconds:120, cook_time_seconds:600, tags:["veg","quick"] },
  /* 5 */ { id:"egg-potato-stir", state:"Telangana", type:"nonveg", base_servings:2,
    name:{en:"Egg & Potato Stir", te:"గుడ్డు-బంగాళా స్టిర్"}, short_desc:{en:"Quick egg & potato stir-fry", te:"త్వరిత గుడ్డు బంగాళా వంట"},
    ingredients:[
      {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"2", unit:"piece", mandatory:true},
      {key:"egg", name:{en:"egg",te:"గుడ్డు"}, qty:"2", unit:"piece", mandatory:true}
    ],
    steps:[
      { text:{en:"Boil and cube potatoes; pan-fry until golden.", te:"బంగాళాదుంపలను ఉడికించి ముక్కలుగా చేసి బంగారు అయ్యేవరకు వేయించండి."}, time_seconds:600, flame:"medium", tip:{en:"Crispy bits add texture", te:"క్రిస్పీ భాగాలు రుచిని పెరుగుస్తాయి"} },
      { text:{en:"Scramble eggs separately and mix with potatoes; season and serve.", te:"గుడ్లను వేరుగా వేయించి బంగాళాదుంపలతో కలిపి రుచిచూసి ఇవ్వండి."}, time_seconds:180, flame:"medium", tip:{en:"Serve hot", te:"వేడి వేడి ఇవ్వండి"} }
    ], prep_time_seconds:180, cook_time_seconds:1080, tags:["nonveg","quick"] },
  /* 6 */ { id:"tomato-potato-masala", state:"Maharashtra", type:"veg", base_servings:2,
    name:{en:"Tomato Potato Masala", te:"టమోటా బంగాళా మసాలా"}, short_desc:{en:"Everyday masala", te:"ప్రతిరోజు మసాలా"},
    ingredients:[
      {key:"tomato", name:{en:"tomato",te:"టమోటా"}, qty:"2", unit:"piece", mandatory:true},
      {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"1", unit:"piece", mandatory:true}
    ],
    steps:[
      { text:{en:"Sauté onions, add tomatoes and reduce to a thick base.", te:"ఉల్లిపాయలు వేయించి టమోటాలను వేసి గట్టిగా ఉడికించండి."}, time_seconds:300, flame:"medium", tip:{en:"Mash tomatoes for gravy", te:"గ్రేవీకి టమోటాను మెత్తగా చేయండి"} },
      { text:{en:"Add potato cubes and simmer until tender.", te:"బంగాళాదుంప ముక్కలు జత చేసి మృదువుగా అయ్యేవరకు ఉడికించండి."}, time_seconds:600, flame:"low", tip:{en:"Cover to cook faster", te:"వేగంగా వండడానికి మూత పెట్టండి"} }
    ], prep_time_seconds:120, cook_time_seconds:900, tags:["veg"] },
  /* 7 */ { id:"dal-tadka", state:"Punjab", type:"veg", base_servings:2,
    name:{en:"Dal Tadka", te:"డాల్ తడ్కా"}, short_desc:{en:"Yellow dal with tadka", te:"పప్పు తడ్కా"},
    ingredients:[
      {key:"toor dal", name:{en:"toor dal",te:"తూర్పప్పు"}, qty:"200", unit:"g", mandatory:true}
    ],
    steps:[
      { text:{en:"Cook dal until soft.", te:"పప్పు మృదువుగా అయ్యేవరకు వండండి."}, time_seconds:600, flame:"medium", tip:{en:"Skim foam", te:"పొంగుతత్వాన్ని తీసేయండి"} },
      { text:{en:"Make tadka and pour over dal.", te:"తడ్కా చేసి పప్పుపై పోయండి."}, time_seconds:120, flame:"medium", tip:{en:"Serve with rice", te:"బియ్యంతో ఇవ్వండి"} }
    ], prep_time_seconds:120, cook_time_seconds:720, tags:["veg"] },
  /* 8 */ { id:"egg-curry", state:"West Bengal", type:"nonveg", base_servings:2,
    name:{en:"Egg Curry", te:"గుడ్డు కర్రీ"}, short_desc:{en:"Comforting curry", te:"సౌకర్యవంతమైన కర్రీ"},
    ingredients:[
      {key:"egg", name:{en:"egg",te:"గుడ్డు"}, qty:"4", unit:"piece", mandatory:true},
      {key:"tomato", name:{en:"tomato",te:"టమోటా"}, qty:"2", unit:"piece", mandatory:true}
    ],
    steps:[
      { text:{en:"Boil eggs and peel.", te:"గుడ్లను ఉడకబెట్టి తొక్క తీసుకోండి."}, time_seconds:600, flame:"medium", tip:{en:"Use hard-boiled eggs", te:"మంచి ఉడికిన గుడ్లు వాడండి"} },
      { text:{en:"Make tomato-onion gravy and simmer eggs in it.", te:"టమోటా-ఉల్లిపాయ గ్రేవీ చేసి గుడ్లను అందులో ఉడికించండి."}, time_seconds:420, flame:"medium", tip:{en:"Garnish with coriander", te:"కొత్తిమీరతో అలంకరించండి"} }
    ], prep_time_seconds:180, cook_time_seconds:1020, tags:["nonveg"] },
  /* 9 */ { id:"peas-curry", state:"Gujarat", type:"veg", base_servings:2,
    name:{en:"Peas Curry", te:"పళ్ళు కూర"}, short_desc:{en:"Fresh peas curry", te:"తాజా పళ్ళు కూర"},
    ingredients:[
      {key:"peas", name:{en:"peas",te:"పల్లీలు"}, qty:"150", unit:"g", mandatory:true}
    ],
    steps:[
      { text:{en:"Boil peas until tender.", te:"పల్లీలు మృదువుగా అయ్యేవరకు ఉడికించండి."}, time_seconds:300, flame:"medium", tip:{en:"Use fresh/frozen peas", te:"తాజా/ఫ్రోజెన్ వాడండి"} },
      { text:{en:"Temper and simmer with spices.", te:"తడ్కా చేసి మసాలాలతో సిమ్మర్ చేయండి."}, time_seconds:240, flame:"low", tip:{en:"Serve with rotis", te:"రోట్టీలతో ఇవ్వండి"} }
    ], prep_time_seconds:120, cook_time_seconds:540, tags:["veg"] },
  /* 10 */ { id:"sambar", state:"Karnataka", type:"veg", base_servings:2,
    name:{en:"Sambar", te:"సాంబార్"}, short_desc:{en:"Lentil-vegetable stew", te:"పప్పు-కూరగాయల సూప్"},
    ingredients:[
      {key:"toor dal", name:{en:"toor dal",te:"తూర్పప్పు"}, qty:"150", unit:"g", mandatory:true},
      {key:"sambar powder", name:{en:"sambar powder",te:"సాంబార్ పౌడర్"}, qty:"1", unit:"tbsp", mandatory:false}
    ],
    steps:[
      { text:{en:"Cook dal until soft and mash lightly.", te:"పప్పు మృదువుగా ఉడికించి కొంచెం మజ్జగా చేయండి."}, time_seconds:900, flame:"medium", tip:{en:"Pressure cooker helps", te:"ప్రెషర్ కుక్కర్ సహాయపడుతుంది"} },
      { text:{en:"Cook vegetables with tamarind and sambar powder; add dal and simmer.", te:"కూరగాయలు పులిహోరుతో ఉడికించి పప్పు జత చేసి సిమ్మర్ చేయండి."}, time_seconds:900, flame:"medium", tip:{en:"Adjust water", te:"నీటిని సర్దండి"} }
    ], prep_time_seconds:300, cook_time_seconds:1800, tags:["veg"] },
  /* 11 */ { id:"spicy-chutney", state:"All", type:"veg", base_servings:2,
    name:{en:"Spicy Chutney", te:"కారం పచ్చడి"}, short_desc:{en:"Quick spice chutney", te:"త్వరిత పచ్చడి"},
    ingredients:[ {key:"chili powder", name:{en:"chili powder",te:"మిరప పొడి"}, qty:"1", unit:"tsp", mandatory:false} ],
    steps:[ { text:{en:"Mix spices with little oil and serve.", te:"మసాలాను కొంచెం నూనెతో కలిపి ఇవ్వండి."}, time_seconds:30, flame:"low", tip:{en:"Good with dosa", te:"దోసా తో బాగుంటుంది"} } ],
    prep_time_seconds:30, cook_time_seconds:30, tags:["condiment"] },
  /* 12 */ { id:"khichdi", state:"All", type:"veg", base_servings:2,
    name:{en:"Khichdi", te:"ఖిచిడి"}, short_desc:{en:"Comfort khichdi", te:"ఆరాధ్య ఖిచిడి"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"1", unit:"cup", mandatory:true}, {key:"toor dal", name:{en:"toor dal",te:"తూర్పప్పు"}, qty:"0.5", unit:"cup", mandatory:true} ],
    steps:[ { text:{en:"Cook rice and dal with water until soft.", te:"బియ్యం మరియు పప్పు నీటితో ఉడికించండి."}, time_seconds:900, flame:"medium", tip:{en:"Temper with ghee", te:"నెయ్యి తడ్కా చేయండి"} } ],
    prep_time_seconds:120, cook_time_seconds:900, tags:["veg"] },
  /* 13 */ { id:"masala-potato", state:"All", type:"veg", base_servings:2,
    name:{en:"Masala Potato", te:"మసాలా బంగాళా"}, short_desc:{en:"Dry potato masala", te:"డ్రై బంగాళా మసాలా"},
    ingredients:[ {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"2", unit:"piece", mandatory:true} ],
    steps:[ { text:{en:"Cube and fry potatoes; toss with spices.", te:"ముక్కలుగా కట్ చేసి వేయించి మసాలాలతో కలిపి ఇవ్వండి."}, time_seconds:480, flame:"high", tip:{en:"Drain excess oil", te:"అధిక నూనె తీసేయండి"} } ],
    prep_time_seconds:150, cook_time_seconds:480, tags:["veg"] },
  /* 14 */ { id:"egg-bhurji", state:"All", type:"nonveg", base_servings:2,
    name:{en:"Egg Bhurji", te:"గుడ్డు భుర్జి"}, short_desc:{en:"Spiced scrambled eggs", te:"రుచికర గుడ్డు భుర్జి"},
    ingredients:[ {key:"egg", name:{en:"egg",te:"గుడ్డు"}, qty:"3", unit:"piece", mandatory:true} ],
    steps:[ { text:{en:"Beat eggs and scramble with onions and spices.", te:"గుడ్లను కొట్టి ఉల్లిపాయలు, మసాలాలతో కలిపి వేయించండి."}, time_seconds:240, flame:"medium", tip:{en:"Do not overcook", te:"పిండగాక వండకండి"} } ],
    prep_time_seconds:60, cook_time_seconds:240, tags:["nonveg"] },
  /* 15 */ { id:"lemon-rice", state:"Karnataka", type:"veg", base_servings:2,
    name:{en:"Lemon Rice", te:"నిమ్మ బియ్యం"}, short_desc:{en:"Tasty lemon rice", te:"రుచికర నిమ్మ బియ్యం"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"2", unit:"cups", mandatory:true} ],
    steps:[ { text:{en:"Temper and mix with cooled rice and lemon.", te:"తడ్కా చేసి చల్లార్చిన బియ్యంతో నిమ్మరసం కలపండి."}, time_seconds:180, flame:"low", tip:{en:"Serve warm", te:"వేడి వేడి ఇవ్వండి"} } ],
    prep_time_seconds:120, cook_time_seconds:780, tags:["veg"] },
  /* 16 */ { id:"aloo-bharta", state:"Bihar", type:"veg", base_servings:2,
    name:{en:"Aloo Bharta", te:"ఆలో భర్తా"}, short_desc:{en:"Mashed spiced potato", te:"మసాలా బంగాళా ముద్ద"},
    ingredients:[ {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"3", unit:"piece", mandatory:true} ],
    steps:[ { text:{en:"Boil, mash and mix with spices and onions.", te:"వండించి మెత్తగా ముద్ద చేసి మసాలా, ఉల్లిపాయలతో కలపండి."}, time_seconds:720, flame:"low", tip:{en:"Serve with roti", te:"రోట్టితో ఇవ్వండి"} } ],
    prep_time_seconds:120, cook_time_seconds:720, tags:["veg"] },
  /* 17 */ { id:"dal-fry", state:"All", type:"veg", base_servings:2,
    name:{en:"Dal Fry", te:"డాల్ ఫ్రై"}, short_desc:{en:"Simple dal with tadka", te:"సులభ డాల్ తడ్కా"},
    ingredients:[ {key:"moong dal", name:{en:"moong dal",te:"పచ్చిపప్పు"}, qty:"150", unit:"g", mandatory:true} ],
    steps:[ { text:{en:"Cook dal then make tadka and pour over.", te:"పప్పును వండిన తర్వాత తడ్కా చేసి పైన చల్లండి."}, time_seconds:600, flame:"medium", tip:{en:"Serve hot", te:"వేడిగా ఇవ్వండి"} } ],
    prep_time_seconds:120, cook_time_seconds:600, tags:["veg"] },
  /* 18 */ { id:"ven-pongal", state:"Tamil Nadu", type:"veg", base_servings:2,
    name:{en:"Ven Pongal", te:"వెన్ పొంగల్"}, short_desc:{en:"Rice & dal comfort", te:"బియ్యం పప్పు పొంగల్"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"1", unit:"cup", mandatory:true}, {key:"moong dal", name:{en:"moong dal",te:"పప్పు"}, qty:"0.5", unit:"cup", mandatory:true} ],
    steps:[ { text:{en:"Cook rice and dal; temper with ghee and spices.", te:"బియ్యం, పప్పు వండి నెయ్యితో తడ్కా చేయండి."}, time_seconds:900, flame:"medium", tip:{en:"Serve with chutney", te:"పచ్చడితో ఇవ్వండి"} } ],
    prep_time_seconds:120, cook_time_seconds:1020, tags:["veg"] },
  /* 19 */ { id:"cucumber-raita", state:"All", type:"veg", base_servings:2,
    name:{en:"Cucumber Raita", te:"దోసకాయ రాయితా"}, short_desc:{en:"Cooling yogurt side", te:"చల్లదన రాయితా"},
    ingredients:[ {key:"cucumber", name:{en:"cucumber",te:"దోసకాయ"}, qty:"1", unit:"piece", mandatory:true}, {key:"yogurt", name:{en:"yogurt",te:"దహి"}, qty:"150", unit:"g", mandatory:true} ],
    steps:[ { text:{en:"Grate cucumber and mix with yogurt and salt.", te:"దోసకాయ గ్రేట్ చేసి దహితో కలపండి."}, time_seconds:60, flame:"low", tip:{en:"Chill before serving", te:"చల్లార్చి ఇవ్వండి"} } ],
    prep_time_seconds:60, cook_time_seconds:60, tags:["veg"] },
  /* 20 */ { id:"simple-dosa", state:"Karnataka", type:"veg", base_servings:2,
    name:{en:"Simple Dosa", te:"సరళమైన డోసా"}, short_desc:{en:"Thin pancake", te:"సన్నని డోసా"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"1", unit:"cup", mandatory:true} ],
    steps:[ { text:{en:"Make batter and spread thin on hot pan; cook until crisp.", te:"బ్యాటర్ పెట్టి పాన్ లో సన్నగా వేసి క్రిస్పీ అయ్యేవరకు వండి."}, time_seconds:300, flame:"medium", tip:{en:"Use little oil", te:"కొద్దిగా నూనె వాడండి"} } ],
    prep_time_seconds:120, cook_time_seconds:900, tags:["veg"] },
  /* 21 */ { id:"tomato-rice", state:"All", type:"veg", base_servings:2,
    name:{en:"Quick Tomato Rice", te:"త్వరిత టమోటా బియ్యం"}, short_desc:{en:"One-pot tomato rice", te:"ఒక పాత్ర టమోటా బియ్యం"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"1.5", unit:"cups", mandatory:true}, {key:"tomato", name:{en:"tomato",te:"టమోటా"}, qty:"2", unit:"piece", mandatory:true} ],
    steps:[ { text:{en:"Sauté tomatoes and spices then add cooked rice and toss.", te:"టమోటాలు, మసాలాలు వేయించి ఉడికిన బియ్యాన్ని కలపండి."}, time_seconds:180, flame:"medium", tip:{en:"Use fresh tomatoes", te:"తాజాగా వాడండి"} } ],
    prep_time_seconds:120, cook_time_seconds:180, tags:["veg"] },
  /* 22 */ { id:"veg-stir", state:"All", type:"veg", base_servings:2,
    name:{en:"Mixed Vegetable Stir", te:"మిక్స్ కూరగాయ స్టిర్"}, short_desc:{en:"Quick stir fried vegetables", te:"త్వరిత కూరగాయలు"},
    ingredients:[ {key:"potato", name:{en:"potato",te:"బంగాళాదుంప"}, qty:"1", unit:"piece", mandatory:false}, {key:"tomato", name:{en:"tomato",te:"టమోటా"}, qty:"1", unit:"piece", mandatory:false}, {key:"onion", name:{en:"onion",te:"ఉల్లిపాయ"}, qty:"1", unit:"piece", mandatory:false} ],
    steps:[ { text:{en:"Chop and stir fry vegetables until slightly charred and tender.", te:"కూరగాయలను తరిగి స్టిర్ ఫ్రై చేసి మృదువుగా అయ్యేవరకు ఉంచండి."}, time_seconds:420, flame:"high", tip:{en:"Use any veggies available", te:"ఉండేవి వాడండి"} } ],
    prep_time_seconds:120, cook_time_seconds:420, tags:["veg"] },
  /* 23 */ { id:"fried-rice", state:"All", type:"nonveg", base_servings:2,
    name:{en:"Simple Fried Rice", te:"ఫ్రైడ్ రైస్"}, short_desc:{en:"Quick fried rice", te:"త్వరిత ఫ్రైడ్ రైస్"},
    ingredients:[ {key:"rice", name:{en:"rice",te:"బియ్యం"}, qty:"1.5", unit:"cups", mandatory:true} ],
    steps:[ { text:{en:"Stir-fry veggies and rice; add egg if desired.", te:"కూరగాయలు, బియ్యాన్ని వేయించి గుడ్డు జత చేయండి."}, time_seconds:360, flame:"high", tip:{en:"Use day-old rice", te:"పాత బియ్యాన్ని వాడండి"} } ],
    prep_time_seconds:120, cook_time_seconds:360, tags:["quick"] }
];

/* =========================
   App State & DOM refs
   ========================= */
const state = {
  lang: localStorage.getItem('irf_lang') || 'en',
  ingredients: [],
  rawIngredients: [],
  selectedState: 'All',
  currentRecipe: null,
  currentStepIndex: 0,
  timer: null,
  timerRemaining: 0,
  timerRunning: false,
  preferredVoices: { en: null, te: null }
};

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

const screens = {
  splash: $('#splash'),
  lang: $('#lang-screen'),
  ingredients: $('#ingredients-screen'),
  state: $('#state-screen'),
  results: $('#results-screen'),
  detail: $('#detail-screen'),
  cooking: $('#cooking-screen')
};

const langEn = $('#lang-en');
const langTe = $('#lang-te');

const ingredientInput = $('#ingredient-input');
const addIngredientBtn = $('#add-ingredient');
const chipList = $('#chip-list');
const quickSuggestions = $('#quick-suggestions');

const backToLanguageBtn = $('#back-to-language');
const toStateBtn = $('#to-state');
const stateSelect = $('#state-select');
const findRecipesBtn = $('#find-recipes');
const resultsList = $('#results-list');
const haveListEl = $('#have-list');
const noResultsBox = $('#no-results');
const suggestionsNoMatch = $('#suggestions-no-match');
const backToIngredientsBtn = $('#back-to-ingredients');
const backToIngredientsBtn2 = $('#back-to-ingredients-2');
const clearIngredientsBtn = $('#clear-ingredients');

const detailName = $('#detail-name');
const detailDesc = $('#detail-desc');
const detailTags = $('#detail-tags');
const peopleInput = $('#people');
const ingredientDetails = $('#ingredient-details');
const stepsList = $('#steps-list');
const startCookBtn = $('#start-cook');
const backResultsBtn = $('#back-results');

const stepIndexEl = $('#step-index');
const stepTotalEl = $('#step-total');
const totalRemainingEl = $('#total-remaining');
const cookStepText = $('#cook-step-text');
const cookFlame = $('#cook-flame');
const cookTip = $('#cook-tip');
const timerDisplay = $('#timer-display');
const timerStartBtn = $('#timer-start');
const timerPauseBtn = $('#timer-pause');
const timerSkipBtn = $('#timer-skip');
const timerDoneBtn = $('#timer-done');
const exitCookBtn = $('#exit-cook');

/* =========================
   Utilities
   ========================= */
function normalizeIngredientText(text){
  if(!text) return '';
  let s = String(text).toLowerCase().trim();
  s = s.replace(/[^a-z0-9\s\-]/gi,' ').replace(/\s+/g,' ').trim();
  if(SYNONYMS[s]) s = SYNONYMS[s];
  return s;
}
function parseQty(qtyStr){
  if(!qtyStr) return {value:null, unit:'', raw:qtyStr};
  const raw = String(qtyStr).trim();
  const num = raw.match(/[\d]+(\.\d+)?/);
  if(num) return {value: parseFloat(num[0]), unit: raw.replace(num[0],'').trim(), raw};
  return {value:null, unit: raw, raw};
}
function roundScaled(originalQtyStr, scaledValue, unit){
  if(scaledValue === null || isNaN(scaledValue)) return originalQtyStr || '';
  const u = (unit||'').toLowerCase();
  if(u.includes('g') || u==='g' || u.includes('gram')) return `${Math.max(1, Math.round(scaledValue/5)*5)} g`;
  if(u.includes('ml') || u==='ml' || u.includes('lit')) { const step = scaledValue>100?10:5; return `${Math.max(1, Math.round(scaledValue/step)*step)} ml`; }
  if(u.includes('tsp') || u.includes('teaspoon')) return `${Math.round(scaledValue*4)/4} tsp`;
  if(u.includes('tbsp')) return `${Math.round(scaledValue*4)/4} tbsp`;
  return `${Math.max(1, Math.round(scaledValue))} pcs`;
}
function formatMMSS(s){
  const mm = Math.floor(s/60).toString().padStart(2,'0');
  const ss = (s%60).toString().padStart(2,'0');
  return `${mm}:${ss}`;
}

/* =========================
   Speech (Female voices selection)
   - Attempt to pick female voice for en & te
   ========================= */
function pickPreferredVoices(){
  if(!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  if(!voices || !voices.length) return;
  // try to find female voice for English (en-IN, en-GB, en-US) and Telugu (te-IN)
  const pick = (langs) => {
    for(const lang of langs){
      // prefer voices that have 'female' or common vendor names with female voices
      const candidates = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
      if(candidates.length){
        // prefer those with female markers in name where possible
        const female = candidates.find(v => /female|frau|katherine|samantha|aria|amy|rachel|alloy/i.test(v.name));
        if(female) return female;
        // prefer voice names that contain 'Google' + female-looking
        const googleFemale = candidates.find(v => /google.*female/i.test(v.name));
        if(googleFemale) return googleFemale;
        // otherwise return first
        return candidates[0];
      }
    }
    return null;
  };
  state.preferredVoices.en = pick(['en','en-US','en-GB','en-IN']) || null;
  state.preferredVoices.te = pick(['te','te-IN','hi']) || null;
}
function speakText(text){
  if(!text) return;
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(String(text));
  utter.rate = 1;
  utter.pitch = 1;
  utter.lang = state.lang === 'te' ? 'te-IN' : 'en-IN';
  // assign preferred voice if available
  const pref = state.lang === 'te' ? state.preferredVoices.te : state.preferredVoices.en;
  if(pref) utter.voice = pref;
  speechSynthesis.speak(utter);
}
function speakCurrentScreen(name){
  switch(name){
    case 'splash':
      speakText(state.lang==='te' ? `ఇండియా రెసిపీ ఫైండర్ కు స్వాగతం` : `Welcome to India Recipe Finder`);
      break;
    case 'lang':
      speakText(state.lang==='te' ? `భాషను ఎంచుకోండి. ఇంగ్లీష్ లేదా తెలుగు` : `Choose a language: English or Telugu`);
      break;
    case 'ingredients':
      {
        const base = state.lang==='te' ? `పదార్థాలను నమోదు చేయండి. కామాతో వేరుచేసి లేదా ఒక్కొక్కటి జోడించండి. ఉదాహరణ: టమోటా, ఉల్లిపాయ, బంగాళాదుంప` : `Enter ingredients. Type comma-separated or add one-by-one. For example: tomato, onion, potato`;
        speakText(base);
      }
      break;
    case 'state':
      speakText(state.lang==='te' ? `రాష్ట్ర శైలి ఎంచుకోండి లేదా All states ఎంచుకోండి` : `Choose a state style or select All states`);
      break;
    case 'results':
      {
        const list = state.rawIngredients.length ? state.rawIngredients.join(', ') : (state.lang==='te' ? 'పదార్థాలు లేవు' : 'No ingredients');
        speakText((state.lang==='te' ? 'మీ దగ్గర: ' : 'You have: ') + list);
      }
      break;
    case 'detail':
      {
        if(!state.currentRecipe) { speakText(state.lang==='te' ? 'రెసిపీ ఎంచుకోండి' : 'Open a recipe'); return; }
        const r = state.currentRecipe;
        const name = r.name[state.lang] || r.name.en;
        let intro = (state.lang==='te' ? 'రెసిపీ: ' : 'Recipe: ') + name + '. ';
        const stepsText = r.steps.map((s,i)=> `Step ${i+1}: ${ (s.text[state.lang] || s.text.en) }`).join('. ');
        speakText(intro + stepsText);
      }
      break;
    case 'cooking':
      if(!state.currentRecipe) return;
      const step = state.currentRecipe.steps[state.currentStepIndex];
      const txt = step.text[state.lang] || step.text.en;
      speakText(`Step ${state.currentStepIndex+1}. ${txt}`);
      break;
    default:
      break;
  }
}

/* =========================
   I18N apply
   ========================= */
function applyI18n(){
  $$('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    el.textContent = __(key);
  });
}

/* =========================
   Flow
   ========================= */
function showScreen(name){
  Object.keys(screens).forEach(k=>{
    if(k===name) screens[k].classList.remove('hidden');
    else screens[k].classList.add('hidden');
  });
  setTimeout(()=>{
    if(name==='ingredients') ingredientInput && ingredientInput.focus();
  },50);
}
function startSplash(){
  showScreen('splash');
  setTimeout(()=> {
    showScreen('lang'); applyI18n(); updateLangButtons();
  },4000); // exactly 4000ms
}
function updateLangButtons(){
  langEn && langEn.setAttribute('aria-selected', state.lang==='en');
  langTe && langTe.setAttribute('aria-selected', state.lang==='te');
  applyI18n();
}

/* =========================
   Matching & rendering
   ========================= */
function buildAvailableSet(){
  const s = new Set();
  (state.ingredients||[]).forEach(i=> s.add(i));
  STAPLES.forEach(x=> s.add(normalizeIngredientText(x)));
  return s;
}
function isRecipeEligible(recipe, availableSet){
  for(const ing of recipe.ingredients || []){
    if(!ing.mandatory) continue;
    const keyNorm = normalizeIngredientText(ing.key || '');
    const en = normalizeIngredientText(ing.name && (ing.name.en||''));
    const te = normalizeIngredientText(ing.name && (ing.name.te||''));
    if(availableSet.has(keyNorm) || availableSet.has(en) || availableSet.has(te)) continue;
    return false;
  }
  return true;
}
function performFiltering(){
  const avail = buildAvailableSet();
  const sel = state.selectedState || 'All';
  const matches = [];
  for(let i=0;i<RECIPE_DATA.length;i++){
    const r = RECIPE_DATA[i];
    if(sel!=='All' && r.state!=='All' && r.state!==sel) continue;
    if(isRecipeEligible(r, avail)) matches.push(r);
  }
  renderResults(matches);
}
function renderResults(matches){
  showScreen('results');
  haveListEl.textContent = state.rawIngredients.length ? state.rawIngredients.join(', ') : (state.lang==='te' ? 'ఏవీ లేవు' : 'No ingredients');
  resultsList.innerHTML = '';
  if(!matches || matches.length===0){
    noResultsBox.classList.remove('hidden');
    suggestionsNoMatch.innerHTML = '';
    const suggestions = ['onion','tomato','potato','rice','egg'].filter(s=> !state.ingredients.includes(normalizeIngredientText(s))).slice(0,2);
    suggestions.forEach(s=>{
      const btn = document.createElement('button');
      btn.className='chip';
      btn.textContent = s;
      btn.addEventListener('click', ()=> { addIngredientDisplay(s); performFiltering(); });
      suggestionsNoMatch.appendChild(btn);
    });
    return;
  }
  noResultsBox.classList.add('hidden');
  const frag = document.createDocumentFragment();
  matches.forEach(r=>{
    const item = document.createElement('div');
    item.className = 'result-item';
    item.setAttribute('role','listitem');
    const left = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.textContent = (r.name && (r.name[state.lang]||r.name.en)) || r.id;
    const meta = document.createElement('div');
    meta.className = 'result-meta';
    meta.textContent = `${r.state} • ${r.type} • ${r.base_servings} ${__( 'serves' )}`;
    left.appendChild(h4);
    left.appendChild(meta);

    const right = document.createElement('div');
    const btn = document.createElement('button');
    btn.className='btn';
    btn.textContent = __( 'view' );
    btn.addEventListener('click', ()=> openRecipeDetail(r));
    right.appendChild(btn);

    item.appendChild(left);
    item.appendChild(right);
    frag.appendChild(item);
  });
  resultsList.appendChild(frag);
}

/* =========================
   Recipe detail & scaling
   ========================= */
function openRecipeDetail(recipe){
  state.currentRecipe = recipe;
  renderRecipeDetail();
  showScreen('detail');
}
function renderRecipeDetail(){
  const r = state.currentRecipe;
  if(!r) return;
  detailName.textContent = (r.name && (r.name[state.lang]||r.name.en)) || r.id;
  detailDesc.textContent = (r.short_desc && (r.short_desc[state.lang]||r.short_desc.en)) || '';
  detailTags.innerHTML = '';
  (r.tags||[]).forEach(tag=>{
    const s = document.createElement('span'); s.className='tag'; s.textContent = tag; detailTags.appendChild(s);
  });
  peopleInput.value = Math.max(1, r.base_servings || 2);
  renderIngredientsScaled();
  renderFullSteps();
}
function renderIngredientsScaled(){
  const r = state.currentRecipe; if(!r) return;
  const people = Math.max(1, parseInt(peopleInput.value,10) || 1);
  const scale = people / (r.base_servings || 1);
  ingredientDetails.innerHTML = '';
  r.ingredients.forEach(ing=>{
    const li = document.createElement('li');
    const name = (ing.name && (ing.name[state.lang]||ing.name.en)) || ing.key;
    const original = ing.qty || '';
    const p = parseQty(original);
    let scaled = original;
    if(p.value !== null){
      const scaledVal = p.value * scale;
      scaled = roundScaled(original, scaledVal, p.unit || ing.unit || '');
    } else scaled = original;
    const optional = ing.mandatory ? '' : ` <span class="ingredient-optional">(${__( 'optional' )})</span>`;
    li.innerHTML = `<div><strong>${name}</strong> <span class="ingredient-qty">${original}</span> → <span class="ingredient-qty">${scaled}</span>${optional}</div>`;
    ingredientDetails.appendChild(li);
  });
}
function renderFullSteps(){
  const r = state.currentRecipe; if(!r) return;
  stepsList.innerHTML = '';
  r.steps.forEach((s,idx)=>{
    const li = document.createElement('li');
    const text = (s.text && (s.text[state.lang]||s.text.en)) || '';
    const tip = (s.tip && (s.tip[state.lang]||s.tip.en)) || '';
    const timeLabel = s.time_seconds ? ` — ${Math.floor(s.time_seconds/60)}m ${s.time_seconds%60}s` : '';
    li.innerHTML = `<div><strong>Step ${idx+1}:</strong> ${text} <span class="muted">${timeLabel}</span></div>${tip?`<div class="muted">Tip: ${tip}</div>`:''}`;
    stepsList.appendChild(li);
  });
}

/* =========================
   Cooking mode
   ========================= */
function startCooking(){
  if(!state.currentRecipe) return;
  state.currentStepIndex = 0;
  openCookingStep(0);
  showScreen('cooking');
}
function openCookingStep(index){
  const r = state.currentRecipe; if(!r) return;
  state.currentStepIndex = index;
  const step = r.steps[index];
  stepIndexEl.textContent = index+1;
  stepTotalEl.textContent = r.steps.length;
  cookStepText.textContent = (step.text && (step.text[state.lang]||step.text.en)) || '';
  cookFlame.textContent = `Flame: ${step.flame || 'medium'}`;
  cookTip.textContent = (step.tip && (step.tip[state.lang]||step.tip.en)) || '';
  state.timerRemaining = step.time_seconds || 0;
  timerDisplay.textContent = formatMMSS(state.timerRemaining);
  if(state.timer){ clearInterval(state.timer); state.timer=null; }
  state.timerRunning = false;
  updateTotalRemaining();
}
function updateTotalRemaining(){
  const r = state.currentRecipe; if(!r) return;
  const rem = r.steps.slice(state.currentStepIndex).reduce((a,s)=> a + (s.time_seconds||0), 0);
  totalRemainingEl.textContent = rem>0 ? `${state.lang==='te' ? 'మిగిలిన సమయం:' : 'Remaining:'} ${Math.floor(rem/60)}m ${rem%60}s` : '';
}
function timerTick(){
  if(state.timerRunning && state.timerRemaining>0){
    state.timerRemaining--;
    timerDisplay.textContent = formatMMSS(state.timerRemaining);
    if(state.timerRemaining<=0){
      state.timerRunning=false;
      if(state.timer){ clearInterval(state.timer); state.timer=null; }
      timerDisplay.style.background = 'linear-gradient(90deg,var(--accent),var(--accent-2))';
      setTimeout(()=> timerDisplay.style.background='transparent',900);
      speakText(state.lang==='te' ? 'టైమర్ పూర్తి' : 'Timer complete');
    }
  }
}
function startTimer(){ if(state.timerRunning) return; if(state.timerRemaining<=0) state.timerRemaining = state.currentRecipe.steps[state.currentStepIndex].time_seconds || 0; state.timerRunning = true; if(!state.timer) state.timer = setInterval(timerTick,1000); }
function pauseTimer(){ state.timerRunning=false; }
function skipStep(){ goToStep(state.currentStepIndex + 1); }
function markDone(){ goToStep(state.currentStepIndex + 1); }
function goToStep(i){
  if(state.timer){ clearInterval(state.timer); state.timer=null; }
  state.timerRunning=false;
  if(i < state.currentRecipe.steps.length){
    openCookingStep(i); startTimer();
  } else {
    speakText(state.lang==='te' ? 'వంట పూర్తి!' : 'Cooking complete!');
    alert(state.lang==='te' ? 'వంట పూర్తి!' : 'Cooking complete!');
    showScreen('detail');
  }
}

/* =========================
   Chips & quick suggestions (Screen 3 hiding behavior)
   - Hidden words are not shown in quick suggestions nor as visible chips on this screen
   - Internally they are accepted if typed manually or added through other flows
   ========================= */
function addIngredientDisplay(raw){
  const normalized = normalizeIngredientText(raw);
  if(!normalized) return;
  if(!state.ingredients.includes(normalized)){
    state.ingredients.push(normalized);
    state.rawIngredients.push(raw.trim());
  }
  renderChips();
}
function removeIngredient(normal){
  const idx = state.ingredients.indexOf(normal);
  if(idx>-1){
    state.ingredients.splice(idx,1);
    state.rawIngredients.splice(idx,1);
  }
  renderChips();
}
function renderChips(){
  // On screen 3 we must hide HIDDEN_ON_SCREEN3 labels visually.
  chipList.innerHTML = '';
  state.rawIngredients.forEach((d,i)=>{
    const key = state.ingredients[i];
    const displayLabel = (HIDDEN_ON_SCREEN3.has(normalizeIngredientText(key)) && !isNotOnIngredientsScreen()) ? '' : d;
    const el = document.createElement('div');
    el.className = 'chip';
    el.setAttribute('role','listitem');
    el.innerHTML = `<span>${displayLabel}</span><button class="remove" aria-label="Remove ${d}">&times;</button>`;
    el.querySelector('.remove').addEventListener('click', ()=> removeIngredient(key));
    chipList.appendChild(el);
  });
}
function isNotOnIngredientsScreen(){
  return !screens.ingredients.classList || screens.ingredients.classList.contains('hidden');
}
function buildQuickSuggestions(){
  // base suggestions; filter out hidden labels for Screen 3
  const base = ['onion','tomato','potato','green chilli','ginger','bottle gourd','mullakai'];
  quickSuggestions.innerHTML = '';
  base.forEach(val=>{
    const norm = normalizeIngredientText(val);
    // if we're on ingredients screen and val is hidden, skip showing
    if(!isNotOnIngredientsScreen() && HIDDEN_ON_SCREEN3.has(norm)) return;
    const btn = document.createElement('button');
    btn.className = 'chip quick';
    btn.setAttribute('data-value', val);
    btn.textContent = val;
    btn.addEventListener('click', ()=> addIngredientDisplay(val));
    quickSuggestions.appendChild(btn);
  });
}

/* =========================
   Event bindings
   ========================= */
function bindEvents(){
  // Language
  langEn.addEventListener('click', ()=> { state.lang='en'; localStorage.setItem('irf_lang','en'); updateLangButtons(); showScreen('ingredients'); applyI18n(); buildQuickSuggestions(); renderChips(); });
  langTe.addEventListener('click', ()=> { state.lang='te'; localStorage.setItem('irf_lang','te'); updateLangButtons(); showScreen('ingredients'); applyI18n(); buildQuickSuggestions(); renderChips(); });

  // Ingredients add
  addIngredientBtn.addEventListener('click', ()=>{
    const val = ingredientInput.value.trim();
    if(!val) return;
    const parts = val.includes(',') ? val.split(',') : [val];
    parts.map(x=>x.trim()).filter(Boolean).forEach(it => addIngredientDisplay(it));
    ingredientInput.value='';
  });
  ingredientInput.addEventListener('keydown', e=> { if(e.key==='Enter'){ addIngredientBtn.click(); e.preventDefault(); } });

  // nav
  backToLanguageBtn.addEventListener('click', ()=> showScreen('lang'));
  toStateBtn.addEventListener('click', ()=> showScreen('state'));
  findRecipesBtn.addEventListener('click', ()=>{
    state.selectedState = stateSelect.value;
    performFiltering();
  });
  backToIngredientsBtn && backToIngredientsBtn.addEventListener('click', ()=> { showScreen('ingredients'); applyI18n(); buildQuickSuggestions(); renderChips(); });
  backToIngredientsBtn2 && backToIngredientsBtn2.addEventListener('click', ()=> { showScreen('ingredients'); applyI18n(); buildQuickSuggestions(); renderChips(); });
  clearIngredientsBtn && clearIngredientsBtn.addEventListener('click', ()=> {
    state.ingredients=[]; state.rawIngredients=[]; renderChips(); resultsList.innerHTML=''; noResultsBox.classList.add('hidden'); haveListEl.textContent=''; buildQuickSuggestions();
  });

  // recipe detail
  peopleInput && peopleInput.addEventListener('input', ()=> renderIngredientsScaled());
  startCookBtn.addEventListener('click', ()=> startCooking());
  backResultsBtn.addEventListener('click', ()=> showScreen('results'));

  // cooking controls
  timerStartBtn.addEventListener('click', startTimer);
  timerPauseBtn.addEventListener('click', pauseTimer);
  timerSkipBtn.addEventListener('click', skipStep);
  timerDoneBtn.addEventListener('click', markDone);
  exitCookBtn.addEventListener('click', ()=> showScreen('detail'));

  // Speak buttons
  $('#splash-speak') && $('#splash-speak').addEventListener('click', ()=> speakCurrentScreen('splash'));
  $('#speak-lang') && $('#speak-lang').addEventListener('click', ()=> speakCurrentScreen('lang'));
  $('#speak-ingredients') && $('#speak-ingredients').addEventListener('click', ()=> speakCurrentScreen('ingredients'));
  $('#speak-state') && $('#speak-state').addEventListener('click', ()=> speakCurrentScreen('state'));
  $('#speak-results') && $('#speak-results').addEventListener('click', ()=> speakCurrentScreen('results'));
  $('#speak-detail') && $('#speak-detail').addEventListener('click', ()=> speakCurrentScreen('detail'));
  $('#speak-cook') && $('#speak-cook').addEventListener('click', ()=> speakCurrentScreen('cooking'));

  // keyboard shortcuts
  document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape'){
      if(!screens.cooking.classList.contains('hidden')) showScreen('detail');
      else if(!screens.detail.classList.contains('hidden')) showScreen('results');
    }
  });
}

/* =========================
   Init
   ========================= */
function initVoicesWhenReady(){
  pickPreferredVoices();
  // if voices not ready, retry briefly
  if(('speechSynthesis' in window) && !state.preferredVoices.en){
    setTimeout(()=> { pickPreferredVoices(); }, 250);
  }
}
function init(){
  try{
    bindEvents();
    applyI18n();
    initVoicesWhenReady();
    // Splash -> Language (name screen removed)
    startSplash();
    // ensure quick suggestions initial content
    buildQuickSuggestions();
    // if user had previously selected a language, go straight to ingredients after splash
    if(localStorage.getItem('irf_lang')) state.lang = localStorage.getItem('irf_lang');
  } catch(err){
    console.error('init error',err);
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  // ensure voices are loaded before pick
  if('speechSynthesis' in window){
    speechSynthesis.onvoiceschanged = ()=> initVoicesWhenReady();
  }
  init();
});