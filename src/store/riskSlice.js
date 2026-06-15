export default (set) => ({
  riskScore: null,
  riskLevel: 'safe',
  nasaData:  { gpm: null, smap: null, modis: null },
  setRiskScore: (score, level) => set({ riskScore: score, riskLevel: level }),
  setNasaData:  (data)         => set({ nasaData: data }),
});
