import React from 'react';
import Navbar from './Navbar.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import OfflineBanner from './OfflineBanner.jsx';

export default function PageWrapper({ children }) {
  return (
    <div className="page-wrapper">
      <Navbar />
      <OfflineBanner />
      <div className="page-content">{children}</div>
      <MobileBottomNav />
    </div>
  );
}
