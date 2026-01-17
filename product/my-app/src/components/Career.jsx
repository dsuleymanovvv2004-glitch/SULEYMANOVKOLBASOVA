import React from 'react';
import gremioLogo from '../assets/images/clubs/gremio.png';
import psgLogo from '../assets/images/clubs/psg.png';
import barcelonaLogo from '../assets/images/clubs/barcelona.png';
import milanLogo from '../assets/images/clubs/milan.png';
import './Career.css';

const Career = () => {
  const clubs = [
    {
      id: 1,
      name: 'Гремио',
      logo: gremioLogo,
      years: '1998-2001',
      country: 'Бразилия'
    },
    {
      id: 2,
      name: 'Пари Сен-Жермен',
      logo: psgLogo,
      years: '2001-2003',
      country: 'Франция'
    },
    {
      id: 3,
      name: 'Барселона',
      logo: barcelonaLogo,
      years: '2003-2008',
      country: 'Испания'
    },
    {
      id: 4,
      name: 'Милан',
      logo: milanLogo,
      years: '2008-2011',
      country: 'Италия'
    }
  ];

  return (
    <div className="career">
      <div className="section-content">
        <div className="career__header">
          <h1 className="career__main-title">ПУТЬ ЧЕМПИОНА</h1>
          <h2 className="career__subtitle">Звёздный путь по клубам</h2>
          <div className="title-line"></div>
        </div>

        <div className="career__content">
          <div className="career__text">
            <p className="career__description">
              Европейская карьера Роналдиньо началась во французском «Пари Сен-Жермен», но настоящим домом и местом его триумфа стала «Барселона». Именно здесь, с 2003 по 2008 год, он достиг пика своей карьеры, выиграв Лигу Чемпионов и дважды став лучшим футболистом мира, навсегда вписав своё имя в историю клуба.
            </p>
          </div>

          <div className="career__clubs">
            <div className="clubs-row">
              {clubs.map((club, index) => (
                <div key={club.id} className="club-item">
                  <div className="club-logo">
                    <img src={club.logo} alt={club.name} />
                  </div>
                  <div className="club-info">
                    <div className="club-name">{club.name}</div>
                    <div className="club-years">{club.years}</div>
                    <div className="club-country">{club.country}</div>
                  </div>
                  {index < clubs.length - 1 && (
                    <div className="timeline-arrow">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;