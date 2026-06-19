import React from 'react';
import '../index.css';

export default function Footer() {
  return (
    <footer className="navbar footer">
      <div className="navbar-logo">
        MaxRide<span className="dot">.</span>
      </div>
      <div className="navbar-links">
        <a href="/terms" className="nav-link">Terms</a>
        <a href="/privacy" className="nav-link">Privacy</a>
      </div>
    </footer>
  );
}
