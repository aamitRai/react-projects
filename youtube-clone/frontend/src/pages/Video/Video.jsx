import React from 'react';
import './Video.css';
import Recommended from '../../components/Recommended/Recommended';
import PlayVideo from '../../components/PlayVideo/PlayVideo';
import Navbar from '../../components/Navbar/Navbar';
const Video = () => {
  return ( <>
      <Navbar/>
    <div className="play-container">
      <div className="video-section">
        <PlayVideo />
      </div>
      <div className="recommended-section">
        <Recommended />
      </div>
    </div>
    </>
  );
};

export default Video;
