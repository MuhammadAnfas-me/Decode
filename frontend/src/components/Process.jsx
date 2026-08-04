import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Settings, Sparkles } from 'lucide-react';
import './Process.css';

const steps = [
  { icon: <MessageSquare size={32} />, title: 'Consultation', desc: 'We listen to your vision, understand your desires, and conceptualize the core theme.' },
  { icon: <PenTool size={32} />, title: 'Planning', desc: 'Meticulous blueprinting, budgeting, and securing the best premium vendors.' },
  { icon: <Settings size={32} />, title: 'Execution', desc: 'Flawless on-the-ground management by our expert team of professionals.' },
  { icon: <Sparkles size={32} />, title: 'Celebration', desc: 'You enjoy the extraordinary experience while we handle the rest.' }
];

const Process = () => {
  return (
    <section className="process-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h4 className="section-subtitle">OUR PROCESS</h4>
          <h2 className="section-title">The Journey to <span className="highlight">Extraordinary</span></h2>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="step-icon-wrapper">
                <div className="step-icon">{step.icon}</div>
                <div className="step-number">0{index + 1}</div>
                {index < steps.length - 1 && <div className="step-connector"></div>}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
