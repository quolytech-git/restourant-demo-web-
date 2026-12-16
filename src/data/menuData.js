export const MENU_CATEGORIES = [
  {
    id: 'rosse',
    number: '01',
    title: 'Pizze Rosse',
    subtitle: 'Tomato first. The way Naples has always done it.',
  },
  {
    id: 'bianche',
    number: '02',
    title: 'Pizze Bianche',
    subtitle: 'No tomato, all character. Cheese, cream and the forest floor.',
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
    subtitle: 'Smoked lemonade, blood-orange soda and strong espresso.',
  },
];

export const MENU_ITEMS = [
  {
    number: 'N° 01',
    slug: 'margherita-doc',
    name: 'Margherita DOC',
    price: '€ 11',
    categoryId: 'rosse',
    categoryLabel: 'PIZZE ROSSE',
    ingredients: 'San Marzano tomato, fior di latte, basil, Cilento olive oil',
    tagline: 'The one that started it all. Nothing to hide behind.',
    story:
      'Tomatoes picked on the slopes of Vesuvius, mozzarella pulled that morning, a single basil leaf placed by hand. It is the simplest pizza on the menu and the hardest to get right — which is why we make it first, every night, to test the fire.',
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
    tagline: 'Calabrian chilli, a little danger, a lot of joy.',
    story:
      'Sun-cured Calabrian spianata meets crushed San Marzano and sweet mountain wildflower honey infused with crushed peperoncino. Ninety seconds at 485° chars the edges crisp while the centre stays supple.',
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
    ingredients: 'Tomato, garlic, oregano, olive oil',
    tagline: 'The sailor’s breakfast, unchanged since the 1700s.',
    story:
      'No cheese, nowhere to hide. Thinly shaved garlic slices blister into sweetness in the olive oil while wild mountain oregano scents the entire room as it leaves the peel.',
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
    slug: 'boscaiola',
    name: 'Boscaiola',
    price: '€ 16',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Fior di latte, porcini, smoked provola, thyme, pecorino',
    tagline: 'A walk through autumn woods, folded into dough.',
    story:
      'Foraged Irpinia porcini mushrooms roasted over beech embers, layered over smoked provola and fresh fior di latte. Finished straight out of the oven with lemon thyme and aged pecorino.',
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
    number: 'N° 05',
    slug: 'tartufo-nero',
    name: 'Tartufo Nero',
    price: '€ 22',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Smoked provola, black truffle, cream of parmigiano, egg yolk',
    tagline: 'Black truffle, smoked provola and a quiet kind of luxury.',
    story:
      'Velvety 24-month Parmigiano cream under smoked Campanian provola, finished with a glossy cured yolk and fresh Irpinia black truffle shaved tableside while the crust is still steaming.',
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
    number: 'N° 06',
    slug: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    price: '€ 15',
    categoryId: 'bianche',
    categoryLabel: 'PIZZE BIANCHE',
    ingredients: 'Fior di latte, gorgonzola, fontina, parmigiano, walnuts',
    tagline: 'Four cheeses balanced between salt, cream and crunch.',
    story:
      'Sweet Gorgonzola Dolce, nutty Valle d’Aosta fontina, fior di latte and aged Parmigiano melted into a single blistered pie, topped with toasted Sorrento walnuts and cracked black pepper.',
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
    number: 'N° 07',
    slug: 'montanara-fritta',
    name: 'Montanara Fritta',
    price: '€ 8',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Fried dough, tomato, smoked provola, basil',
    tagline: 'Lightly fried cloud of 48-hour dough, kissed by tomato.',
    story:
      'Our slow-fermented dough dropped briefly into hot oil until puffed and golden, then dressed with slow-simmered San Marzano ragù, grated provola and a fresh basil leaf.',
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
    number: 'N° 08',
    slug: 'burrata-and-fichi',
    name: 'Burrata & Fichi',
    price: '€ 13',
    categoryId: 'fritti',
    categoryLabel: 'FRITTI & ANTIPASTI',
    ingredients: 'Burrata, figs, wildflower honey, toasted bread',
    tagline: 'Creamy Pugliese burrata with late-summer figs.',
    story:
      'Hand-tied burrata split at the table beside quartered black figs, a drizzle of warm chestnut honey and wood-charred sourdough brushed with garlic and Cilento oil.',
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
    number: 'N° 09',
    slug: 'tiramisu-della-nonna',
    name: 'Tiramisù della Nonna',
    price: '€ 8',
    categoryId: 'dolci',
    categoryLabel: 'DOLCI',
    ingredients: 'Mascarpone, savoiardi, espresso, cocoa',
    tagline: 'Nonna Lucia’s morning tray, scooped to order.',
    story:
      'Savoiardi soaked in strong Neapolitan moka espresso, layered between whipped mascarpone cream and dusted generously with bitter Dutch cocoa just before it leaves the pass.',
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
    number: 'N° 10',
    slug: 'pastiera-napoletana',
    name: 'Pastiera Napoletana',
    price: '€ 7',
    categoryId: 'dolci',
    categoryLabel: 'DOLCI',
    ingredients: 'Shortcrust, ricotta, cooked wheat, orange blossom, candied citrus',
    tagline: 'Naples’ oldest pastry, perfumed with orange blossom.',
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
    number: 'N° 11',
    slug: 'limonata-affumicata',
    name: 'Limonata Affumicata',
    price: '€ 6',
    categoryId: 'bere',
    categoryLabel: 'DA BERE',
    ingredients: 'Amalfi lemon, oven-smoked honey, mint, sparkling water',
    tagline: 'Bright Amalfi coast citrus over ember-smoked honey.',
    story:
      'Freshly pressed sfusato lemons balanced with honey warmed beside the oak fire, crushed garden mint and cold sparkling mineral water.',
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
    number: 'N° 12',
    slug: 'aranciata-rossa',
    name: 'Aranciata Rossa',
    price: '€ 5',
    categoryId: 'bere',
    categoryLabel: 'DA BERE',
    ingredients: 'Blood orange, a squeeze of lemon, sparkling water',
    tagline: 'Sicilian Moro blood oranges pressed every afternoon.',
    story:
      'Deep ruby juice from sun-ripened Sicilian blood oranges, brightened with a squeeze of lemon and poured cold over crushed ice.',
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
];

export const SIGNATURE_SLUGS = [
  'margherita-doc',
  'diavola',
  'boscaiola',
  'tartufo-nero',
];
