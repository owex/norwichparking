// Haversine distance in kilometres; routing and one-way streets are not included.
export function distanceKm(from, to) {
  const radians = degrees => degrees * Math.PI / 180
  const deltaLat = radians(to.latitude - from.latitude)
  const deltaLon = radians(to.longitude - from.longitude)
  const a = Math.sin(deltaLat / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(deltaLon / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, a)))
}
export function distanceLabel(km) {
  return km < 1 ? `${Math.round(km * 1000 / 10) * 10} m` : `${km.toFixed(1)} km`
}
