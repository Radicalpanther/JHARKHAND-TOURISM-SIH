export const personas = [
  {
    id: 'waterfall',
    label: 'Waterfall Chaser',
    emoji: '💧',
    tag: 'Cascades & River Gorges',
    description: 'Hunt 98-metre granite drops, monsoon pools, and hidden plateau waterfalls.',
    destinations: ['Hundru Falls', 'Dassam Falls', 'Lodh Falls', 'Usri Falls'],
  },
  {
    id: 'art',
    label: 'Tribal Art Connoisseur',
    emoji: '🎨',
    tag: 'GI Murals & Living Craft',
    description: 'Sit with Sohrai painters, Paitkar scroll artists, and Chhau mask makers.',
    destinations: ['Hazaribagh Art Walk', 'Amadubi Paitkar Village', 'Seraikela Chhau'],
  },
  {
    id: 'forest',
    label: 'Forest Trekker',
    emoji: '🌲',
    tag: 'Sal Canopy & Sanctuaries',
    description: 'Walk carbon-neutral trails through Saranda, Betla, and Dalma elephant country.',
    destinations: ['Betla Canopy Trail', 'Saranda Forest Walk', 'Dalma Hills'],
  },
  {
    id: 'spiritual',
    label: 'Spiritual Seeker',
    emoji: '🕊️',
    tag: 'Jyotirlinga & Shikharji',
    description: 'Pilgrim paths to Baidyanath, Parasnath, Rajrappa, and Maluti terracotta shrines.',
    destinations: ['Baidyanath Dham', 'Parasnath Peak', 'Chhinnamasta Temple'],
  },
];

export const travelHighlights = [
  {
    id: 'sarhul',
    title: 'Sarhul Spring Festival',
    season: 'March – April',
    badge: 'Spring Ritual',
    location: 'Sarna Sacred Groves',
    description:
      'The ceremonial marriage of Earth and Sun. Sal blossoms are offered in sacred groves honouring nature’s annual regeneration.',
    image: '/images/SARHUL.jpeg',
    href: '/cultural-heritage?category=festival',
  },
  {
    id: 'karam',
    title: 'Karam Harvest Festival',
    season: 'August – September',
    badge: 'Harvest Rhythms',
    location: 'Village Courtyards (Akhra)',
    description:
      'Dedicated to Karam-Devta for youth, prosperity, and crop abundance. Night-long circle dancing around sacred Karam branches.',
    image: '/images/KARMA.jpeg',
    href: '/cultural-heritage?category=festival',
  },
  {
    id: 'sohrai-painting-season',
    title: 'Sohrai & Khovar Murals',
    season: 'October – November',
    badge: 'Living Canvases',
    location: 'Hazaribagh & East Singhbhum',
    description:
      'Post-monsoon harvest season when village mud homes become galleries of wild animals and sacred geometric motifs.',
    image: '/images/SOHRAI PAINTING.jpeg',
    href: '/cultural-heritage?category=art',
  },
  {
    id: 'tusu',
    title: 'Tusu Parab & Folk Fair',
    season: 'January',
    badge: 'Winter Harvest',
    location: 'Subarnarekha River Banks',
    description:
      'Winter riverbank gatherings where maidens craft colourful Chaudal structures and sing ancient ballads.',
    image: '/images/JHUMAIR (1).jpeg',
    href: '/cultural-heritage?category=festival',
  },
];

export const bentoDestinations = [
  {
    id: 'hundru',
    title: 'Hundru Cascades',
    subtitle: 'Subarnarekha River · 98 m granite drop',
    location: 'Ranchi Plateau',
    image: '/images/HUNDRU.webp',
    slug: 'ranchi',
    span: 'md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2',
    aspect: 'min-h-[280px] lg:min-h-[440px]',
  },
  {
    id: 'netarhat',
    title: 'Netarhat Sunset',
    subtitle: 'Queen of Chotanagpur',
    location: 'Latehar Highlands',
    image: '/images/NETARHAT.jpg',
    slug: 'latehar',
    span: 'lg:col-span-1',
    aspect: 'min-h-[210px]',
  },
  {
    id: 'parasnath',
    title: 'Parasnath Shikharji',
    subtitle: '1,365 m sacred summit',
    location: 'Giridih Ridge',
    image: '/images/PARASNATH HILL 2.jpg',
    slug: 'giridih',
    span: 'lg:col-span-1',
    aspect: 'min-h-[210px]',
  },
  {
    id: 'patratu',
    title: 'Patratu Valley',
    subtitle: 'Hairpin curves & forest lake',
    location: 'Ramgarh Range',
    image: '/images/patratu.jpg',
    slug: 'ramgarh',
    span: 'lg:col-span-1',
    aspect: 'min-h-[210px]',
  },
  {
    id: 'betla',
    title: 'Betla National Park',
    subtitle: 'Sal forest & tiger reserve',
    location: 'Palamu Bio-Reserve',
    image: '/images/eco-trail.png',
    slug: 'latehar',
    span: 'lg:col-span-1',
    aspect: 'min-h-[210px]',
  },
  {
    id: 'saranda',
    title: 'Saranda Sal Sanctuary',
    subtitle: 'Asia’s largest Sal forest canopy',
    location: 'West Singhbhum',
    image: '/images/moti waterfall.webp',
    slug: 'west-singhbhum',
    span: 'lg:col-span-4',
    aspect: 'min-h-[210px]',
  },
];

export const crafts = [
  {
    id: 'sohrai-khovar',
    category: 'GI-Tagged Tribal Mud Art',
    title: 'Sohrai & Khovar Painting',
    location: 'Hazaribagh Heritage Cluster',
    description:
      'Ritual wall paintings by indigenous women using natural clay ochres — kaolin, manganese, iron oxide — celebrating harvest, fertility, and bridal chambers.',
    image: '/images/KHOVAR PAINTING.jpeg',
    tags: ['UNESCO Recognized', 'GI Tagged'],
    href: '/cultural-heritage?category=art',
    districtSlug: 'hazaribagh',
  },
  {
    id: 'paitkar-dokra',
    category: 'Scroll Art & Lost-Wax Metal',
    title: 'Dokra & Paitkar Scroll Art',
    location: 'Amadubi · East Singhbhum',
    description:
      'One of India’s oldest scroll-painting lineages, told in natural dyes, alongside 4,000-year-old Dokra beeswax bronze casting by Malhar metalcrafters.',
    image: '/images/PAITKAR.jpeg',
    tags: ['Chitrakar Lineage', 'Harappan Craft'],
    href: '/cultural-heritage?category=art',
    districtSlug: 'east-singhbhum',
  },
  {
    id: 'mandar-bamboo',
    category: 'Percussion & Forest Weave',
    title: 'Mandar & Bamboo Craft',
    location: 'Santhal, Munda, Ho Villages',
    description:
      'The Mandar clay drum is the heartbeat of Jharkhand’s festivals, paired with renewable bamboo basketry from Sal-forest thickets.',
    image: '/images/MANDAR - INSTRUMENT.jpeg',
    tags: ['Folk Rhythm', 'Forest Produce'],
    href: '/cultural-heritage?category=art',
    districtSlug: 'dumka',
  },
];

export const curatedTips = [
  {
    id: 'season',
    title: 'Best visiting months',
    image: '/images/PARASNATH HILL 1.jpg',
    body: 'October–March is the plateau’s kindest window: cool treks, clear Parasnath skies, and open safari tracks. Waterfalls peak July–September — stay behind marked rails after rain.',
    tags: ['Oct – Mar', 'Monsoon Falls'],
    href: '/eco-tourism',
    cta: 'See eco trails',
  },
  {
    id: 'sarna',
    title: 'Sarna grove sanctity',
    image: '/images/SOHRAI.jpeg',
    body: 'Sarna sthals are living worship groves, not picnic lawns. Ask before photographing rituals, do not pluck Sal blossoms, and keep voices low around village priests and sacred trees.',
    tags: ['Sacred Groves', 'Code of Conduct'],
    href: '/cultural-heritage?category=festival',
    cta: 'Read living traditions',
  },
  {
    id: 'permits',
    title: 'Forest permit notices',
    image: '/images/mahuadanr wolf sanctuary.jfif',
    body: 'Betla, Palamu Tiger Reserve, Saranda, and Dalma require forest-department entry and a local guide. Carry ID, skip drones in core zones, and book jeeps only through verified counters.',
    tags: ['Forest Permit', 'Guided Access'],
    href: '/eco-tourism?category=wildlife',
    cta: 'Wildlife sanctuaries',
  },
];

export const artisanStories = [
  {
    id: 'sumati',
    name: 'Sumati Oraon',
    role: 'Master Sohrai Mud Artist',
    location: 'Hazaribagh Heritage Cluster',
    quote:
      'When visitors sit with us on mud verandas to paint with natural clays, our daughters take pride in preserving our ancestral GI art.',
    image: '/images/SOHRAI PAINTING.jpeg',
  },
  {
    id: 'budhna',
    name: 'Budhna Santhal',
    role: 'Dokra Lost-Wax Metalcrafter',
    location: 'Khunti Crafts Village',
    quote:
      'Each bronze figurine is sculpted by hand with beeswax and clay. The wax vanishes in fire, but the tribal legacy endures.',
    image: '/images/dokra-craft.png',
  },
  {
    id: 'birsa',
    name: 'Birsa Munda',
    role: 'Lead Forest Eco-Guide',
    location: 'Betla Bio-Reserve',
    quote:
      'The forest is our mother. We guide travellers along canopy trails with reverence, sharing oral histories that keep sacred groves untouched.',
    image: '/images/tribal-guide.png',
  },
];

export const impactMetrics = [
  { number: '29.7%', label: 'Forest Canopy Cover', sub: 'Of total state land area preserved' },
  { number: '32+', label: 'Indigenous Tribal Lineages', sub: 'Living cultural traditions & languages' },
  { number: '85+', label: 'Verified Village Homestays', sub: 'Community owned & operated' },
  { number: '24', label: 'District Eco-Guides', sub: 'Interactive map of living destinations' },
];

export const ecoCatalog = [
  {
    id: 'hundru',
    category: 'waterfalls',
    title: 'Hundru Falls',
    district: 'Ranchi',
    slug: 'ranchi',
    season: 'Jul – Feb',
    image: '/images/HUNDRU.webp',
    tagline: 'Where the Subarnarekha plunges 98 metres over granite cliffs.',
    description:
      'One of Jharkhand’s most iconic cascades. The Subarnarekha drops over a rocky escarpment into a gorge framed by Sal forest — best after monsoon, with marked viewing rails.',
  },
  {
    id: 'dassam',
    category: 'waterfalls',
    title: 'Dassam Falls',
    district: 'Ranchi',
    slug: 'ranchi',
    season: 'Jul – Jan',
    image: '/images/hundru.jfif',
    tagline: 'The Kanchi River tumbling through a forested gorge.',
    description:
      'A spectacular drop of the Kanchi River near Taimara. Dense greenery, rock pools, and a quieter alternative to Hundru on weekdays.',
  },
  {
    id: 'lodh',
    category: 'waterfalls',
    title: 'Lodh Falls',
    district: 'Latehar',
    slug: 'latehar',
    season: 'Aug – Dec',
    image: '/images/moti waterfall.webp',
    tagline: 'Jharkhand’s highest waterfall, hidden in Latehar forest.',
    description:
      'Also called Burha Ghagh, Lodh Falls is the state’s tallest cascade, descending through a rugged, forested landscape near Netarhat.',
  },
  {
    id: 'usri',
    category: 'waterfalls',
    title: 'Usri Falls',
    district: 'Giridih',
    slug: 'giridih',
    season: 'Jul – Feb',
    image: '/images/URSI FALLS.jfif',
    tagline: 'A three-step cascade on the road to Parasnath.',
    description:
      'Usri Falls drops in distinct terraces over rock ledges. Pair it with a Parasnath pilgrimage for a full Giridih day.',
  },
  {
    id: 'moti',
    category: 'waterfalls',
    title: 'Moti Jharna',
    district: 'Sahibganj',
    slug: 'sahibganj',
    season: 'Oct – Mar',
    image: '/images/moti waterfall.webp',
    tagline: 'A pearl cascade on the Rajmahal edge of the Ganges.',
    description:
      'Moti Jharna is a serene waterfall near Sahibganj, combining riverine bird country with a classic picnic cascade.',
  },
  {
    id: 'panchghagh',
    category: 'waterfalls',
    title: 'Panchghagh Falls',
    district: 'Khunti',
    slug: 'khunti',
    season: 'Jul – Jan',
    image: '/images/HUNDRU.webp',
    tagline: 'Five streams fanning across a wide rock apron.',
    description:
      'Five channels of the Banai River spread over a broad rocky bed — a family-friendly cascade near Khunti, close to Birsa Munda’s birthplace.',
  },
  {
    id: 'betla',
    category: 'wildlife',
    title: 'Betla National Park & Palamu Tiger Reserve',
    district: 'Latehar / Palamu',
    slug: 'latehar',
    season: 'Nov – Apr',
    image: '/images/eco-trail.png',
    tagline: 'Tigers, elephants, and ancient forts inside Sal wilderness.',
    description:
      'One of India’s early tiger reserves. Jeep safaris, watchtowers, and Palamu Fort ruins sit inside a landscape of Sal, bamboo, and 170 bird species.',
  },
  {
    id: 'dalma',
    category: 'wildlife',
    title: 'Dalma Wildlife Sanctuary',
    district: 'East Singhbhum',
    slug: 'east-singhbhum',
    season: 'Oct – May',
    image: '/images/dalma wildlife.jfif',
    tagline: 'Elephants roaming the green hills above Jamshedpur.',
    description:
      'Dalma is renowned for its Asian elephant population and ridge treks with views over Dimna Lake and the industrial valley below.',
  },
  {
    id: 'mahuadanr',
    category: 'wildlife',
    title: 'Mahuadanr Wolf Sanctuary',
    district: 'Latehar',
    slug: 'latehar',
    season: 'Nov – Mar',
    image: '/images/mahuadanr wolf sanctuary.jfif',
    tagline: 'India’s first sanctuary dedicated to the Indian wolf.',
    description:
      'Grassland-forest mosaic protecting the elusive Indian wolf — a quieter, specialist wildlife trail beyond the usual tiger circuit.',
  },
  {
    id: 'udhwa',
    category: 'wildlife',
    title: 'Udhwa Lake Bird Sanctuary',
    district: 'Sahibganj',
    slug: 'sahibganj',
    season: 'Nov – Feb',
    image: '/images/Udhwa Lake Bird Sanctuary.jfif',
    tagline: 'Migratory waterbirds on oxbow lakes of the Ganges.',
    description:
      'Jharkhand’s only bird sanctuary. Winter brings bar-headed geese, ducks, and waders to the Udhwa and Pataura lakes.',
  },
  {
    id: 'hazaribagh-ws',
    category: 'wildlife',
    title: 'Hazaribagh Wildlife Sanctuary',
    district: 'Hazaribagh',
    slug: 'hazaribagh',
    season: 'Oct – Apr',
    image: '/images/eco-trail.png',
    tagline: 'A classic plateau sanctuary of deer, sloth bear, and Sal.',
    description:
      'Rolling hills, Canary Hill viewpoints, and a historic sanctuary adjoining the Sohrai painting villages of Hazaribagh.',
  },
  {
    id: 'netarhat',
    category: 'hills',
    title: 'Netarhat',
    district: 'Latehar',
    slug: 'latehar',
    season: 'Oct – Mar',
    image: '/images/NETARHAT.jpg',
    tagline: 'Queen of Chotanagpur — pine ridges and famous sunsets.',
    description:
      'A hill station of pine and Sal, known for Magnolia Point sunsets, Koel View, and cool nights after the plateau heat.',
  },
  {
    id: 'parasnath',
    category: 'hills',
    title: 'Parasnath Hill (Shikharji)',
    district: 'Giridih',
    slug: 'giridih',
    season: 'Oct – Mar',
    image: '/images/PARASNATH HILL 1.jpg',
    tagline: 'Jharkhand’s highest peak at 1,365 m — Jain and Santal sacred ground.',
    description:
      'Twenty of twenty-four Jain Tirthankaras are believed to have attained moksha here. Santals revere the hill as Marang Buru.',
  },
  {
    id: 'patratu',
    category: 'hills',
    title: 'Patratu Valley',
    district: 'Ramgarh',
    slug: 'ramgarh',
    season: 'Oct – Apr',
    image: '/images/patratu.jpg',
    tagline: 'Hairpin curves dropping to a forest-ringed reservoir.',
    description:
      'A cinematic drive of serpent bends above Patratu Dam, pairing well with Rajrappa’s Chhinnamasta Temple.',
  },
  {
    id: 'trikuta',
    category: 'hills',
    title: 'Trikuta Hills',
    district: 'Deoghar',
    slug: 'deoghar',
    season: 'Oct – Mar',
    image: '/images/BAIDYANATH TEMPLE 1.png',
    tagline: 'Three peaks, a ropeway, and the approach to Baidyanath Dham.',
    description:
      'Trikut’s 2,470-ft triple summit is a short pilgrimage-and-view excursion from Deoghar, with a popular ropeway.',
  },
];

export const culturalCatalog = [
  {
    id: 'sohrai',
    category: 'art',
    title: 'Sohrai Painting',
    district: 'Hazaribagh',
    slug: 'hazaribagh',
    image: '/images/SOHRAI PAINTING.jpeg',
    tagline: 'Harvest mural art in natural earth pigments.',
    description:
      'Painted by tribal women after harvest, Sohrai murals use red, black, white, and ochre clays. Animals, birds, and trees honour cattle and the earth.',
  },
  {
    id: 'khovar',
    category: 'art',
    title: 'Khovar Painting',
    district: 'Hazaribagh',
    slug: 'hazaribagh',
    image: '/images/KHOVAR PAINTING.jpeg',
    tagline: 'Bridal-chamber wall art unique to Jharkhand.',
    description:
      'Designs are scratched through layers of black and white clay for wedding rooms — peacocks, vines, fish, and fertility symbols.',
  },
  {
    id: 'paitkar',
    category: 'art',
    title: 'Paitkar Scroll Painting',
    district: 'East Singhbhum',
    slug: 'east-singhbhum',
    image: '/images/PAITKAR.jpeg',
    tagline: 'Amadubi’s Chitrakar storytelling scrolls.',
    description:
      'One of India’s oldest scroll traditions. Natural dyes on handmade paper or cloth narrate mythology, folklore, and moral village tales.',
  },
  {
    id: 'mandar',
    category: 'art',
    title: 'Mandar Drum',
    district: 'Statewide',
    slug: 'dumka',
    image: '/images/MANDAR - INSTRUMENT.jpeg',
    tagline: 'The heartbeat of Jharkhand’s folk rhythm.',
    description:
      'A double-sided hand drum of wood and leather, played at the waist during Sarhul, Karam, and Santhali dances.',
  },
  {
    id: 'paika',
    category: 'dance',
    title: 'Paika Dance',
    district: 'Kolhan & South Chotanagpur',
    slug: 'khunti',
    image: '/images/PAIKA (1).jpeg',
    tagline: 'Martial dance of Munda and Oraon warriors.',
    description:
      'Swords, shields, and thunderous drums. Paika is performed at Sarhul and community gatherings as a living warrior tradition.',
  },
  {
    id: 'jhumair',
    category: 'dance',
    title: 'Jhumair Dance',
    district: 'Statewide',
    slug: 'ranchi',
    image: '/images/JHUMAIR (1).jpeg',
    tagline: 'Harvest circle dance with Mandar and flute.',
    description:
      'Synchronised group steps celebrating harvests, rural life, and social harmony — Jharkhand’s signature folk form.',
  },
  {
    id: 'santhali',
    category: 'dance',
    title: 'Santhali Dance',
    district: 'Santhal Pargana',
    slug: 'dumka',
    image: '/images/SANTHALI (1).jpeg',
    tagline: 'Interconnected lines of women, Mandar and Tirio flute.',
    description:
      'Performed at Baha, Sohrai, and Karam. A living emblem of Santhal unity and a deep bond with forest and field.',
  },
  {
    id: 'chhau',
    category: 'dance',
    title: 'Seraikela Chhau',
    district: 'Seraikela Kharsawan',
    slug: 'seraikela-kharsawan',
    image: '/images/PAIKA (2).jpeg',
    tagline: 'UNESCO-recognised masked martial dance-theatre.',
    description:
      'Seraikela Chhau blends martial movement, mythology, and elaborate masks. The palace town remains its living school.',
  },
  {
    id: 'sarhul-c',
    category: 'festival',
    title: 'Sarhul',
    district: 'Statewide',
    slug: 'ranchi',
    image: '/images/SARHUL.jpeg',
    tagline: 'Spring New Year among Sal blossoms.',
    description:
      'The most celebrated tribal festival in Jharkhand. Sal flowers are offered in Sarna groves; processions, dance, and nature worship follow.',
  },
  {
    id: 'karam-c',
    category: 'festival',
    title: 'Karma (Karam)',
    district: 'Statewide',
    slug: 'gumla',
    image: '/images/KARMA.jpeg',
    tagline: 'All-night worship of the Karam tree.',
    description:
      'Oraon, Munda, and Ho communities dance around Karam branches for prosperity, youth, and crop abundance.',
  },
  {
    id: 'sohrai-f',
    category: 'festival',
    title: 'Sohrai Festival',
    district: 'Hazaribagh',
    slug: 'hazaribagh',
    image: '/images/SOHRAI.jpeg',
    tagline: 'Cattle, harvest, and the famous wall murals.',
    description:
      'After Diwali, homes become galleries. Cattle are honoured and women paint Sohrai motifs in natural clays.',
  },
  {
    id: 'dhuska',
    category: 'food',
    title: 'Dhuska',
    district: 'Statewide',
    slug: 'ranchi',
    image: '/images/DHUSKA (1).jpeg',
    tagline: 'Crispy rice-and-lentil bread — Jharkhand’s signature plate.',
    description:
      'Deep-fried fermented batter of rice and lentils, served with aloo ghugni. The everyday dish visitors should not miss.',
  },
  {
    id: 'rugra',
    category: 'food',
    title: 'Rugra (Rugda)',
    district: 'Forest belts',
    slug: 'latehar',
    image: '/images/RUGRA.jpeg',
    tagline: 'Monsoon wild mushroom, forest-to-table.',
    description:
      'A rare seasonal mushroom gathered from Sal forests. Earthy, brief-season, and a living tribal foodway.',
  },
  {
    id: 'thekua',
    category: 'food',
    title: 'Thekua',
    district: 'Statewide',
    slug: 'deoghar',
    image: '/images/THEKUA.jpeg',
    tagline: 'Wheat, jaggery, and ghee — a Chhath souvenir sweet.',
    description:
      'Crunchy festive biscuits offered at Chhath and carried home as a cultural edible souvenir.',
  },
  {
    id: 'baidyanath',
    category: 'temple',
    title: 'Baba Baidyanath Jyotirlinga',
    district: 'Deoghar',
    slug: 'deoghar',
    image: '/images/BAIDYANATH TEMPLE 1.png',
    tagline: 'One of the twelve Jyotirlingas and a Shakti Peetha.',
    description:
      'An ancient complex of 22 temples. Shravani Mela draws millions of kanwariyas carrying Ganga water from Sultanganj.',
  },
  {
    id: 'chhinnamasta',
    category: 'temple',
    title: 'Chhinnamasta Temple, Rajrappa',
    district: 'Ramgarh',
    slug: 'ramgarh',
    image: '/images/CHHINNAMASTA TEMPLE 1.jpeg',
    tagline: 'Shakti shrine at the Damodar–Bhairavi confluence.',
    description:
      'A fierce form of the Goddess at a dramatic river confluence. Navratri and Durga Puja fill the ghats.',
  },
  {
    id: 'maluti',
    category: 'temple',
    title: 'Maluti Terracotta Temples',
    district: 'Dumka',
    slug: 'dumka',
    image: '/images/MALUTI.jpeg',
    tagline: 'A 17th–19th century village of 72 surviving temples.',
    description:
      'Once 108 terracotta shrines. Intricate brick temples dedicated mainly to Lord Shiva, set in a living heritage village.',
  },
  {
    id: 'parasnath-t',
    category: 'temple',
    title: 'Parasnath (Shikharji)',
    district: 'Giridih',
    slug: 'giridih',
    image: '/images/PARASNATH HILL 2.jpg',
    tagline: 'Jainism’s holiest hill, 20 Tirthankaras’ moksha site.',
    description:
      'A demanding sacred trek to hilltop temples with panoramic plateau views. Cooler months are the kindest for the climb.',
  },
  {
    id: 'state-museum',
    category: 'museum',
    title: 'State Museum, Hotwar',
    district: 'Ranchi',
    slug: 'ranchi',
    image: '/images/STATE MUSEM (1).jpeg',
    tagline: 'Jharkhand’s largest museum of archaeology and tribal life.',
    description:
      'Sculptures, pottery, ethnographic galleries, and tribal life exhibits — the best single-stop primer on the state.',
  },
  {
    id: 'tribal-museum',
    category: 'museum',
    title: 'Tribal Research Institute & Museum',
    district: 'Ranchi',
    slug: 'ranchi',
    image: '/images/TRIBAL MUSEUM.jpeg',
    tagline: 'Life-size village models, costumes, instruments, weapons.',
    description:
      'Dedicated to Jharkhand’s indigenous communities. The most authentic indoor insight into living tribal heritage.',
  },
];

export const pledgeTenets = [
  {
    id: 'trace',
    title: 'Leave No Trace',
    text: 'I will refuse single-use plastic, carry reusable bottles, and leave forest trails and waterfall decks cleaner than I found them.',
  },
  {
    id: 'artisans',
    title: 'Support Local Artisans',
    text: 'I will buy crafts directly from village makers, stay in panchayat-verified homestays, and keep tourism income inside the community.',
  },
  {
    id: 'sarna',
    title: 'Respect Sarna Rituals',
    text: 'I will honour sacred groves, ask before photographing rituals, and follow local guidance at Sarna sthals, temples, and hill shrines.',
  },
];
