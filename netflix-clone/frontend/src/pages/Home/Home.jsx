import React from 'react';
import './Home.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import HeroImage from '../../assets/hero_banner.jpg';
import HeroTitle from '../../assets/hero_title.png';
import playIcon from '../../assets/play_icon.png';
import infoIcon from '../../assets/info_icon.png';
import TitleCards from '../../components/TitleCards/TitleCards';

const Home = () => {
  return (
    <>
      <Navbar />

      <section className="hero">
        <img
          src={HeroImage}
          alt="Hero background banner"
          className="banner-image"
        />

        <div className="hero-caption">
          <img
            src={HeroTitle}
            alt="Hero title graphic"
            className="caption-image"
          />

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            consequatur sunt beatae placeat quod iste quae nihil itaque facere,
            accusamus doloribus inventore, quam quibusdam assumenda reiciendis
            fuga aliquid aut enim, pariatur molestiae. Doloribus similique,
            obcaecati dolorum at tenetur cumque consectetur voluptatem numquam
            nam asperiores rerum dolores temporibus porro dolor blanditiis quos
            ab et quidem. Fuga in quis vero laboriosam nisi temporibus amet,
            deleniti cum voluptatibus dolorem aliquid culpa!
          </p>

          <div className="hero-btns">
            <button className="hero-btn">
              Play
              <img
                src={playIcon}
                alt="Play icon"
                className="caption-btn-image"
              />
            </button>

            <button className="hero-btn">
              Info
              <img
                src={infoIcon}
                alt="Info icon"
                className="caption-btn-image"
              />
            </button>
          </div>
        </div>
      </section>
      <TitleCards/>

      <div className="more-cards">
      <TitleCards title={"Horror"}/>
      <TitleCards title={"Adventure"}/>
      <TitleCards title={"Romance"}/>
      <TitleCards title={"Thriller"}/>

      </div>

      <Footer />
    </>
  );
};

export default Home;
