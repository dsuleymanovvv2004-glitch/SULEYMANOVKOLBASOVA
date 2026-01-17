import React from 'react';
import worldcupImage from '../assets/images/worldcup.jpg';
import './NationalTeam.css';

const NationalTeam = () => {
  return (
    <div className="national-team">
      <div className="national-team__background">
        <img 
          src={worldcupImage} 
          alt="Роналдиньо с Кубком мира 2002"
          className="national-team__bg-image"
        />
        <div className="national-team__gradient-overlay"></div>
      </div>
      
      <div className="section-content">
        <div className="national-team__header">
          <h1 className="national-team__main-title">В ЖЁЛТОЙ МАЙКЕ</h1>
          <h2 className="national-team__subtitle">Золото за сборную Бразилии</h2>
          <div className="title-line"></div>
        </div>

        <div className="national-team__content">
          <div className="national-team__text">
            <p className="national-team__description">
              За сборную Бразилии Роналдиньо провёл 97 матчей, забив 33 гола. Вершиной его международной карьеры стала победа на Чемпионате мира 2002 года, где его невероятный гол со штрафного в ворота Англии вошёл в историю как один из самых запоминающихся моментов турнира.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NationalTeam;