import React from 'react';
import headerImage from '../assets/images/header.jpg';
import './Header.css';

const Header = () => {
  return (
    <div className="header">
      <div className="header__background">
        <img 
          src={headerImage} 
          alt="Роналдиньо"
          className="header__image"
        />
        <div className="header__overlay"></div>
      </div>
      
      <div className="section-content">
        <div className="header__content">
          <h1 className="header__title">РОНАЛДИНЬО</h1>
          <h2 className="header__subtitle">Легенда Футбола</h2>
          <p className="header__description">
            Волшебник, вечный символ красоты футбола и той самой <span>joga bonito</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;