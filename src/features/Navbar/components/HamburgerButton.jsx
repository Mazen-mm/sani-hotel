import React from 'react'
import { Cross as Hamburger } from 'hamburger-react';

export default function HamburgerButton({ isOpen, setOpen }) {
  return (
          <button
            className="navbar-toggler border-0 shadow-none d-lg-none"
            type="button"
            onClick={() => setOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            <Hamburger toggled={isOpen} toggle={setOpen} size={24} />
          </button>
  )
}
