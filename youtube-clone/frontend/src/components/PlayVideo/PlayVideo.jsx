import React from 'react'
import './PlayVideo.css'
import like from '../../assets/like.png'
import save from '../../assets/save.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import video from '../../assets/video.mp4'
import jack from '../../assets/jack.png'

const PlayVideo = () => {
  return (
    <div className="play-video">
      <video src={video} controls autoPlay muted></video>
      <h3>Best place to visit</h3>

      <div className="play-video-info">
        <div className="basic">
        <span>1.2M views</span>
        <span>2 days ago</span>
        </div>
        <span><img src={like} alt="Like" />11</span>
        <span><img src={dislike} alt="Dislike" />1</span>
        <span><img src={share} alt="Share" />share</span>
        <span><img src={save} alt="Save" />save</span>
        <div className="publisher">
          <img src={jack} />
          <span>Amit</span>
          <apan>1 MSubscribe</apan>
          <button className='subscribe-btn'>Subscriber</button>
        </div>
        <div className="video-description">
          <p>Channel that tech you about lif</p>
          
          <p>Subscribe this channel to get fore video like this </p>
          <hr/>
          <p>comments 100</p>
          <div className="comment">
            <img src={jack} alt="Jack" />
            <input type="text" placeholder='Add a public comment...' />
            </div>
          <div className="comment-list">
            <div className="comment-item">
              <img src={jack} alt="Jack" />
              <div className="comment-content">
                <span>Amit</span>
                <span>2 D ago</span>

                <p>Great video! Really enjoyed it.</p>
                <button><img src={like}/>3</button>
                <button><img src={dislike}/>23</button>
              </div>
            </div>
            <div className="comment-item">
              <img src={jack} alt="Jack" />
              <div className="comment-content">
                <span>John</span>
                <span>1 D ago</span>

                   <button><img src={like}/>132</button>
                <button><img src={dislike}/>12</button>
                <p>Thanks for sharing this!</p>
              </div>
            </div>
        </div>
      </div>
      </div>

    </div>
  )
}


export default PlayVideo
