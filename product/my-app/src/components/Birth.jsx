import React from 'react';
import PolaroidFrame from './common/PolaroidFrame';
import polaroid1 from '../assets/images/polaroids/polaroid1.webp';
import polaroid2 from '../assets/images/polaroids/polaroid2.webp';
import polaroid3 from '../assets/images/polaroids/polaroid3.webp';
import './Birth.css';

const Birth = () => {
  const polaroids = [
    {
      id: 1,
      image: polaroid1,
      rotation: -3
    },
    {
      id: 2,
      image: polaroid2,
      rotation: 2
    },
    {
      id: 3,
      image: polaroid3,
      rotation: -1
    }
  ];

  return (
    <div className="birth">
      <div className="section-content">
        <div className="birth__header">
          <h1 className="birth__main-title">РОЖДЕНИЕ ЛЕГЕНДЫ</h1>
          <h2 className="birth__subtitle">Истоки Волшебства</h2>
          <div className="title-line"></div>
        </div>

        <div className="birth__content">
          <div className="birth__text">
            <p className="birth__description">
              Роналдо де Ассис Морейра родился 21 марта 1980 года в Порту-Алегри, Бразилия, в футбольной семье. Его талант и любовь к мячу проявились невероятно рано, а первый профессиональный контракт он подписал с местным клубом «Гремио» в возрасте всего 18 лет, мгновенно став его главной звездой.
            </p>
          </div>

          <div className="birth__polaroids">
            {polaroids.map((polaroid, index) => (
              <div 
                key={polaroid.id} 
                className="polaroid-item"
                style={{ 
                  transform: `rotate(${polaroid.rotation}deg)`,
                  marginTop: `${index * 20}px`
                }}
              >
                <PolaroidFrame image={polaroid.image} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Birth;