import React from 'react';
import './Footer.css';
import youtubeIcon from '../../assets/youtube_icon.png';
import twitterIcon from '../../assets/twitter_icon.png';
import facebookIcon from '../../assets/facebook_icon.png';
import instagramIcon from '../../assets/instagram_icon.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <img src={twitterIcon} alt="Twitter Icon" className="footer-icon" />
        <img src={youtubeIcon} alt="YouTube Icon" className="footer-icon" />
        <img src={facebookIcon} alt="Facebook Icon" className="footer-icon" />
        <img src={instagramIcon} alt="Instagram Icon" className="footer-icon" />
      </div>

      <ul className="footer-links">
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>

      <p className="footer-text">© 2023 Netflix Clone</p>
      <p className="footer-text">This is a clone project and not affiliated with Netflix.</p>
    </footer>
  );
};

export default Footer;
