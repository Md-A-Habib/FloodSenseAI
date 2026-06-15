import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageWrapper from './components/layout/PageWrapper.jsx';
import AlertBanner from './components/alerts/AlertBanner.jsx';
import Home from './pages/Home.jsx';
import Map from './pages/Map.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AlertCenter from './pages/AlertCenter.jsx';
import Evacuation from './pages/Evacuation.jsx';
import History from './pages/History.jsx';
import Settings from './pages/Settings.jsx';
import Offline from './pages/Offline.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AlertBanner />
      <PageWrapper>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/map"        element={<Map />} />
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="/alerts"     element={<AlertCenter />} />
          <Route path="/evacuation" element={<Evacuation />} />
          <Route path="/history"    element={<History />} />
          <Route path="/settings"   element={<Settings />} />
          <Route path="/offline"    element={<Offline />} />
        </Routes>
      </PageWrapper>
    </BrowserRouter>
  );
}
