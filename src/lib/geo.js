import { geoMercator, geoPath } from 'd3-geo';
import { GEO_NAME_TO_SLUG } from './slugs';

export const MAP_WIDTH = 640;
export const MAP_HEIGHT = 720;
const WIDTH = MAP_WIDTH;
const HEIGHT = MAP_HEIGHT;

export function getMapProjection(geojson) {
  return geoMercator().fitSize([WIDTH, HEIGHT], geojson);
}

export function projectLatLng(lat, lng, projection) {
  if (!projection || lat == null || lng == null) return null;
  const point = projection([lng, lat]);
  if (!point || !Number.isFinite(point[0]) || !Number.isFinite(point[1])) return null;
  return { x: point[0], y: point[1] };
}

export function projectDistricts(geojson) {
  const projection = getMapProjection(geojson);
  const path = geoPath(projection);

  return (geojson.features || [])
    .map((feature) => {
      const name = feature.properties?.district || '';
      const slug = GEO_NAME_TO_SLUG[name] || name.toLowerCase().replace(/\s+/g, '-');
      const d = path(feature);
      if (!d) return null;
      const centroid = path.centroid(feature);
      return {
        slug,
        name,
        d,
        cx: centroid[0],
        cy: centroid[1],
      };
    })
    .filter(Boolean);
}

export const MAP_VIEWBOX = `0 0 ${WIDTH} ${HEIGHT}`;
