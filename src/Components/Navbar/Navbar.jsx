import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return  <>
  <nav className="navbar1    navbar-expand-lg bg-body-tertiary1">
  <div className="container d-flex align-items-center">
    <NavLink className="navbar-brand1" to={'/'}>START FRAMEWORK</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
       
        <li className="nav-item">
          <NavLink className="nav-link1 " to={'/about'}>ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link1" to={'/portfolio'}>PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link1" to={'/contact'}>CONTACT</NavLink>
        </li>
      
      </ul>
     
    </div>
  </div>
</nav>

  </>
  
}
