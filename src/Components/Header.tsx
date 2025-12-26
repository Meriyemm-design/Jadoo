import React from 'react'
import logo from '../Assets/images/logo.webp'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Header = () => {
  return (

    <>

      <header className="menu-bar" >
        <div className="col-4">
          {/* Left: Logo */}
          <div className="logo" >
            <img src={logo} alt="Logo" style={{ height: '40px' }} />
          </div>
        </div>
        <div className="col-8">
          {/* Right: Nav, Button, Dropdown */}
          <div className="header-menu">
            <a href="#home" className="header-links">Destinations</a>
            <a href="#about" className="header-links" >Hotels</a>
            <a href="#contact" className="header-links" >Flights</a>
            <a href="#contact" className="header-links" >Bookings</a>
            <a href="#contact" className="header-links" style={{fontWeight: '500'}}>Log in</a>
            <a href="#contact" className="header-links header-signin" style={{fontWeight: '500'}} >Sign Up</a>

            {/* Dropdown Language */}
            <div className="dropdown-language">
              <button
                className="dropdown-btn"
                type="button"
                style={{fontWeight: '500'}}
                onClick={() => {
                  const dropdown = document.getElementById('dropdown-items');
                  if (dropdown) {
                    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
                  }
                }}
              >
                EN
                <i className="ri-arrow-down-s-fill"></i>
              </button>
              <ul
                id="dropdown-items" className="dropdown-items"   >
                <li><a className="drop-item" href="#"> English </a></li>
                <li><a className="drop-item" href="#" > Another action</a></li>
                <li><a className="drop-item" href="#" > Something else here</a></li>
              </ul>
            </div>
          </div>
        </div>
      </header>


      {/* 
      <section className="top-menu">
        <div className="logo" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logo} alt="Logo" style={{ height: '40px' }} />
        </div>
        <ul style={{ display: 'flex', alignItems: 'center', listStyle: 'none', margin: 0, padding: 0, gap: '1.5rem' }}>
          <li>
            <a href="#destinations" style={{ textDecoration: 'none', color: '#333' }}>Destinations</a>
          </li>
          <li>
            <a href="#hotels" style={{ textDecoration: 'none', color: '#333' }}>Hotels</a>
          </li>
          <li>
            <a href="#flights" style={{ textDecoration: 'none', color: '#333' }}>Flights</a>
          </li>
          <li>
            <a href="#bookings" style={{ textDecoration: 'none', color: '#333' }}>Bookings</a>
          </li>
          <li>
            <a href="#login" style={{ textDecoration: 'none', color: '#333' }}>Log in</a>
          </li>
          <li>
            <a href="#signup" style={{ textDecoration: 'none', color: '#333' }}>Sign</a>
          </li>
        </ul>
      </section> */}
    </>
  )
}

export default Header