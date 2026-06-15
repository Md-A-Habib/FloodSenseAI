import React from 'react';
import { Link, useLocation } from 'react-router-dom';
// Fixed bottom tab bar for mobile users (5 primary tabs)
const TABS = [
  { path: '/',           icon: '🏠', label: 'Home' },
  { path: '/map',        icon: '🗺',  label: 'Map' },
  { path: '/dashboard',  icon: '📊', label: 'Risk' },
  { path: '/alerts',     icon: '🚨', label: 'Alerts' },
  { path: '/evacuation', icon: '🏃', label: 'Escape' },
];
export default function MobileBottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="bottom-nav">
      {TABS.map(({ path, icon, label }) => (
        <Link key={path} to={path} className={`tab${pathname === path ? ' active' : ''}`}>
          <span>{icon}</span>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
