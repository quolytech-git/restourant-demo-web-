import { ASSETS } from './assets.js';

export const METHOD_STEPS = [
  {
    index: '01 / 04',
    numeral: '01',
    meta: 'CAPUTO FLOUR · VESUVIAN WATER',
    title: 'Flour, water, salt.',
    body: 'Stone-milled Caputo flour, Vesuvian spring water and sea salt from Trapani. Nothing we can’t pronounce.',
    image: ASSETS.methodFlour,
    alt: 'Hands dusting stone-milled Caputo flour over dough bench',
  },
  {
    index: '02 / 04',
    numeral: '02',
    meta: '48 HOURS · 4 °C',
    title: 'Forty-eight hours.',
    body: 'A slow, cold ferment builds the airy, leopard-spotted crust you can only get from time.',
    image: ASSETS.methodDough,
    alt: 'Slow cold-fermented pizza dough ball resting',
  },
  {
    index: '03 / 04',
    numeral: '03',
    meta: '485 °C · 90 SECONDS',
    title: 'Fire at 485°.',
    body: 'Ninety seconds inside an oak-fired dome built by hand in 1962. Blistered, tender, done.',
    image: ASSETS.methodOven,
    alt: 'Oak wood flames inside the 1962 brick pizza dome',
  },
  {
    index: '04 / 04',
    numeral: '04',
    meta: 'PEEL TO PLATE · UNDER A MINUTE',
    title: 'Straight to you.',
    body: 'No heat lamps, no waiting. From peel to plate in under a minute, the way Naples intended.',
    image: ASSETS.methodServe,
    alt: 'Fresh Margherita pizza straight from the peel onto wooden board',
  },
];

export const FORNO_METRICS = [
  {
    target: 64,
    unit: ' yrs',
    unitItalic: false,
    caption: 'Of a fire that never went cold',
  },
  {
    target: 485,
    unit: '°',
    unitItalic: false,
    caption: 'Degrees inside the dome',
  },
  {
    target: 48,
    unit: 'h',
    unitItalic: true,
    caption: 'Of slow, cold fermentation',
  },
  {
    target: 90,
    unit: 's',
    unitItalic: true,
    caption: 'From peel to plate',
  },
];

export const STORY_TIMELINE = [
  {
    year: '1962',
    title: 'The oven is built.',
    copy: 'Lucia and her brother haul volcanic stone from Vesuvius and build the dome by hand. The first pizza costs 50 lire.',
    image: 'https://framerusercontent.com/images/In2NsDpkE5HUpfv4npH7e9rAsc.jpg?scale-down-to=1024&width=1800&height=2700',
  },
  {
    year: '1987',
    title: 'A second pair of hands.',
    copy: 'Her son Antonio takes over the peel and adds the bianche to the menu. The queue starts reaching the corner.',
    image: 'https://framerusercontent.com/images/IH27uPRDywTMSiqy5YJL87ca0.jpg?scale-down-to=1024&width=1800&height=2700',
  },
  {
    year: '2009',
    title: 'The world finds us.',
    copy: 'A travel writer calls it the best Margherita in Naples. We politely disagree, then quietly frame the article.',
    image: 'https://framerusercontent.com/images/vygS71HPJ5Hjl5nXM4qvq304Yw.jpg?scale-down-to=1024&width=1800&height=1200',
  },
  {
    year: 'Today',
    title: 'Still burning.',
    copy: 'Gennaro, Lucia’s grandson, runs the oven six nights a week. The dough recipe has not changed by a single gram.',
    image: 'https://framerusercontent.com/images/tYviyNzNal5dR1fkZGAIG2ImIYk.jpg?scale-down-to=1024&width=1600&height=2133',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Gennaro Esposito',
    role: 'PIZZAIOLO, THIRD GENERATION',
    image: 'https://framerusercontent.com/images/VdVdrx7MPxMWuk4T0ipFJaDOCZQ.jpg?scale-down-to=1024&width=1600&height=2400',
  },
  {
    name: 'Marta Russo',
    role: 'HEAD OF DOUGH',
    image: 'https://framerusercontent.com/images/K0CMe1h1QOj7sTr9poZdEYrmmIc.jpg?scale-down-to=2048&width=1800&height=2700',
  },
  {
    name: 'Paolo Bianchi',
    role: 'MAÎTRE D’ & HOST',
    image: 'https://framerusercontent.com/images/tYviyNzNal5dR1fkZGAIG2ImIYk.jpg?scale-down-to=1024&width=1600&height=2133',
  },
];

export const BELIEF_PILLARS = [
  {
    number: '01',
    title: 'Patience',
    body: 'Forty-eight hours for the dough, sixty-four years for the oven. Nothing good here is fast, except the bake.',
  },
  {
    number: '02',
    title: 'Fire',
    body: 'Oak and beech only, lit at noon, never allowed to fall below 450°. The oven is the chef. We assist.',
  },
  {
    number: '03',
    title: 'The table',
    body: 'Pizza is eaten with your hands, at the same table as strangers who become regulars. That part is not optional.',
  },
];
