import React from 'react';
import { Link } from 'react-router-dom';
// Desktop sidebar with navigation and quick risk summary
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <Link to="/">হোম</Link>
        <Link to="/map">মানচিত্র</Link>
        <Link to="/dashboard">ড্যাশবোর্ড</Link>
        <Link to="/alerts">সতর্কতা</Link>
        <Link to="/evacuation">সরিয়ে নেওয়া</Link>
        <Link to="/history">ইতিহাস</Link>
        <Link to="/settings">সেটিংস</Link>
      </nav>
    </aside>
  );
}
