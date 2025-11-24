import React, { useState } from 'react';
import Logo from './components/logo';
import DropDownLanguages from './components/DropDownLanguages';
import HamburgerButton from './components/HamburgerButton';

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);

  // Nav links array
  const navLinks = [
    'THE RESORT',
    'HOTELS',
    'FAMILIES',
    'GASTRONOMY',
    'EXPERIENCES',
    'OFFERS',
    'THE MARINA',
    'GALLERY',
  ];

  // Function to render links
  const renderLinks = (isMobile = false) => (
    <ul
      className={`navbar-nav ${isMobile ? 'flex-column text-center py-3' : 'flex-row'}`}
      style={{ gap: '1rem' }}
    >
      {navLinks.map((link) => (
        <li className="nav-item" key={link}>
          <a className="nav-link" href="#">
            {link}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-light py-0 position-sticky top-0 bg-white" style={{ zIndex: 10000 }}>
      <div className="container-fluid p-0 d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Logo />

        {/* Desktop Nav Links */}
        <div className="d-none d-lg-flex justify-content-center flex-grow-1">
          {renderLinks()}
        </div>

        {/* Right side buttons */}
        <div className="d-flex align-items-center gap-2">
          <DropDownLanguages />
          <button className="text-white bg-coffee text-uppercase border-0 p-4 fw-bold">
            BOOK NOW
          </button>

          {/* Hamburger Menu for Mobile */}
          <HamburgerButton isOpen={isOpen} setOpen={setOpen} />
        </div>
      </div>

      {/* Mobile Collapsible Nav Links */}
      <div
        className={`position-absolute w-100 bg-white shadow-sm start-0 d-lg-none collapse ${isOpen ? 'show' : ''}`}
        style={{ top: '100%', zIndex: 999 }}
      >
        {renderLinks(true)}
      </div>
    </nav>
  );
}
