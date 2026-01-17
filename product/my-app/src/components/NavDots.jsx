import React from 'react';
import '../styles/NavDots.css';

const NavDots = ({ activeSection, scrollToSection }) => {
  const dots = [1, 2, 3, 4, 5, 6, 7];

  return (
    <nav className="nav-dots">
      <ul className="nav-dots__list">
        {dots.map((dot, index) => (
          <li key={index} className="nav-dots__item">
            <button
              className={`nav-dots__dot ${activeSection === index ? 'active' : ''}`}
              onClick={() => scrollToSection(index)}
              aria-label={`Перейти к секции ${dot}`}
            >
              <span className="nav-dots__number">{dot}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavDots;