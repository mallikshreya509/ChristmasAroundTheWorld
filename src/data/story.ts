/**
 * Child-friendly storybook content layered on top of countries.json.
 * Every caption describes what is visible in that exact photograph.
 */
export interface Photo {
  /** File name (no extension) inside public/images/web */
  id: string;
  title: string;
  caption: string;
  alt: string;
}

export interface FunFact {
  art: string;
  text: string;
}

export const photoUrl = (id: string, small = false) =>
  `/images/web/${id}${small ? '-sm' : ''}.webp`;

const p = (id: string, title: string, caption: string, alt: string): Photo => ({
  id,
  title,
  caption,
  alt,
});

/** The first photo of each list is the big "hero" picture for that country. */
export const PHOTOS: Record<string, Photo[]> = {
  germany: [
    p('german1', 'Market magic', 'A golden merry-go-round with a prancing horse on top twirls above a busy German Christmas market.', 'Lit carousel and market stalls in front of timber-framed houses at night'),
    p('german2', 'Advent candles', 'Four Advent candles glow around a tiny nativity: one for each Sunday before Christmas.', 'Three purple candles and one pink candle on an evergreen wreath with nativity figures'),
    p('german3', 'The tree is ready!', 'A starry treetop and a mountain of wrapped boxes wait for the big Christmas Eve surprise.', 'Decorated Christmas tree with a white star, surrounded by wrapped presents'),
  ],
  japan: [
    p('japan1', 'Blue light avenue', 'Thousands of blue lights turn the trees icy-bright, while orange Tokyo Tower peeks between them.', 'Trees covered in blue lights along a Tokyo street with Tokyo Tower behind'),
    p('japan2', 'Smile!', 'Two friends squeeze close for a selfie under twinkling trees on a busy evening.', 'A couple taking a selfie in a crowd under trees strung with lights'),
    p('japan3', 'Golden crossing', 'A whole crowd crosses the road inside what looks like a tunnel of golden sparkles.', 'People crossing a street lined with trees lit in gold'),
    p('japan4', 'A view from up high', 'From above, cars and buses glide between frosty-white and amber trees towards Tokyo Tower.', 'Aerial view of a lit Tokyo avenue with Tokyo Tower in the distance'),
    p('japan5', 'Rosy twinkles', 'Street lamps and rosy-pink fairy lights make a cosy path for an evening stroll.', 'Sidewalk lined with trees wrapped in pink lights and glowing lamps'),
  ],
  india: [
    p('india1', 'Santa on parade', 'Santa rides a float made of golden lights while dancers in swirling skirts lead the way.', 'Festive parade with dancers around a lit float carrying Santa'),
    p('india2', 'Market of lanterns', 'A giant red paper ball and glowing lanterns hang over shoppers in a colourful evening market.', 'Crowded market lane under flower strings, lanterns and a large red paper decoration'),
  ],
  mexico: [
    p('mexico1', 'Poinsettia street', 'A giant light-up poinsettia hangs over the street, and a chalkboard lists ponche, tamales and buñuelos.', 'Night street with a church, a tall tree and a poinsettia light decoration'),
    p('mexico2', 'Piñata time!', 'Everyone looks up as a player reaches for the frilly piñata with a rainbow-striped stick.', 'Friends playing with a colourful piñata at night'),
    p('mexico3', 'Stars in the sky', 'Star-shaped piñatas with rainbow tassels dangle above the street like a festive galaxy.', 'Colourful star piñatas and string lights hanging over a street'),
    p('mexico3-nativity', 'A tiny Bethlehem', 'This nacimiento has tiny houses and even cactus plants around baby Jesus, a very Mexican touch.', 'Nativity scene with figures, cacti, small houses and a starry blue sky'),
  ],
  finland: [
    p('finland1', 'Sparkly reindeer', 'Reindeer made of golden lights stand in a snowy city park beside a little red sleigh.', 'Light sculptures of reindeer and a white tree in a snowy park'),
    p('finland2', 'Santa’s snowy village', 'Lanterns light the steps to pointed wooden huts hiding among tall, snow-covered trees.', 'Snowy wooden huts with warm lights in a forest at dusk'),
  ],
  iceland: [
    p('iceland1', 'Dancing sky', 'Green northern lights swirl over a little house outlined in golden bulbs.', 'House covered in lights beneath the aurora'),
    p('iceland2', 'Tree on the corner', 'A twinkling tree stands in the middle of a snowy road as a tiny moon watches over town.', 'Lit Christmas tree at a snowy street junction at dusk'),
    p('iceland3', 'Meet the Yule Lads', 'This drawing shows the cheeky Yule Lads with sausages, a spoon, a pot and a candle.', 'Illustration of bearded Yule Lads in woolly clothes in a snowy lava field'),
  ],
  australia: [
    p('austrelia1', 'A sandy snowman', 'No snow? No problem! This beach “snowman” is made of sand, with shell buttons and a Santa hat.', 'Sand snowman wearing a Santa hat beside the sea'),
    p('austrelia2', 'Snow-globe float', 'Parade dancers in button-covered suits march beside a giant snow globe on a sunny, leafy street.', 'Christmas parade float with a large snow globe and costumed children'),
    p('austrelia3', 'Boxing Santa?', 'Santa pulls on big red gloves as a joke, but Boxing Day isn’t really about boxing!', 'Santa Claus wearing red boxing gloves'),
  ],
  uk: [
    p('uk3', 'Angel over London', 'A huge angel made of lights spreads its wings above a red double-decker bus.', 'Regent Street angel light display over a red London bus'),
    p('uk1', 'Ready, set, SNAP!', 'Paper hats and antlers on! The whole table tugs red Christmas crackers until they go bang.', 'Family pulling Christmas crackers at the dinner table'),
    p('uk2', 'Singing in red and white', 'With red songbooks held high, choir singers open wide for a carol.', 'Choir of children and adults in red and white robes singing'),
    p('uk4', 'A flock of light angels', 'Glittering angels float one behind another above the evening traffic.', 'Angel light decorations over a London street with buses and cars'),
    p('uk5', 'Under the market roof', 'Big red and gold baubles gleam on a tree beneath old lanterns and a curved, painted roof.', 'Christmas tree with red and gold baubles inside an ornate market hall'),
  ],
  philippines: [
    p('philipines3', 'Choosing a parol', 'Two shoppers gaze at a wall of glowing parols in flower and star shapes.', 'People looking at colourful lit lanterns at a stall'),
    p('philipines2', 'Shell-bright shop', 'A shopkeeper sits among lanterns made of pearly shell panels that glow like little moons.', 'Vendor surrounded by capiz shell lamps and star lanterns'),
    p('philipines4', 'A road of stars', 'Giant star lanterns line up along the road, lighting the way for the evening traffic.', 'Row of large star lanterns beside a busy road at night'),
    p('philipines5', 'Paper star glow', 'Red star lanterns with swirly patterns shine like fireworks in the dark.', 'Close-up of patterned red paper star lanterns'),
    p('philipines1', 'Little lantern friends', 'A red star and a rooster-shaped lantern swing side by side on their strings.', 'Small star and animal shaped lanterns hanging from strings'),
  ],
  italy: [
    p('italy3', 'Tree by the Colosseum', 'A tree with a shooting star on top sparkles beside Rome’s ancient Colosseum.', 'White-lit Christmas tree in front of the Colosseum'),
    p('italy2', 'Cone-roof lane', 'Garlands and poinsettias dress a white stone lane lined with pointy trulli roofs.', 'Decorated alley with cone-shaped stone roofs'),
    p('italy1', 'Snowy stroll', 'Walkers bundle up as snow drifts past strings of star-shaped lights.', 'People walking down a snowy street under star lights'),
    p('italy4', 'Big red bows', 'A tower-tall tree tied with giant red bows lights up a square in Florence.', 'Tall lit tree with red bows in front of a marble church'),
  ],
  brazil: [
    p('brazil1', 'Palms and a tree', 'Palm trees frame a tall Christmas tree beside the pointed spire of São Paulo’s cathedral.', 'Christmas tree and palm trees in front of a Gothic cathedral'),
    p('brazil2', 'Fireworks on the water', 'Golden fireworks shower down beside a blue Christmas tree that seems to float on the water.', 'Lit tree on the water with fireworks'),
    p('brazil3', 'Floating Santa', 'A gigantic Santa made of lights stands on a raft and admires his own reflection.', 'Giant illuminated Santa figure on a platform in a river at night'),
    p('brazil4', 'Parade in Gramado', 'Santa waves from his sleigh as a float of tiny houses rolls through Gramado.', 'Night parade with Santa, reindeer and a miniature village float'),
    p('brazil5', 'A secret friend’s gift', 'Hands pass a present tied with red-and-white string, just right for an Amigo Secreto swap.', 'Two people exchanging a wrapped gift'),
  ],
  ethiopia: [
    p('ethiopia1', 'Flame in the crowd', 'A woman in a soft white shawl holds a glowing flame high as people gather around her.', 'Woman in white holding a lit torch among a crowd'),
    p('ethiopia-lalibela', 'Lalibela’s rock church', 'A sea of white shawls surrounds a cross-shaped church carved down into the rock.', 'Thousands of worshippers around the rock-hewn Church of St George'),
    p('ethiopia2', 'Playing genna', 'Two players crouch with curved sticks, ready to battle for the little wooden ball.', 'Two boys playing a stick and ball game'),
    p('ethiopia3', 'Umbrellas on parade', 'Clergy in embroidered robes walk beneath fringed umbrellas, a sight at big church festivals.', 'Procession of clergy with decorated umbrellas'),
  ],
  sweden: [
    p('sweden2', 'Lucia’s crown', 'The singer playing Lucia wears a crown of candles and leads her choir in white.', 'Lucia with a candle crown in front of a choir'),
    p('swden3', 'Candles on the stairs', 'Singers in white gowns and red sashes make a glowing line down the steps.', 'Lucia procession on a staircase'),
    p('sweden1', 'Snow and window light', 'Candles shine in the window while a snow-heavy tree twinkles in the blue evening.', 'Snowy yard with a lit tree beside a cottage window'),
  ],
  usa: [
    p('us2', 'City giant', 'A glowing tree with an angel on top stands almost as proud as the skyscrapers.', 'Huge lit Christmas tree among tall city buildings'),
    p('us1', 'Hop in the sleigh', 'A shiny red sleigh sends “Merry Christmas” from St. Augustine, Florida.', 'Red sleigh beside a decorated tree'),
    p('us3', 'Bauble rainbow', 'Blue, green and purple ornaments dot a tall tree topped with a golden star.', 'City Christmas tree with colourful ornaments and a star'),
  ],
};

export const FUN_FACTS: Record<string, FunFact[]> = {
  germany: [
    { art: '🚪', text: 'Advent calendars began in Germany: one little door for every day!' },
    { art: '🍞', text: 'Dresden bakes a giant Stollen that weighs more than a car!' },
    { art: '🌲', text: 'The song “O Christmas Tree” started as German “O Tannenbaum.”' },
  ],
  japan: [
    { art: '🍗', text: 'Many families order fried chicken for Christmas dinner!' },
    { art: '🍓', text: 'Christmas cake is red and white: strawberries and cream!' },
    { art: '🏫', text: 'December 25 isn’t a public holiday, so many grown-ups go to work.' },
  ],
  india: [
    { art: '🍌', text: 'Some families decorate a banana or mango tree!' },
    { art: '⭐', text: 'In Kerala, big paper stars glow outside many homes.' },
    { art: '🎉', text: 'In Hindi, Christmas is often called “Bada Din,” the Big Day.' },
  ],
  mexico: [
    { art: '🌺', text: 'Poinsettia flowers first came from Mexico!' },
    { art: '🕯️', text: 'Las Posadas parties go on for nine nights in a row.' },
    { art: '👑', text: 'Many children get presents from the Three Kings on January 6.' },
  ],
  finland: [
    { art: '🐐', text: 'Finland’s name for Santa, Joulupukki, means “Yule Goat”!' },
    { art: '🏔️', text: 'Finnish stories say Santa lives on a fell called Korvatunturi.' },
    { art: '🥣', text: 'Find the almond in your porridge and you get good luck!' },
  ],
  iceland: [
    { art: '🧦', text: 'Thirteen Yule Lads visit, one each night before Christmas!' },
    { art: '🥔', text: 'Been naughty? You might find a potato in your shoe!' },
    { art: '🐈', text: 'Legend says a giant Yule Cat looks for people without new clothes!' },
  ],
  australia: [
    { art: '🏖️', text: 'Christmas comes in summer, so some people head to the beach!' },
    { art: '🩰', text: 'Pavlova dessert is named after a ballerina, Anna Pavlova.' },
    { art: '⛵', text: 'A big yacht race sets sail from Sydney on Boxing Day.' },
  ],
  uk: [
    { art: '💌', text: 'The first printed Christmas cards for sale came from London in 1843.' },
    { art: '🎊', text: 'A London sweet maker, Tom Smith, invented the Christmas cracker.' },
    { art: '🎄', text: 'Norway sends London a giant tree for Trafalgar Square each year.' },
  ],
  philippines: [
    { art: '🎶', text: 'Christmas songs can start as early as September!' },
    { art: '🌟', text: 'Some giant lanterns are taller than a grown-up giraffe!' },
    { art: '🌙', text: 'The big Noche Buena feast happens at midnight.' },
  ],
  italy: [
    { art: '🧹', text: 'La Befana flies on a broomstick to bring sweets on January 6!' },
    { art: '🐮', text: 'The first living nativity is credited to St. Francis, in 1223.' },
    { art: '🍰', text: 'Tall, fluffy panettone cake comes from the city of Milan.' },
  ],
  brazil: [
    { art: '🎅', text: 'In Brazil, Santa is called Papai Noel!' },
    { art: '☀️', text: 'It’s summer at Christmas, so it can be very hot!' },
    { art: '🎁', text: 'In “Amigo Secreto,” you guess who your secret gift friend is.' },
  ],
  ethiopia: [
    { art: '📆', text: 'Ethiopia’s calendar has 13 months!' },
    { art: '🏑', text: '“Genna” means Christmas, and it’s also a hockey-like game!' },
    { art: '⛪', text: 'Lalibela’s famous churches are carved out of solid rock.' },
  ],
  sweden: [
    { art: '🦆', text: 'Lots of Swedes watch Donald Duck on TV on Christmas Eve!' },
    { art: '🐐', text: 'The town of Gävle builds a giant goat out of straw.' },
    { art: '🥐', text: 'Golden saffron buns are curled into an S shape.' },
  ],
  usa: [
    { art: '🛰️', text: 'Sky-watchers have “tracked” Santa since 1955. Now NORAD does it!' },
    { art: '🦌', text: 'Rudolph first appeared in a shop’s storybook in 1939.' },
    { art: '🍪', text: 'Many children leave milk and cookies out for Santa.' },
  ],
};

/** Illustrations for foods that have no dedicated photo of the actual dish. */
export const FOOD_ART: Record<string, string> = {
  'Lebkuchen & Glühwein': '🍪',
  'Rich Spiced Plum Cake': '🍰',
  'Goan Kuswar Platter': '🍪',
  'Tamales & Bacalao': '🫔',
  'Ponche Navideño': '🍹',
  Riisipuuro: '🥣',
  'Joulutorttu & Glögi': '⭐',
  Laufabrauð: '🫓',
  'Hangikjöt & Malt og Appelsín': '🍖',
  'Chilled Prawns & Seafood': '🦐',
  'Summer Pavlova': '🍓',
  'Mince Pies': '🥧',
  'Roast Dinner & Pudding': '🍗',
  'Puto Bumbóng': '🍡',
  'Noche Buena Feast': '🍽️',
  'Panettone & Pandoro': '🍞',
  'Regional Eve Feasts': '🍝',
  'Farofa & Tropical Fruits': '🍍',
  Rabanada: '🍞',
  'Doro Wat & Injera': '🍲',
  'Tej (Honey Wine)': '🍯',
  Lussekatter: '🥐',
  'Julbord & Glögg': '🧆',
  'Sugar Cookies & Gingerbread': '🍪',
  'Holiday Roast & Eggnog': '🥛',
};
