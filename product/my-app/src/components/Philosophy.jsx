import React from 'react';
import driblingImage from '../assets/images/dribling.jpg';
import './Philosophy.css';

const Philosophy = () => {
  return (
    <div className="philosophy">
      <div className="philosophy__background">
        <img 
          src={driblingImage} 
          alt="Роналдиньо в дриблинге"
          className="philosophy__bg-image"
        />
        <div className="philosophy__gradient-overlay"></div>
      </div>
      
      <div className="section-content">
        <div className="philosophy__header">
          <h1 className="philosophy__main-title">ФИЛОСОФИЯ ИГРЫ</h1>
          <h2 className="philosophy__subtitle">Joga Bonito — Искусство в движении</h2>
          <div className="title-line"></div>
        </div>

        <div className="philosophy__content">
          <div className="philosophy__text">
            <p className="philosophy__description">
              Роналдиньо олицетворял собой Joga Bonito — «красивую игру». Его фирменный дриблинг, невероятные финты вроде «эластико» и фирменная улыбка на поле превращали каждый матч в шоу, доказывая, что футбол — это прежде всего искусство и неудержимая радость.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Philosophy;