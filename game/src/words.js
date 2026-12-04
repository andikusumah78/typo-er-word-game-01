// Typo ER word list: 120 common English words, each with a short
// definition written for this game. The definitions are the clue the
// player reads while hunting the one wrong letter.
export const WORDS = [
  { word: 'APPLE', clue: 'A round fruit that grows on trees, red or green' },
  { word: 'BRIDGE', clue: 'A structure that lets you cross a river or a road' },
  { word: 'GARDEN', clue: 'A patch of ground where flowers and vegetables grow' },
  { word: 'CANDLE', clue: 'A stick of wax you light to make a small flame' },
  { word: 'WINDOW', clue: 'A glass opening in a wall that lets in light' },
  { word: 'RIVER', clue: 'A wide stream of water flowing down to the sea' },
  { word: 'MOUNTAIN', clue: 'A very tall hill of rock that rises into the sky' },
  { word: 'PENCIL', clue: 'A thin stick with a dark tip, used for writing' },
  { word: 'SCHOOL', clue: 'A place where children go to learn' },
  { word: 'FRIEND', clue: 'Someone you like, trust and enjoy spending time with' },
  { word: 'HAPPY', clue: 'Feeling glad, pleased and full of joy' },
  { word: 'MUSIC', clue: 'Sounds made by instruments or voices, in a tune' },
  { word: 'FLOWER', clue: 'The bright, sweet-smelling part of a plant that blooms' },
  { word: 'ANIMAL', clue: 'A living creature that moves around and eats' },
  { word: 'BASKET', clue: 'A container woven from thin strips, with a handle' },
  { word: 'BOTTLE', clue: 'A glass or plastic container for drinks' },
  { word: 'CAMERA', clue: 'A device that takes photographs' },
  { word: 'DRAGON', clue: 'A giant fire-breathing creature from old stories' },
  { word: 'ELEPHANT', clue: 'The largest land animal, with a long trunk' },
  { word: 'FEATHER', clue: 'A soft, light thing that covers a bird' },
  { word: 'GUITAR', clue: 'A stringed instrument you strum or pluck' },
  { word: 'HAMMER', clue: 'A tool with a heavy head for hitting nails' },
  { word: 'ISLAND', clue: 'A piece of land with water all around it' },
  { word: 'JACKET', clue: 'A short coat you wear over your other clothes' },
  { word: 'KITCHEN', clue: 'The room in a house where food is cooked' },
  { word: 'LADDER', clue: 'A frame of two rails and rungs for climbing up' },
  { word: 'MAGNET', clue: 'A piece of metal that pulls iron towards it' },
  { word: 'NEEDLE', clue: 'A thin, sharp tool used for sewing' },
  { word: 'OCEAN', clue: 'The huge salty sea that covers most of the Earth' },
  { word: 'PALACE', clue: 'A grand home where a king or queen lives' },
  { word: 'QUEEN', clue: 'A woman who rules a kingdom' },
  { word: 'RABBIT', clue: 'A small furry animal with long ears that hops' },
  { word: 'SADDLE', clue: 'A seat you put on a horse so you can ride it' },
  { word: 'TABLE', clue: 'A flat surface on legs, for eating or working at' },
  { word: 'UMBRELLA', clue: 'A folding cover that keeps the rain off you' },
  { word: 'VILLAGE', clue: 'A small group of houses out in the country' },
  { word: 'WALLET', clue: 'A small case for keeping money and cards in' },
  { word: 'YELLOW', clue: 'The colour of the sun and of lemons' },
  { word: 'ZEBRA', clue: 'A wild horse with black and white stripes' },
  { word: 'ANCHOR', clue: 'A heavy metal hook that holds a ship still' },
  { word: 'BANANA', clue: 'A long, curved yellow fruit' },
  { word: 'CASTLE', clue: 'A large old stone building with towers' },
  { word: 'DESERT', clue: 'A dry, sandy place with almost no rain' },
  { word: 'EAGLE', clue: 'A large bird of prey with very sharp eyes' },
  { word: 'FOREST', clue: 'A large area of land covered with trees' },
  { word: 'GLOBE', clue: 'A round model of the Earth' },
  { word: 'HARBOR', clue: 'A sheltered place where ships dock safely' },
  { word: 'ICE', clue: 'Water frozen hard and cold' },
  { word: 'JUNGLE', clue: 'A thick, tangled forest in a hot country' },
  { word: 'KETTLE', clue: 'A container for boiling water' },
  { word: 'LEMON', clue: 'A sour yellow citrus fruit' },
  { word: 'MIRROR', clue: 'A shiny surface that shows your reflection' },
  { word: 'NOODLE', clue: 'A thin strip of pasta, often eaten in soup' },
  { word: 'ORANGE', clue: 'A round citrus fruit, and the colour of it' },
  { word: 'PIANO', clue: 'A large instrument with black and white keys' },
  { word: 'QUILT', clue: 'A thick bed cover stitched in layers' },
  { word: 'ROCKET', clue: 'A vehicle that carries people up into space' },
  { word: 'SOCCER', clue: 'A game played by kicking a ball into a goal' },
  { word: 'TIGER', clue: 'A large wild cat with orange and black stripes' },
  { word: 'UNCLE', clue: 'Your mother or father\u2019s brother' },
  { word: 'VIOLIN', clue: 'A small stringed instrument played with a bow' },
  { word: 'WAGON', clue: 'A four-wheeled cart pulled by a horse' },
  { word: 'YARN', clue: 'Thick thread used for knitting' },
  { word: 'ZIPPER', clue: 'A fastener that joins two edges with tiny teeth' },
  { word: 'ARROW', clue: 'A thin pointed stick shot from a bow' },
  { word: 'BLANKET', clue: 'A thick cover that keeps you warm in bed' },
  { word: 'CHEESE', clue: 'A food made from milk, often yellow and firm' },
  { word: 'DOLPHIN', clue: 'A clever sea animal that leaps from the waves' },
  { word: 'ENGINE', clue: 'A machine that makes a vehicle move' },
  { word: 'FARMER', clue: 'A person who grows crops and keeps animals' },
  { word: 'GIRAFFE', clue: 'The tallest land animal, with a very long neck' },
  { word: 'HELMET', clue: 'A hard hat that protects your head' },
  { word: 'INSECT', clue: 'A small six-legged creature, like an ant' },
  { word: 'JELLY', clue: 'A sweet, wobbly food made from fruit juice' },
  { word: 'KOALA', clue: 'A grey, tree-climbing animal from Australia' },
  { word: 'LION', clue: 'A big wild cat known as the king of beasts' },
  { word: 'MONKEY', clue: 'A furry animal with a long tail that climbs trees' },
  { word: 'NAPKIN', clue: 'A small cloth you use to wipe your mouth' },
  { word: 'ONION', clue: 'A round vegetable that can make your eyes water' },
  { word: 'PILLOW', clue: 'A soft cushion you rest your head on in bed' },
  { word: 'PUMPKIN', clue: 'A large orange vegetable carved at Halloween' },
  { word: 'PUZZLE', clue: 'A game where you fit pieces together to make a picture' },
  { word: 'RAINBOW', clue: 'A bow of colours in the sky after rain' },
  { word: 'ROBOT', clue: 'A machine that can move and do jobs on its own' },
  { word: 'SANDWICH', clue: 'Two slices of bread with food in between' },
  { word: 'SCISSORS', clue: 'A tool with two blades for cutting paper' },
  { word: 'SHADOW', clue: 'A dark shape made when something blocks the light' },
  { word: 'SHEEP', clue: 'A farm animal with thick woolly fleece' },
  { word: 'SHIRT', clue: 'A piece of clothing for your upper body' },
  { word: 'SNAKE', clue: 'A long, legless animal that slides along the ground' },
  { word: 'SNOW', clue: 'Soft white flakes that fall from the sky when it is cold' },
  { word: 'SOAP', clue: 'A substance you rub on your hands to wash them' },
  { word: 'SPIDER', clue: 'An eight-legged creature that spins webs' },
  { word: 'SPOON', clue: 'A small tool for eating soup and other soft food' },
  { word: 'SPRING', clue: 'The season when flowers start to bloom again' },
  { word: 'STAR', clue: 'A bright point of light in the night sky' },
  { word: 'STONE', clue: 'A small piece of rock' },
  { word: 'STORM', clue: 'Heavy rain with thunder, lightning and strong wind' },
  { word: 'STRAW', clue: 'A thin tube you drink through' },
  { word: 'STREET', clue: 'A road in a town, with houses along it' },
  { word: 'SUMMER', clue: 'The warmest season of the year' },
  { word: 'SUN', clue: 'The star that gives the Earth light and heat' },
  { word: 'SWING', clue: 'A seat hung from ropes that moves back and forth' },
  { word: 'TEMPLE', clue: 'A building where people go to worship' },
  { word: 'THUNDER', clue: 'The loud rumbling sound after lightning' },
  { word: 'TOMATO', clue: 'A red fruit that is often eaten as a vegetable' },
  { word: 'TOOTH', clue: 'One of the hard white things in your mouth' },
  { word: 'TRAIN', clue: 'A line of carriages that runs along rails' },
  { word: 'TREE', clue: 'A tall plant with a woody trunk and branches' },
  { word: 'TURTLE', clue: 'A slow animal that carries a hard shell on its back' },
  { word: 'VALLEY', clue: 'A low place between hills or mountains' },
  { word: 'VOLCANO', clue: 'A mountain that can erupt with hot lava' },
  { word: 'WATER', clue: 'The clear liquid we drink and swim in' },
  { word: 'WHALE', clue: 'The largest animal in the sea' },
  { word: 'WHEEL', clue: 'A round thing that turns and lets things roll along' },
  { word: 'WINTER', clue: 'The coldest season of the year' },
  { word: 'WITCH', clue: 'A woman with magic powers in old stories' },
  { word: 'WIZARD', clue: 'A man with magic powers in old stories' },
  { word: 'WONDER', clue: 'A feeling of surprise and amazement' },
  { word: 'YOUTH', clue: 'The time of life when you are young' },
];

// A tiny deterministic RNG (mulberry32) so a demo screenshot can replay
// the exact same round every time.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Build one round from a word: swap exactly one letter for a different
// letter, so the misspelled word is one letter away from the real word.
export function makeRound(entry, rng) {
  const word = entry.word;
  const wrongIndex = Math.floor(rng() * word.length);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let wrongLetter = alphabet[Math.floor(rng() * 26)];
  while (wrongLetter === word[wrongIndex]) {
    wrongLetter = alphabet[Math.floor(rng() * 26)];
  }
  const typo = word.slice(0, wrongIndex) + wrongLetter + word.slice(wrongIndex + 1);
  return {
    word,
    clue: entry.clue,
    typo,
    wrongIndex,
    correctLetter: word[wrongIndex],
  };
}
