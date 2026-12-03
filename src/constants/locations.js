export const CITIES = [
  'Mumbai',
  'Kolkata',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Pune',
];

export const CITY_COORDINATES = {
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Bangalore: { lat: 12.9716, lng: 77.5946 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Pune: { lat: 18.5204, lng: 73.8567 },
};

export function findNearestSupportedCity(lat, lng, supportedLocations = []) {
  const candidates = (supportedLocations.length
    ? supportedLocations.map((loc) => loc.city)
    : CITIES
  ).filter((name) => CITY_COORDINATES[name]);

  if (!candidates.length) return CITIES[0];

  const toRad = (deg) => (deg * Math.PI) / 180;
  let nearest = candidates[0];
  let bestDist = Number.POSITIVE_INFINITY;

  for (const name of candidates) {
    const coord = CITY_COORDINATES[name];
    const dLat = toRad(coord.lat - lat);
    const dLng = toRad(coord.lng - lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat)) * Math.cos(toRad(coord.lat)) * Math.sin(dLng / 2) ** 2;
    const distance = 2 * 6371 * Math.asin(Math.sqrt(a));
    if (distance < bestDist) {
      bestDist = distance;
      nearest = name;
    }
  }

  return nearest;
}
