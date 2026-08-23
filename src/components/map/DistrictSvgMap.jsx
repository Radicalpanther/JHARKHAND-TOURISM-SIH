import { useMemo, useState } from 'react';
import geojson from '../../data/jharkhand-districts.json';
import { collectDistrictSpots } from '../../lib/spots';
import { getMapProjection, MAP_HEIGHT, MAP_VIEWBOX, MAP_WIDTH, projectDistricts, projectLatLng } from '../../lib/geo';
import SafeImage from '../ui/SafeImage';

function placePin(spot, centroid, projection, index, total) {
  let x = centroid.cx;
  let y = centroid.cy;

  if (spot.coords?.length === 2) {
    const projected = projectLatLng(spot.coords[0], spot.coords[1], projection);
    if (projected) {
      x = projected.x;
      y = projected.y;
    }
  } else if (Array.isArray(spot.position) && spot.position.length === 2) {
    x = (spot.position[0] / 100) * MAP_WIDTH;
    y = (spot.position[1] / 100) * MAP_HEIGHT;
  }

  const dx = x - centroid.cx;
  const dy = y - centroid.cy;
  const dist = Math.hypot(dx, dy);
  const maxDist = 78;
  if (dist > maxDist && dist > 0) {
    const scale = maxDist / dist;
    x = centroid.cx + dx * scale;
    y = centroid.cy + dy * scale;
  }

  if (total > 1) {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    x += Math.cos(angle) * 10;
    y += Math.sin(angle) * 10;
  }

  return { x, y };
}

export default function DistrictSvgMap({
  selectedSlug,
  hoveredSlug,
  onHover,
  onSelect,
  personaId,
  districts,
  selectedDistrict,
}) {
  const [hoveredSpotId, setHoveredSpotId] = useState(null);
  const projection = useMemo(() => getMapProjection(geojson), []);
  const paths = useMemo(() => projectDistricts(geojson), []);
  const personaSlugs = new Set(
    (districts || []).filter((d) => !personaId || d.personas?.includes(personaId)).map((d) => d.slug),
  );

  const selectedPath = paths.find((p) => p.slug === selectedSlug);
  const spots = useMemo(() => {
    if (!selectedDistrict || !selectedPath) return [];
    const list = collectDistrictSpots(selectedDistrict);
    return list.map((spot, index) => ({
      ...spot,
      ...placePin(spot, selectedPath, projection, index, list.length),
    }));
  }, [selectedDistrict, selectedPath, projection]);

  const hoveredSpot = spots.find((s) => s.id === hoveredSpotId) || null;

  return (
    <div className="relative w-full overflow-visible">
      <svg
        viewBox={MAP_VIEWBOX}
        className="w-full h-auto select-none block"
        role="img"
        aria-label="Interactive map of Jharkhand districts"
      >
        <rect width="100%" height="100%" fill="transparent" />
        {paths.map((p) => {
          const active = selectedSlug === p.slug;
          const hovered = hoveredSlug === p.slug;
          const inPersona = personaSlugs.has(p.slug);
          const fill = active ? '#C65D3A' : hovered ? '#2E7D32' : inPersona ? '#EDE8DC' : '#E8E2D4';
          return (
            <g key={p.slug}>
              <path
                d={p.d}
                fill={fill}
                stroke="#ffffff"
                strokeWidth={active ? 2.2 : 1.1}
                className="cursor-pointer transition-[fill] duration-200"
                onMouseEnter={() => onHover(p.slug)}
                onMouseLeave={() => onHover(null)}
                onClick={() => {
                  setHoveredSpotId(null);
                  onSelect(p.slug);
                }}
              >
                <title>{p.name}</title>
              </path>
              {(active || hovered) && (
                <circle cx={p.cx} cy={p.cy} r={active ? 5 : 4} fill="#C89B3C" stroke="#fff" strokeWidth="1.5" />
              )}
              {(active || hovered) && (
                <text
                  x={p.cx}
                  y={p.cy - 10}
                  textAnchor="middle"
                  className="fill-forest text-[11px] font-bold pointer-events-none"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {p.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {spots.length > 0 && (
        <div className="absolute inset-0 pointer-events-none">
          {spots.map((spot) => {
            const isEco = spot.kind === 'eco';
            const active = hoveredSpotId === spot.id;
            return (
              <div
                key={spot.id}
                className="absolute pointer-events-auto z-10"
                style={{
                  left: `${(spot.x / MAP_WIDTH) * 100}%`,
                  top: `${(spot.y / MAP_HEIGHT) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onMouseEnter={() => setHoveredSpotId(spot.id)}
                onMouseLeave={() => setHoveredSpotId(null)}
              >
                <button
                  type="button"
                  aria-label={spot.name}
                  className={`block w-3.5 h-3.5 rounded-full border-2 border-white shadow-md transition-transform ${
                    active ? 'scale-125' : 'hover:scale-110'
                  } ${isEco ? 'bg-[#164A32]' : 'bg-[#C65D3A]'}`}
                />
              </div>
            );
          })}

          {hoveredSpot && (
            <div
              className="absolute z-20 pointer-events-none"
              style={{
                left: `${(hoveredSpot.x / MAP_WIDTH) * 100}%`,
                top: `${(hoveredSpot.y / MAP_HEIGHT) * 100}%`,
                transform:
                  hoveredSpot.y / MAP_HEIGHT < 0.28
                    ? 'translate(-50%, 14px)'
                    : 'translate(-50%, calc(-100% - 14px))',
              }}
            >
              <div className="w-44 bg-white rounded-md shadow-xl border border-sand-border overflow-hidden">
                <SafeImage
                  src={hoveredSpot.image}
                  alt={hoveredSpot.name}
                  className="w-full aspect-square object-cover"
                  fallbackLabel={hoveredSpot.name}
                />
                <div className="p-2.5">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider ${
                      hoveredSpot.kind === 'eco'
                        ? 'bg-moss/10 text-[#164A32]'
                        : 'bg-terracotta/10 text-[#C65D3A]'
                    }`}
                  >
                    {hoveredSpot.category}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#1A2421] leading-snug">{hoveredSpot.name}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
