import React, { useEffect ,useRef} from 'react';
import './TitleCards.css';
import card_data from '../../assets/cards/Cards_data.js';



export const TitleCards = ({title,category}) => {

  const cardsRef=useRef();

const handleWheel = (e) => {
  event.preventDefault();
  cardsRef.current.scrollLeft += e.deltaY;  
}
useEffect(() => {
  cardsRef.current.addEventListener('wheel',handleWheel) // Reset scroll position on mount

  }, []);
  return (
    <div className="title-cards">
      <h2 className="title">{title?title: "Popular On Netflix"} </h2>
      <div className="card-list" ref={cardsRef}>
        {card_data.map((card, index) => (
          <div className="card" key={index}>
            {card.image && (
              <img src={card.image} alt={card.name} className="card-image" />
            )}
            <div className="card-name">{card.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
