import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ShieldCheck, Gem, Receipt, Clock, UserCheck } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  { icon: <Lightbulb size={28} />, title: 'Creative Team', desc: 'Innovative thinkers bringing fresh, out-of-the-box ideas to every event.' },
  { icon: <ShieldCheck size={28} />, title: 'Professional Planning', desc: 'Meticulous attention to detail ensuring flawless execution.' },
  { icon: <Gem size={28} />, title: 'Premium Execution', desc: 'High-end materials, top-tier vendors, and luxurious finishes.' },
  { icon: <Receipt size={28} />, title: 'Transparent Pricing', desc: 'Clear, honest communication with no hidden costs.' },
  { icon: <Clock size={28} />, title: 'On-time Delivery', desc: 'Punctual setup and teardown, respecting your valuable time.' },
  { icon: <UserCheck size={28} />, title: 'Personalized Experience', desc: 'Tailored services designed specifically around your unique vision.' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h4 className="section-subtitle">THE DECODE DIFFERENCE</h4>
          <h2 className="section-title">Why Trust Us With Your <br/><span className="highlight">Special Day</span></h2>
        </div>

        <motion.div 
          className="reasons-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reasons.map((reason, index) => (
            <motion.div key={index} className="reason-card glass-card" variants={itemVariants}>
              <div className="reason-icon">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-desc">{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
