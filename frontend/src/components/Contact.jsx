import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">
        <div className="contact-container">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="section-subtitle">GET IN TOUCH</h4>
            <h2 className="section-title">Let's Create Something <span className="highlight">Extraordinary</span></h2>
            
            <p className="contact-desc">
              Whether you are planning an intimate gathering or a grand celebration, we would love to hear from you. Let us decode your vision.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon"><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@decodeevents.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={24} /></div>
                <div>
                  <h4>Studio</h4>
                  <p>123 Luxury Avenue, Design District<br/>New York, NY 10001</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact-form">
              <div className="form-group">
                <input type="text" id="name" className="form-input" placeholder=" " required />
                <label htmlFor="name" className="form-label">Full Name</label>
              </div>
              
              <div className="form-group">
                <input type="email" id="email" className="form-input" placeholder=" " required />
                <label htmlFor="email" className="form-label">Email Address</label>
              </div>
              
              <div className="form-group">
                <select id="service" className="form-input" required defaultValue="">
                  <option value="" disabled hidden></option>
                  <option value="wedding">Wedding Planning</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Private Party / Birthday</option>
                  <option value="other">Other Service</option>
                </select>
                <label htmlFor="service" className="form-label select-label">Select Service</label>
              </div>
              
              <div className="form-group">
                <textarea id="message" className="form-input textarea" placeholder=" " rows="4" required></textarea>
                <label htmlFor="message" className="form-label">Tell us about your event</label>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">Send Enquiry</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
