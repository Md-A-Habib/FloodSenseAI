export default (set) => ({
  alerts:      [],
  activeAlert: null,
  setAlerts:      (alerts)      => set({ alerts, activeAlert: alerts.find((a) => a.level === 'emergency') ?? null }),
  clearAlerts:    ()            => set({ alerts: [], activeAlert: null }),
});
