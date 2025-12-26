import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Logo from '../Assets/images/logo.webp'

const MobileOffcanvas: React.FC = () => {
  return (
    <>
      {/* Offcanvas Sidebar */}
    <div className="offcanvas-sidebar d-flex align-items-center justify-content-between d-block d-lg-none">
      <a >
        <img src={Logo} alt="" style={{ height: '40px', margin: '0 0 0 20px' }} />
      </a>
      <button
        className="mobile-menu-btn custom-d-lg-none"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#customSidebar"
      >
        ☰ Menu
      </button>
    </div>

    {/* Offcanvas Sidebar */}
    <div
      className="offcanvas offcanvas-start custom-offcanvas custom-d-lg-none"
      tabIndex={-1}
      id="customSidebar"
      aria-labelledby="customSidebarLabel"
    >
      <div className="custom-offcanvas-header">
        <span className="custom-offcanvas-title" id="customSidebarLabel">
        Menu
        </span>
        <button
        className="custom-close-btn"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
        >
        &times;
        </button>
      </div>
      <div className="custom-offcanvas-body">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </div>
    </div>
    </>
  );
};

export default MobileOffcanvas;
