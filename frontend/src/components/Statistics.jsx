import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import './Statistics.css';

const Counter = ({ from = 0, to, duration = 2, suffix = '' }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView, suffix]);

  return <span ref={nodeRef} className="stat-number-display">{from}{suffix}</span>;
};

const Statistics = () => {
  return (
    <section className="statistics-section section-padding">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-box">
            <Counter from={0} to={150} suffix="+" />
            <span className="stat-label">Events Hosted</span>
          </div>
          <div className="stat-box">
            <Counter from={0} to={98} suffix="%" />
            <span className="stat-label">Client Satisfaction</span>
          </div>
          <div className="stat-box">
            <Counter from={0} to={35} suffix="+" />
            <span className="stat-label">Professional Team</span>
          </div>
          <div className="stat-box">
            <Counter from={0} to={10} suffix="+" />
            <span className="stat-label">Years Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
