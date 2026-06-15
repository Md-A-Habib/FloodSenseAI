export default (set) => ({
  lang:          'bn',
  sidebarOpen:   false,
  setLang:       (lang)        => set({ lang }),
  toggleSidebar: ()            => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
});
