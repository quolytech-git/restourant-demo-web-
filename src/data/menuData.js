export const MENU_CATEGORIES = [
  {
    id: 'rosse',
    number: '01',
    title: 'Pizze Rosse',
    subtitle: 'Tomato first. Volcanic acidity balanced with sweet olive oil.',
  },
  {
    id: 'bianche',
    number: '02',
    title: 'Pizze Bianche',
    subtitle: 'No tomato, all character. Mountain cheeses, herbs and forest floor.',
  },
  {
    id: 'fritti',
    number: '03',
    title: 'Fritti & Antipasti',
    subtitle: 'Something to share while the oven does its work.',
  },
  {
    id: 'dolci',
    number: '04',
    title: 'Dolci',
    subtitle: 'Made every morning. Gone every night.',
  },
  {
    id: 'bere',
    number: '05',
    title: 'Da Bere',
    subtitle: 'Smoked lemonade, rose sherbet, blood orange and strong espresso.',
  },
];

export const MENU_ITEMS = [
  // 01. PIZZE ROSSE
  {
    number: 'N° 01',
    slug: 'margherita-doc',
    name: 'Margherita DOC',
    price: '€ 11',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'Crushed tomato, fior di latte, basil, Berat olive oil',
    tagline: 'The one that started it all. Nothing to hide behind.',
    story:
      'Sun-ripened tomatoes, mozzarella pulled that morning, a single basil leaf placed by hand and cold-pressed Berat oil. It is the simplest pizza on the menu and the hardest to get right — which is why we bake it first, every night, to test the fire.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(176, 64, 48, 0.34)',
    hoverImage:
      'https://framerusercontent.com/images/9VEM0yPHidsFUqVE9oSOJ5G8P4.webp?scale-down-to=1024&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/9VEM0yPHidsFUqVE9oSOJ5G8P4.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/a6XwObikwBWt2IORxZ3TGaqaKwg.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: true,
  },
  {
    number: 'N° 02',
    slug: 'diavola',
    name: 'Diavola',
    price: '€ 14',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'Tomato, fior di latte, Calabrian chilli, black olives, chilli honey',
    tagline: 'Mountain chilli, a little danger, a lot of joy.',
    story:
      'Spicy cured spianata meets crushed tomato and sweet wildflower honey infused with crushed peperoncino. Ninety seconds at 485° chars the edges crisp while the centre stays supple.',
    dietary: 'SPICY',
    glowColor: 'rgba(176, 64, 48, 0.38)',
    hoverImage:
      'https://framerusercontent.com/images/rwq2lTLjJikcajIxXgaHLUkgYUI.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/rwq2lTLjJikcajIxXgaHLUkgYUI.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/HONT9lVwtayofmU2KZX92wbvX1Y.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: true,
  },
  {
    number: 'N° 03',
    slug: 'marinara',
    name: 'Marinara',
    price: '€ 9',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'Tomato, garlic, Dajt oregano, Berat olive oil',
    tagline: 'Pure tomato, blistered garlic and wild mountain oregano.',
    story:
      'No cheese, nowhere to hide. Thinly shaved garlic slices blister into sweetness in Berat olive oil while wild Dajt mountain oregano scents the entire room as it leaves the peel.',
    dietary: 'VEGAN',
    glowColor: 'rgba(176, 64, 48, 0.3)',
    hoverImage:
      'https://framerusercontent.com/images/WZm2U7VYiIgbda6Ni2guNH91ZyQ.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/WZm2U7VYiIgbda6Ni2guNH91ZyQ.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/WZm2U7VYiIgbda6Ni2guNH91ZyQ.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 04',
    slug: 'suxhuk-and-djathe',
    name: 'Suxhuk & Djathë',
    price: '€ 15',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'Tomato, fior di latte, grilled suxhuk, smoked kashkaval, red onion',
    tagline: 'Smoky artisan suxhuk and melted highland kashkaval.',
    story:
      'Our Tirana house favourite: thinly sliced spiced suxhuk crisped in the oak fire over crushed tomato, fior di latte and sweet red onion rings, finished with grated aged kashkaval.',
    dietary: 'HOUSE SPECIAL',
    glowColor: 'rgba(176, 64, 48, 0.34)',
    hoverImage:
      'https://framerusercontent.com/images/rwq2lTLjJikcajIxXgaHLUkgYUI.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/rwq2lTLjJikcajIxXgaHLUkgYUI.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/HONT9lVwtayofmU2KZX92wbvX1Y.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: false,
  },
  {
    number: 'N° 05',
    slug: 'capricciosa-e-beratit',
    name: 'Capricciosa e Beratit',
    price: '€ 15',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'Tomato, fior di latte, Berat black olives, artichoke, prosciutto cotto',
    tagline: 'Wood-roasted artichokes and briny Berat olives.',
    story:
      'Sweet heart of artichoke, meaty black olives cured in Berat brine, roasted prosciutto cotto and fresh basil over our 48-hour slow-fermented crust.',
    dietary: 'CLASSIC',
    glowColor: 'rgba(176, 64, 48, 0.3)',
    hoverImage:
      'https://framerusercontent.com/images/9VEM0yPHidsFUqVE9oSOJ5G8P4.webp?scale-down-to=1024&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/9VEM0yPHidsFUqVE9oSOJ5G8P4.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/a6XwObikwBWt2IORxZ3TGaqaKwg.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: false,
  },

  // 02. PIZZE BIANCHE
  {
    number: 'N° 06',
    slug: 'boscaiola',
    name: 'Boscaiola',
    price: '€ 16',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Fior di latte, Korça porcini, smoked provola, thyme, pecorino',
    tagline: 'A walk through autumn woods, folded into dough.',
    story:
      'Foraged Korça porcini mushrooms roasted over beech embers, layered over smoked provola and fresh fior di latte. Finished straight out of the oven with lemon thyme and aged pecorino.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.24)',
    hoverImage:
      'https://framerusercontent.com/images/xEnC06q5y176UEH5XSaT7bAsFys.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/xEnC06q5y176UEH5XSaT7bAsFys.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/PE2XDnZy9kEJH3aO4q3VEdZiXQQ.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: true,
  },
  {
    number: 'N° 07',
    slug: 'tartufo-nero',
    name: 'Tartufo Nero',
    price: '€ 22',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Smoked provola, Korça black truffle, aged cheese cream, egg yolk',
    tagline: 'Black truffle, smoked provola and a quiet kind of luxury.',
    story:
      'Velvety 24-month aged cheese cream under smoked provola, finished with a glossy cured yolk and fresh Korça black truffle shaved tableside while the crust is still steaming.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.28)',
    hoverImage:
      'https://framerusercontent.com/images/erBzd1ZoMohRMOBzY9RmmoJ5Fk.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/erBzd1ZoMohRMOBzY9RmmoJ5Fk.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/l2cPMjT88qsW7WfEJp8WKCvy00.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: true,
  },
  {
    number: 'N° 08',
    slug: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    price: '€ 15',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Fior di latte, gorgonzola, Rugova mountain cheese, parmigiano, walnuts',
    tagline: 'Four cheeses balanced between salt, cream and crunch.',
    story:
      'Sweet Gorgonzola Dolce, nutty Rugova mountain cheese, fior di latte and aged Parmigiano melted into a single blistered pie, topped with toasted walnuts and cracked black pepper.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.22)',
    hoverImage:
      'https://framerusercontent.com/images/pb10DVPOvnRij6DW3LWhPMwvv9s.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/pb10DVPOvnRij6DW3LWhPMwvv9s.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/pb10DVPOvnRij6DW3LWhPMwvv9s.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 09',
    slug: 'pistak-and-mortadella',
    name: 'Pistak & Mortadella',
    price: '€ 17',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Fior di latte, roasted pistachio cream, mortadella, stracciatella, lemon zest',
    tagline: 'Silk pistachio crema, cool stracciatella and bright citrus.',
    story:
      'Baked white with creamy fior di latte, then dressed fresh off the peel with stone-ground green pistachio crema, ribbons of mortadella, cool stracciatella and grated coastal lemon.',
    dietary: 'HOUSE SPECIAL',
    glowColor: 'rgba(122, 168, 98, 0.24)',
    hoverImage:
      'https://framerusercontent.com/images/xEnC06q5y176UEH5XSaT7bAsFys.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/xEnC06q5y176UEH5XSaT7bAsFys.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/PE2XDnZy9kEJH3aO4q3VEdZiXQQ.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: false,
  },
  {
    number: 'N° 10',
    slug: 'speca-and-djathe-dhie',
    name: 'Speca & Djathë Dhie',
    price: '€ 14',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Wood-charred red peppers, aged goat cheese, capers, Berat olive oil',
    tagline: 'Sweet fire-roasted peppers over tangy goat cheese.',
    story:
      'Sweet autumn peppers blistered directly on the stone floor until smoky and jammy, paired with crumbled aged goat cheese, crispy capers and fresh parsley.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.24)',
    hoverImage:
      'https://framerusercontent.com/images/pb10DVPOvnRij6DW3LWhPMwvv9s.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/pb10DVPOvnRij6DW3LWhPMwvv9s.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/l2cPMjT88qsW7WfEJp8WKCvy00.webp?scale-down-to=512&width=1200&height=1200',
    isSignature: false,
  },

  // 03. FRITTI & ANTIPASTI
  {
    number: 'N° 11',
    slug: 'montanara-fritta',
    name: 'Montanara Fritta',
    price: '€ 8',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Fried dough, tomato, smoked provola, basil',
    tagline: 'Lightly fried cloud of 48-hour dough, kissed by tomato.',
    story:
      'Our slow-fermented dough dropped briefly into hot oil until puffed and golden, then dressed with slow-simmered tomato ragù, grated provola and a fresh basil leaf.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(176, 64, 48, 0.26)',
    hoverImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 12',
    slug: 'burrata-and-fichi',
    name: 'Burrata & Fichi',
    price: '€ 13',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Burrata, Shkodra figs, wildflower honey, toasted bread',
    tagline: 'Creamy burrata with honeyed Shkodra figs.',
    story:
      'Hand-tied burrata split at the table beside quartered black figs, a drizzle of warm chestnut honey and wood-charred sourdough brushed with garlic and Berat olive oil.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.22)',
    hoverImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 13',
    slug: 'speca-me-gjize',
    name: 'Speca të Pjekur me Gjizë',
    price: '€ 9',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Blistered peppers, salted shepherd curd, roasted garlic, olive oil',
    tagline: 'An Albanian table classic baked in a clay dish by the embers.',
    story:
      'Sweet pointed peppers simmered in salted mountain gjizë and Berat olive oil inside a terracotta dish until bubbling at the edges. Served with warm hearth flatbread.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.24)',
    hoverImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/YU56XyTGDpCFSLN2w00bWdnRb8.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 14',
    slug: 'krokete-me-kashkaval',
    name: 'Kroketë me Kashkaval',
    price: '€ 8',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Whipped potato, melted aged kashkaval, parsley, lemon zest',
    tagline: 'Crisp golden potato croquettes with molten aged cheese.',
    story:
      'Hand-rolled Korça potatoes folded with grated aged kashkaval and fresh parsley, breaded in toasted crumbs and fried crisp to order.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.2)',
    hoverImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/788SsME4QkS7SVH6TYhre3QRLhk.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },

  // 04. DOLCI
  {
    number: 'N° 15',
    slug: 'tiramisu-della-nonna',
    name: 'Tiramisù della Nonna',
    price: '€ 8',
    categoryId: 'dolci',
    categoryLabel: 'DOLCI',
    ingredients: 'Mascarpone, savoiardi, espresso, cocoa',
    tagline: 'Nonna Lule’s morning tray, scooped to order.',
    story:
      'Savoiardi soaked in strong roasted moka espresso, layered between whipped mascarpone cream and dusted generously with bitter cocoa just before it leaves the pass.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.2)',
    hoverImage:
      'https://framerusercontent.com/images/8opNAQ0BiCpiqnDbQ1FmoRGoxM.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/8opNAQ0BiCpiqnDbQ1FmoRGoxM.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/8opNAQ0BiCpiqnDbQ1FmoRGoxM.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 16',
    slug: 'pastiera-napoletana',
    name: 'Pastiera Napoletana',
    price: '€ 7',
    categoryId: 'dolci',
    categoryLabel: 'DOLCI',
    ingredients: 'Shortcrust, ricotta, cooked wheat, orange blossom, candied citrus',
    tagline: 'Ancient wheat tart perfumed with orange blossom.',
    story:
      'Tender lattice pastry filled with sheep’s-milk ricotta, slow-simmered wheat berries, candied citron and wild orange blossom water. Baked slowly as the oven cools overnight.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.22)',
    hoverImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 17',
    slug: 'trilece-me-karamel',
    name: 'Trileçe me Karamel',
    price: '€ 7',
    categoryId: 'dolci',
    categoryLabel: 'DOLCI',
    ingredients: 'Three-milk sponge, burnt sugar caramel, Vlorë sea salt',
    tagline: 'Featherlight sponge soaked in three milks and amber caramel.',
    story:
      'Tirana’s most beloved dessert made the quiet way: airy sponge steeped overnight in fresh cream, evaporated and whole milk, topped with dark copper caramel and flaky sea salt.',
    dietary: 'VEGETARIAN',
    glowColor: 'rgba(226, 174, 120, 0.24)',
    hoverImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/EGFA4ok1L4bXAau5UGHG9AIOKtk.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },

  // 05. DA BERE
  {
    number: 'N° 18',
    slug: 'limonata-affumicata',
    name: 'Limonata Affumicata',
    price: '€ 6',
    categoryId: 'bere',
    categoryLabel: 'DA BERE',
    ingredients: 'Coastal lemon, oven-smoked honey, mint, sparkling water',
    tagline: 'Bright Ionian citrus over ember-smoked honey.',
    story:
      'Freshly pressed Ionian lemons balanced with mountain honey warmed beside the oak fire, crushed garden mint and cold sparkling mineral water.',
    dietary: 'HOUSE MADE',
    glowColor: 'rgba(226, 174, 120, 0.2)',
    hoverImage:
      'https://framerusercontent.com/images/ELtfQStCxcHMFQFc1wrSCXcjuQ.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/ELtfQStCxcHMFQFc1wrSCXcjuQ.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/ELtfQStCxcHMFQFc1wrSCXcjuQ.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 19',
    slug: 'aranciata-rossa',
    name: 'Aranciata Rossa',
    price: '€ 5',
    categoryId: 'bere',
    categoryLabel: 'DA BERE',
    ingredients: 'Blood orange, a squeeze of lemon, sparkling water',
    tagline: 'Ruby blood oranges pressed every afternoon.',
    story:
      'Deep ruby juice from sun-ripened blood oranges, brightened with a squeeze of lemon and poured cold over crushed ice.',
    dietary: 'HOUSE MADE',
    glowColor: 'rgba(176, 64, 48, 0.28)',
    hoverImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
  {
    number: 'N° 20',
    slug: 'sherbet-trendafili',
    name: 'Shërbet Trëndafili',
    price: '€ 6',
    categoryId: 'bere',
    categoryLabel: 'DA BERE',
    ingredients: 'Wild rose petals, lemon juice, Dajt spring water, ice',
    tagline: 'Old-town Tirana rose petal infusion served ice-cold.',
    story:
      'Damask rose petals steeped slowly in spring water with a bright squeeze of lemon — crisp, floral, and made to cool the palate between hot slices.',
    dietary: 'HOUSE MADE',
    glowColor: 'rgba(176, 64, 48, 0.26)',
    hoverImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=512&width=2400&height=1610',
    heroDetailImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=2048&width=2400&height=1610',
    topDownImage:
      'https://framerusercontent.com/images/Z8AB9Nn4igl5Tlu4DsdjA3SZ4.webp?scale-down-to=1024&width=2400&height=1610',
    isSignature: false,
  },
];

export const SIGNATURE_SLUGS = [
  'margherita-doc',
  'diavola',
  'boscaiola',
  'tartufo-nero',
];
