import React, { useState, useEffect, useRef } from 'react';
import './styles/App.css';

import NavDots from './components/NavDots';
import Header from './components/Header';
import Birth from './components/Birth';
import Career from './components/Career';
import NationalTeam from './components/NationalTeam';
import Philosophy from './components/Philosophy';
import Legacy from './components/Legacy';
import FanClub from './components/FanClub';

function App() {
  const [activeSection, setActiveSection] = useState(0);
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current = sectionsRef.current.slice(0, 7);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      let currentIndex = 0;
      sectionsRef.current.forEach((section, index) => {
        if (section && scrollPosition >= section.offsetTop) {
          currentIndex = index;
        }
      });
      
      setActiveSection(currentIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index) => {
    if (sectionsRef.current[index]) {
      window.scrollTo({
        top: sectionsRef.current[index].offsetTop,
        behavior: 'smooth'
      });
      setActiveSection(index);
    }
  };

  const setSectionRef = (index) => (el) => {
    sectionsRef.current[index] = el;
  };

  return (
    <div className="App">
      <NavDots 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
      />
      
      <main className="main-content">
        <section ref={setSectionRef(0)} id="header">
          <Header />
        </section>
        
        <section ref={setSectionRef(1)} id="birth">
          <Birth />
        </section>
        
        <section ref={setSectionRef(2)} id="career">
          <Career />
        </section>
        
        <section ref={setSectionRef(3)} id="national-team">
          <NationalTeam />
        </section>
        
        <section ref={setSectionRef(4)} id="philosophy">
          <Philosophy />
        </section>
        
        <section ref={setSectionRef(5)} id="legacy">
          <Legacy />
        </section>
        
        <section ref={setSectionRef(6)} id="fan-club">
          <FanClub />
        </section>
      </main>
    </div>
  );
}

export default App;