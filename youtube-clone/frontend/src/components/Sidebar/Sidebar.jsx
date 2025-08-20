import React from 'react';
import './Sidebar.css';

// Import icons
import home from '../../assets/home.png';
import game_icon from '../../assets/game_icon.png';
import automobiles from '../../assets/automobiles.png';
import sports from '../../assets/sports.png';
import entertainment from '../../assets/entertainment.png';
import tech from '../../assets/tech.png';
import music from '../../assets/music.png';
import blogs from '../../assets/blogs.png';
import news from '../../assets/news.png';

const Sidebar = ({ sidebarOpen }) => {
  const links = [
    { img: home, text: 'Home' },
    { img: game_icon, text: 'Games' },
    { img: automobiles, text: 'Automobiles' },
    { img: sports, text: 'Sports' },
    { img: entertainment, text: 'Entertainment' },
    { img: tech, text: 'Tech' },
    { img: music, text: 'Music' },
    { img: blogs, text: 'Blogs' },
    { img: news, text: 'News' },
  ];

  const subscribe_links = [
    { img: tech, text: 'Lovebababar' },
    { img: game_icon, text: 'Dj Killer' },
  ];

  return (
    <div className={sidebarOpen ? 'sidebar' : 'sidebar-closed'}>
      <div className="shortcut-links">
        {links.map((link, index) => (
          <div key={index} className="side-link">
            <img src={link.img} alt={link.text} />
            {sidebarOpen && <p>{link.text}</p>}
          </div>
        ))}
      </div>
      <hr />
      {sidebarOpen && <p className="section-title">Subscribed</p>}
      <div className="shortcut-links">
        {subscribe_links.map((link, index) => (
          <div key={index} className="side-link">
            <img src={link.img} alt={link.text} />
            {sidebarOpen && <p>{link.text}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
