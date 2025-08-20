import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import search from '../../assets/search_icon.svg';
import bell from '../../assets/bell_icon.svg';
import profile from '../../assets/profile_img.png';
import caret from '../../assets/caret_icon.svg';

 const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Netflix Logo" className="navbar-logo" />
        <ul className="navbar-menu">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>Latest</li>
          <li>News & Popular</li>
          <li>My List</li>
          <li>Browse By Languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={search} alt="Search" className="icon" />
        <span className="kids-text">Children</span>
        <img src={bell} alt="Notifications" className="icon" />
        <div className="navbar-profile">
          <img src={profile} alt="Profile" className="profile-img" />
          <img src={caret} alt="Dropdown" className="caret-icon" />
          <div className="dropdown">
            <p>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;