export function toSlug(name = '') {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const GEO_NAME_TO_SLUG = {
  Bokaro: 'bokaro',
  Chatra: 'chatra',
  Deoghar: 'deoghar',
  Dhanbad: 'dhanbad',
  Dumka: 'dumka',
  'East Singhbhum': 'east-singhbhum',
  Garhwa: 'garhwa',
  Giridih: 'giridih',
  Godda: 'godda',
  Gumla: 'gumla',
  Hazaribagh: 'hazaribagh',
  Jamtara: 'jamtara',
  Khunti: 'khunti',
  Koderma: 'koderma',
  Latehar: 'latehar',
  Lohardaga: 'lohardaga',
  Pakur: 'pakur',
  Palamu: 'palamu',
  Ramgarh: 'ramgarh',
  Ranchi: 'ranchi',
  Sahibganj: 'sahibganj',
  'Saraikela-Kharsawan': 'seraikela-kharsawan',
  Simdega: 'simdega',
  'West Singhbhum': 'west-singhbhum',
};

export const DIVISIONS = [
  {
    id: 'palamu',
    name: 'Palamu',
    highlight: 'Betla Reserve & Netarhat Sunrise',
    image: '/images/NETARHAT.jpg',
    districts: ['Palamu', 'Latehar', 'Garhwa'],
    slugs: ['palamu', 'latehar', 'garhwa'],
  },
  {
    id: 'north-chotanagpur',
    name: 'North Chotanagpur',
    highlight: 'Parasnath Peak & Sohrai Art',
    image: '/images/PARASNATH HILL 1.jpg',
    districts: ['Hazaribagh', 'Giridih', 'Dhanbad', 'Bokaro', 'Ramgarh', 'Koderma', 'Chatra'],
    slugs: ['hazaribagh', 'giridih', 'dhanbad', 'bokaro', 'ramgarh', 'koderma', 'chatra'],
  },
  {
    id: 'south-chotanagpur',
    name: 'South Chotanagpur',
    highlight: 'Hundru Falls & Munda Culture',
    image: '/images/HUNDRU.webp',
    districts: ['Ranchi', 'Khunti', 'Gumla', 'Simdega', 'Lohardaga'],
    slugs: ['ranchi', 'khunti', 'gumla', 'simdega', 'lohardaga'],
  },
  {
    id: 'kolhan',
    name: 'Kolhan',
    highlight: 'Saranda Forest & Dalma Elephants',
    image: '/images/dalma wildlife.jfif',
    districts: ['East Singhbhum', 'West Singhbhum', 'Seraikela Kharsawan'],
    slugs: ['east-singhbhum', 'west-singhbhum', 'seraikela-kharsawan'],
  },
  {
    id: 'santhal-pargana',
    name: 'Santhal Pargana',
    highlight: 'Baidyanath Dham & Maluti Temples',
    image: '/images/BAIDYANATH TEMPLE 1.png',
    districts: ['Dumka', 'Deoghar', 'Godda', 'Sahibganj', 'Jamtara', 'Pakur'],
    slugs: ['dumka', 'deoghar', 'godda', 'sahibganj', 'jamtara', 'pakur'],
  },
];

export function findDistrict(districts, slug) {
  return districts.find((d) => d.slug === slug) || null;
}
