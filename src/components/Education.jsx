import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ education }) => {
  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Education
          </h2>
        </div>

        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-5 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-lg font-semibold">{edu.degree}</h3>
              <h4 className="text-sm text-muted-foreground">{edu.institution}</h4>
              <p className="text-xs text-muted-foreground mt-1">{edu.period}</p>
              {edu.detail && <p className="mt-2 text-sm"><strong>{edu.detail}</strong></p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
