import React from 'react';
import './Navbar.css';
import menu from '../../assets/menu.png';
import logo from '../../assets/logo.png';
import search from '../../assets/search.png';
import upload_icon from '../../assets/upload.png';
import more_icon from '../../assets/more.png';
import notification_icon from '../../assets/notification.png';
import profile_icon from '../../assets/user_profile.jpg';

const Navbar = ({setSidebarOpen}) => {

  return (
    <nav className="navbar flex-div">
      {/* Left Section */}
      <div className="nav-left flex-div">
        <img
          className="menu-icon"
          src={menu}
          alt="Menu"
          onClick={() => {
            setSidebarOpen(prev => !prev); 
          }}
        />
        <img className="logo-icon" src={logo} alt="Logo" />
      </div>

      {/* Middle Section */}
      <div className="nav-mid flex-div">
        <input type="text" placeholder="Search" />
        <img className="search-icon" src={search} alt="Search" />
      </div>

      {/* Right Section */}
      <div className="nav-right flex-div">
        <img src={upload_icon} alt="Upload" />
        <img src={more_icon} alt="More" />
        <img src={notification_icon} alt="Notifications" />
        <img className="profile-icon" src={profile_icon} alt="Profile" />
      </div>
    </nav>
  );
};

export default Navbar;
