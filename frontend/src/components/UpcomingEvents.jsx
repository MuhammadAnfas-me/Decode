import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import './UpcomingEvents.css';

const upcomingEvents = [
  {
    id: 1,
    date: '15',
    month: 'Aug',
    title: 'The Great Indian Wedding',
    venue: 'Umaid Bhawan Palace, Jodhpur',
  },
  {
    id: 2,
    date: '28',
    month: 'Sep',
    title: 'Global Tech Summit 2026',
    venue: 'Jio World Convention Centre, Mumbai',
  },
  {
    id: 3,
    date: '10',
    month: 'Nov',
    title: 'Symphony of Lights',
    venue: 'Burj Al Arab, Dubai',
  }
];

const UpcomingEvents = () => {
  return (
    <section className="upcoming-section section-padding">
      <div className="container">
        <div className="section-header">
          <h4 className="section-subtitle">CALENDAR</h4>
          <h2 className="section-title">Upcoming <span className="highlight">Experiences</span></h2>
        </div>

        <div className="timeline-container">
          {upcomingEvents.map((event, index) => (
            <motion.div 
              key={event.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-date glass-card">
                <span className="date-day">{event.date}</span>
                <span className="date-month">{event.month}</span>
              </div>
              
              <div className="timeline-content">
                <h3 className="timeline-title">{event.title}</h3>
                <div className="timeline-venue">
                  <MapPin size={18} />
                  <span>{event.venue}</span>
                </div>
              </div>
              
              <div className="timeline-action">
                <button className="btn btn-outline">Register</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
