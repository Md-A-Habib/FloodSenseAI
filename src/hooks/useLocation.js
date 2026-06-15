import { useState, useEffect } from 'react';

// Returns current GPS position or the user-selected district coordinates
export function useLocation() {
  const [coords, setCoords]     = useState({ lat: 23.685, lng: 90.356 }); // Dhaka default
  const [district, setDistrict] = useState('Dhaka');
  const [gpsError, setGpsError] = useState(null);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => setCoords({ lat: latitude, lng: longitude }),
      (err) => setGpsError(err.message)
    );
  }, []);

  return { coords, district, setDistrict, gpsError };
}
