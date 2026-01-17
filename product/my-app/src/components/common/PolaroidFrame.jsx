import React, { useState } from 'react';
import './PolaroidFrame.css';

const PolaroidFrame = ({ image, style }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`polaroid ${isHovered ? 'polaroid--hovered' : ''}`}
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="polaroid__image-container">
        <img 
          src={image} 
          alt="Роналдиньо"
          className="polaroid__image"
          loading="lazy"
          style={{ objectPosition: 'center 30%' }} /* Обрезаем сверху */
        />
      </div>
    </div>
  );
};

export default PolaroidFrame;