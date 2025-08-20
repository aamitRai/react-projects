import React from 'react';
import './Recommended.css';
import thumbnail1 from '../../assets/thumbnail1.png';
import thumbnail2 from '../../assets/thumbnail2.png';
import thumbnail3 from '../../assets/thumbnail3.png';
import thumbnail4 from '../../assets/thumbnail4.png';
import thumbnail5 from '../../assets/thumbnail5.png';
import thumbnail6 from '../../assets/thumbnail6.png';
import thumbnail7 from '../../assets/thumbnail7.png';
import thumbnail8 from '../../assets/thumbnail8.png';
import { Link } from 'react-router-dom';

const Recommended = () => {
  const videos = [
    { thumbnail: thumbnail1, title: "Best channel for DVD", channel: "Limebird", views: "15k", time: "2 days ago" },
    { thumbnail: thumbnail2, title: "React Tutorial", channel: "CodeMaster", views: "30k", time: "1 week ago" },
    { thumbnail: thumbnail3, title: "Nature Vlog", channel: "TravelFun", views: "8k", time: "3 days ago" },
    { thumbnail: thumbnail4, title: "Tech Unboxing", channel: "GadgetPro", views: "45k", time: "4 hours ago" },
    { thumbnail: thumbnail5, title: "Cooking Pasta", channel: "Foodie", views: "20k", time: "5 days ago" },
    { thumbnail: thumbnail6, title: "Gaming Stream", channel: "PlayZone", views: "50k", time: "2 weeks ago" },
    { thumbnail: thumbnail7, title: "Workout Routine", channel: "FitLife", views: "18k", time: "1 day ago" },
    { thumbnail: thumbnail8, title: "Daily Vlog", channel: "LifeHub", views: "25k", time: "6 days ago" },
  ];

  return (
    <div className="recommended">
      {videos.map((video, index) => (
        <Link to={`/video/${video.channel}/${index}`} key={index} className="side-video">
          <img src={video.thumbnail} alt={video.title} className="side-video-thumbnail" />
          <div className="side-video-info">
            <h4 className="side-video-title">{video.title}</h4>
            <p className="side-video-channel">{video.channel}</p>
            <p className="side-video-meta">{video.views} • {video.time}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Recommended;
