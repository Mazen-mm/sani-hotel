import React from 'react'

export default function Logo() {
  return (
        <a
          className="navbar-brand ps-3"
          href="#"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.8rem',
            letterSpacing: '0.3em',
            color: '#a89968',
            fontWeight: '300'
          }}
        >
          SANI
          <div
            style={{
              fontSize: '0.5rem',
              letterSpacing: '0.2em',
              marginTop: '-0.3rem',
              textAlign: 'center'
            }}
          >
            RESORT
          </div>
        </a>
  )
}
