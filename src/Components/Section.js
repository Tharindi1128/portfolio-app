import React, { useEffect, useRef } from 'react';
import './styles/Section.scss';
import Tharindi2 from './Assets/profilephoto2.jpeg';

const experiences = [
  "Experience in Frontend and Backend Development",
  "JavaScript Development",
  "React Development",
  "Java",
  "Python",
];

const Section = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sections__container" ref={sectionRef}>
      <div className="section__img">
        <img src={Tharindi2} alt="Tharindi" />
      </div>

      <div className="section__content">
        <h1>Dilanka Tharindi</h1>
        <div className="section__boxes">
          {experiences.map((item, i) => (
            <div
              className="section__box"
              key={i}
              style={{ '--delay': `${i * 0.18}s` }}
            >
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Section;
