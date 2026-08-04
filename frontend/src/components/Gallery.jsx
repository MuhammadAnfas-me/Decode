import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import './Gallery.css';

const galleryItems = [
  { id: 1, category: 'Wedding', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, category: 'Corporate', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop' },
  { id: 3, category: 'Birthday', image: 'https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, category: 'Concert', image: 'https://images.unsplash.com/photo-1540039155732-6761b54f22ce?q=80&w=2070&auto=format&fit=crop' },
  { id: 5, category: 'Wedding', image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, category: 'Corporate', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop' },
];

const categories = ['All', 'Wedding', 'Birthday', 'Corporate', 'Concert'];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h4 className="section-subtitle">MOMENTS</h4>
          <h2 className="section-title">Our Visual <span className="highlight">Symphony</span></h2>
        </div>

        <div className="gallery-filters">
          {categories.map((category) => (
            <button 
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-masonry">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="gallery-item"
              >
                <img src={item.image} alt={item.category} className="gallery-image" />
                <div className="gallery-overlay">
                  <span className="gallery-category">{item.category}</span>
                  <button className="gallery-view-btn">
                    <Search size={24} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
