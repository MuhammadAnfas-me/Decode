import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah & James',
    role: 'Wedding Clients',
    text: 'Decode transformed our wedding into a fairy tale. The attention to detail, the seamless execution, and the breathtaking decor exceeded our wildest expectations. They truly are the masters of their craft.',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=2080&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CEO, TechCorp',
    text: 'The most impressive corporate gala we have ever hosted. Decode managed everything with supreme professionalism. The ambiance felt premium, and our stakeholders were absolutely blown away.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Private Client',
    text: 'For my 40th birthday, I wanted something exclusive and memorable. Decode delivered an experience that was nothing short of cinematic. It was elegant, flawless, and deeply personal.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h4 className="section-subtitle">TESTIMONIALS</h4>
          <h2 className="section-title">Words from our <span className="highlight">Clients</span></h2>
        </div>

        <div className="testimonial-container">
          <Quote className="quote-icon" size={80} />
          
          <div className="testimonial-slider">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="testimonial-content glass-card"
              >
                <div className="stars mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="#C1121F" color="#C1121F" />
                  ))}
                </div>
                
                <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
                
                <div className="testimonial-author">
                  <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="author-image" />
                  <div className="author-info">
                    <h4 className="author-name">{testimonials[currentIndex].name}</h4>
                    <span className="author-role">{testimonials[currentIndex].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="slider-dots">
            {testimonials.map((_, index) => (
              <button 
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
