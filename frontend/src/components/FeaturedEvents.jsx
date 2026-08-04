import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import './FeaturedEvents.css';

const featuredEvents = [
  {
    id: 1,
    title: 'The Royal Gala',
    category: 'Wedding',
    location: 'Palace of Versailles, France',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Tech Vision 2026',
    category: 'Corporate',
    location: 'Silicon Valley, USA',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Midnight Symphony',
    category: 'Private Party',
    location: 'Monaco',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop'
  }
];

const FeaturedEvents = () => {
  return (
    <section id="events" className="featured-events-section section-padding">
      <div className="container">
        <div className="section-header featured-header">
          <div>
            <h4 className="section-subtitle">PORTFOLIO</h4>
            <h2 className="section-title">Featured <span className="highlight">Masterpieces</span></h2>
          </div>
          <a href="#gallery" className="btn btn-outline">View All Work</a>
        </div>

        <div className="featured-grid">
          {featuredEvents.map((event, index) => (
            <motion.div 
              key={event.id}
              className="featured-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              <div className="featured-image-container">
                <img src={event.image} alt={event.title} className="featured-image" />
                <div className="featured-overlay"></div>
                <div className="featured-category">{event.category}</div>
              </div>
              
              <div className="featured-content">
                <div>
                  <h3 className="featured-title">{event.title}</h3>
                  <div className="featured-location">
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                </div>
                <button className="featured-link-btn">
                  <ArrowUpRight size={24} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
