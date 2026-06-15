export default (set) => ({
  coords:      { lat: 23.685, lng: 90.356 },
  district:    'Dhaka',
  setCoords:   (coords)   => set({ coords }),
  setDistrict: (district) => set({ district }),
});
