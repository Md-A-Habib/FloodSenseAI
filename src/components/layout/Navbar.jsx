import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageToggle from './LanguageToggle.jsx';

const NAV = [
  { path: '/',           label: 'Home' },
  { path: '/map',        label: 'Map' },
  { path: '/dashboard',  label: 'Dashboard' },
  { path: '/alerts',     label: 'Alerts' },
  { path: '/evacuation', label: 'Evacuation' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      <span className="navbar-brand">🌊 FloodSense AI</span>
      <ul className="navbar-links">
        {NAV.map(({ path, label }) => (
          <li key={path}>
            <Link to={path} className={pathname === path ? 'active' : ''}>{label}</Link>
          </li>
        ))}
      </ul>
      <LanguageToggle />
    </nav>
  );
}
