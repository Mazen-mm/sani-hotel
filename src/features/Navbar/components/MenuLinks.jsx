import React from 'react'

export default function MenuLinks() {
  return (
        <div className="d-none d-lg-flex justify-content-center flex-grow-1">
          <ul className="navbar-nav flex-row" style={{ gap: '1rem' }}>
            <li className="nav-item">
              <a className="nav-link" href="#">
                THE RESORT
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                HOTELS
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                FAMILIES
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                GASTRONOMY
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                EXPERIENCES
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                OFFERS
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                THE MARINA
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                GALLERY
              </a>
            </li>
          </ul>
        </div>
  )
}
