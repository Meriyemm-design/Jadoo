import React from 'react'
// import Header from './Header'
import Logo from '../Assets/images/logo.webp'
import Img from '../Assets/images/hero-image.webp'
import img2 from '../Assets/images/underline.webp'

const Home = () => {
  return (
    <>

      <div className="hero_Panel">
        <header className="menu-bar main-padding" >
          <div className="col-4">
            {/* Left: Logo */}
            <div className="logo" >
              <a href="#">
                <img src={Logo} alt="Logo" style={{ height: '40px' }} />
              </a>
            </div>
          </div>
          <div className="col-8">
            {/* Right: Nav, Button, Dropdown */}
            <div className="header-menu">
              <a href="#home" className="header-links">Destinations</a>
              <a href="#about" className="header-links" >Hotels</a>
              <a href="#contact" className="header-links" >Flights</a>
              <a href="#contact" className="header-links" >Bookings</a>

              <button className="header-links login_bttn" style={{ fontWeight: '500' }}> Log in </button>
              {/* <a href="#contact" className="header-links" style={{ fontWeight: '500' }}>Log in</a> */}

              <button className="header-links header-signin" style={{ fontWeight: '500' }}> Sign Up  </button>
              {/* <a href="#contact" className="header-links header-signin" style={{ fontWeight: '500' }} >Sign Up</a> */}

              {/* Dropdown Language */}
              <div className="dropdown-language">
                <button
                  className="dropdown-btn"
                  type="button"
                  style={{ fontWeight: '500' }}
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
                  <li><a className="drop-item" href="#" > Else </a></li>
                  <li><a className="drop-item" href="#" > Something else here</a></li>
                </ul>
              </div>
            </div>
          </div>
        </header>
        

        <div className="hero-section main-padding" >
          <div className="container hero-container" >
            <div className="col-6">
              <div className="home-text">
                <h3 className='home-tagline'>Best Destinations around the world</h3>
                <h1 className='home-title' style={{ position: 'relative' }}>
                  Travel, enjoy and live a new and full life
                  <img
                    src={img2}
                    alt="Underline"
                    style={{
                      position: 'absolute',
                      right: 10,
                      top: 80,
                      width: '380px',
                      zIndex: '-1'
                    }}
                  />
                </h1>
                <p className='home-desc'>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
                <div className="home-btn">
                  <button className="buttons">Find Out More </button>
                  <div className="btn-play">
                    <div className="btn-text">
                      <i className="ri-play-circle-fill"></i>
                      <button className="btn-name">
                        Play Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="col-6" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}> */}
            <div className="col-6">
              <div className="home-image">
                <img src={Img} alt="Home"  style={{ width: '100%', backgroundSize: 'cover' }} />
              </div>
            </div>
          </div>
        </div>

      </div>

    </>
  )
}

export default Home
