import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, Building2, Mic2, GlassWater, Camera } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    title: 'Wedding Planning',
    description: 'Bespoke wedding experiences tailored to your love story with impeccable attention to detail.',
    icon: <Heart size={32} />
  },
  {
    title: 'Birthday Events',
    description: 'Extravagant birthday celebrations that leave a lasting impression on your guests.',
    icon: <Gift size={32} />
  },
  {
    title: 'Corporate Events',
    description: 'Professional and impactful corporate gatherings, from galas to product launches.',
    icon: <Building2 size={32} />
  },
  {
    title: 'Stage Shows',
    description: 'Spectacular stage productions with state-of-the-art lighting and sound design.',
    icon: <Mic2 size={32} />
  },
  {
    title: 'Private Parties',
    description: 'Exclusive and intimate gatherings designed with luxury and privacy in mind.',
    icon: <GlassWater size={32} />
  },
  {
    title: 'Photography & Videography',
    description: 'Cinematic visual storytelling to capture the essence of your unforgettable moments.',
    icon: <Camera size={32} />
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Services = () => {
  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <div className="section-header">
          <h4 className="section-subtitle">OUR SERVICES</h4>
          <h2 className="section-title">Experiences Tailored to <br/> <span className="highlight">Perfection</span></h2>
        </div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesData.map((service, index) => (
            <motion.div 
              key={index} 
              className="service-card glass-card"
              variants={cardVariants}
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-hover-glow"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
