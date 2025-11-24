import React from 'react'

export default function DropDownLanguages() {
  return (
    <div className="dropdown">
      <button
        className="btn dropdown-toggle border-0 fw-bold"
        data-bs-toggle="dropdown"
        type="button"
      >
        EN
      </button>
      <ul className="dropdown-menu text-uppercase text-coffee">
        <li>
          <a className="dropdown-item text-coffee fw-bold" href="#">
            greek
          </a>
        </li>
        <li>
          <a className="dropdown-item text-coffee fw-bold" href="#">
            french
          </a>
        </li>
        <li>
          <a className="dropdown-item text-coffee fw-bold" href="#">
            russian
          </a>
        </li>
        <li>
          <a className="dropdown-item text-coffee fw-bold" href="#">
            italian
          </a>
        </li>
        <li>
          <a className="dropdown-item text-coffee fw-bold" href="#">
            german
          </a>
        </li>
      </ul>
    </div>
  )
}
