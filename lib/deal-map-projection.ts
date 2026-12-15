// Albers composite projection matching lib/us-map-paths.ts (1000x600 viewBox).
// CONUS center, Alaska/Hawaii insets bottom-left, Cancún inset bottom-right.
function albers(lon: number, lat: number, lon0: number, lat0: number, phi1: number, phi2: number): [number, number] {
  const rad = Math.PI / 180;
  const p1 = phi1 * rad, p2 = phi2 * rad, p0 = lat0 * rad;
  const lam = (lon - lon0) * rad, phi = lat * rad;
  const n = 0.5 * (Math.sin(p1) + Math.sin(p2));
  const theta = n * lam;
  const C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
  const rho = Math.sqrt(Math.max(C - 2 * n * Math.sin(phi), 0)) / n;
  const rho0 = Math.sqrt(Math.max(C - 2 * n * Math.sin(p0), 0)) / n;
  return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)];
}

export function projectDealMap(lon: number, lat: number): [number, number] {
  if (lat > 51) { const [x, y] = albers(lon, lat, -152, 64, 55, 65); return [118 + x * 620, 492 - y * 620]; }
  if (lat < 23 && lon < -140) { const [x, y] = albers(lon, lat, -157, 20.5, 8, 18); return [300 + x * 1500, 515 - y * 1500]; }
  if (lat < 23) return [905, 545]; // Cancún inset
  const [x, y] = albers(lon, lat, -96, 38.5, 29.5, 45.5);
  return [530 + x * 1240, 292 - y * 1240];
}
