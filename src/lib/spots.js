export function spotName(spot) {
  return typeof spot === 'string' ? spot : spot?.name || '';
}

export function collectDistrictSpots(district) {
  if (!district) return [];
  const eco = (district.eco_spots || []).map((spot, i) => toSpot(spot, 'eco', i));
  const cultural = (district.cultural_spots || []).map((spot, i) => toSpot(spot, 'cultural', i));
  return [...eco, ...cultural];
}

function toSpot(spot, kind, i) {
  if (typeof spot === 'string') {
    return {
      id: `${kind}-${i}-${spot}`,
      name: spot,
      category: kind === 'eco' ? 'Eco' : 'Heritage',
      kind,
      coords: null,
      image: '/images/hero-bg.png',
    };
  }
  return {
    id: spot.id || `${kind}-${i}-${spot.name}`,
    name: spot.name,
    category: spot.category || (kind === 'eco' ? 'Eco' : 'Heritage'),
    kind,
    coords: Array.isArray(spot.coords) ? spot.coords : null,
    position: spot.position || null,
    image: spot.image || '/images/hero-bg.png',
  };
}
