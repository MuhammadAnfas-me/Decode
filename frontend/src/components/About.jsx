import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container about-container">
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop" 
            alt="Event setup" 
            className="about-image"
          />
          <div className="about-image-accent"></div>
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4 className="section-subtitle">THE DECODE STORY</h4>
          <h2 className="section-title">We Don't Just Plan Events,<br/>We <span className="highlight">Design Emotions</span>.</h2>
          
          <div className="about-text">
            <p>
              Founded on the belief that every celebration should be a masterpiece, Decode is a premier event management agency specializing in luxury weddings, exclusive private parties, and high-end corporate events.
            </p>
            <p>
              We blend meticulous planning with groundbreaking design. From the first sketch to the final toast, our team ensures every detail reflects your unique style and vision. We are the silent architects behind the most talked-about events, turning ordinary spaces into immersive worlds.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">Award</span>
              <span className="stat-label">Winning Designs</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
