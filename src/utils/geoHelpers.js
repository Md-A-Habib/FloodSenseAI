// Geographic utility functions for Bangladesh districts
export const BANGLADESH_DISTRICTS = [
  { name: 'Dhaka',      lat: 23.8103, lng: 90.4125 },
  { name: 'Chittagong', lat: 22.3569, lng: 91.7832 },
  { name: 'Sylhet',     lat: 24.8949, lng: 91.8687 },
  { name: 'Rajshahi',   lat: 24.3745, lng: 88.6042 },
  { name: 'Khulna',     lat: 22.8456, lng: 89.5403 },
  { name: 'Barishal',   lat: 22.7010, lng: 90.3535 },
  { name: 'Rangpur',    lat: 25.7439, lng: 89.2752 },
  { name: 'Mymensingh', lat: 24.7471, lng: 90.4203 },
];

export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function nearestDistrict(lat, lng) {
  return BANGLADESH_DISTRICTS.reduce((nearest, d) => {
    const dist = distanceKm(lat, lng, d.lat, d.lng);
    return dist < nearest.dist ? { ...d, dist } : nearest;
  }, { dist: Infinity });
}
