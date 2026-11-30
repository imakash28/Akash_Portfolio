import React from 'react';
import { motion } from 'framer-motion';
import { formatPeriod, formatDuration } from '../lib/dateUtils';
import ExperienceBackdrop from './experience/ExperienceBackdrop';

const Experience = ({ experience }) => {
  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="container">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Work Experience
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-pink-500 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            {/* Journey pulse: travels from the earliest entry (bottom) up to the current role */}
            <span
              aria-hidden="true"
              className="xp-journey absolute left-1/2 -translate-x-1/2 h-16 w-1.5 rounded-full bg-gradient-to-t from-transparent via-primary to-white shadow-[0_0_12px_hsl(var(--primary))]"
            />
          </motion.div>

          <div className="space-y-10">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                className="relative pl-12"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.div
                  className="absolute left-2 top-0 w-4 h-4 bg-gradient-to-r from-primary to-purple-500 rounded-full border-2 border-background shadow-lg"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  whileHover={{ scale: 1.2 }}
                >
                  {!exp.endDate && (
                    <span aria-hidden="true" className="absolute inset-0 rounded-full bg-primary animate-ping motion-reduce:animate-none" />
                  )}
                </motion.div>

                <motion.div className="relative isolate overflow-hidden rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <ExperienceBackdrop scene={exp.scene} />
                  <div className="relative z-10 [text-shadow:0_0_2px_hsl(var(--card)),0_0_8px_hsl(var(--card))]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      {exp.logo && (
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          className="w-10 h-10 rounded-md object-contain border border-border/50 bg-background p-1 flex-shrink-0"
                          loading="lazy"
                        />
                      )}
                      <div>
                        <h3 className="text-lg font-semibold [text-shadow:none] bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                          {exp.title}
                        </h3>
                        <p className="text-sm text-primary font-medium">
                          {exp.companyLink ? (
                            <a href={exp.companyLink} target="_blank" rel="noopener noreferrer" className="hover:underline">
                              {exp.company}
                            </a>
                          ) : (
                            exp.company
                          )}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground bg-gradient-to-r from-muted/30 to-muted/50 px-3 py-1 rounded-full border border-border/50 self-start whitespace-nowrap">
                      {formatPeriod(exp.startDate, exp.endDate)} · {formatDuration(exp.startDate, exp.endDate)}
                    </span>
                  </div>

                  {(exp.location || exp.workMode) && (
                    <p className="text-xs text-muted-foreground mb-4">
                      {exp.location}
                      {exp.location && exp.workMode && ' · '}
                      {exp.workMode}
                    </p>
                  )}

                  {exp.summary && (
                    <p className="text-sm text-muted-foreground/90 leading-relaxed mb-4 italic border-l-2 border-primary/40 pl-3">
                      {exp.summary}
                    </p>
                  )}

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <motion.li
                        key={bulletIndex}
                        className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + bulletIndex * 0.05 }}
                      >
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-purple-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {exp.priorNote && (
                    <p className="mt-4 rounded-md border border-dashed border-border/70 bg-muted/20 px-3 py-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="font-semibold text-foreground/80">{exp.priorNote.label}</span>{' '}
                      <span className="whitespace-nowrap">({formatPeriod(exp.priorNote.startDate, exp.priorNote.endDate)})</span>:{' '}
                      {exp.priorNote.text}
                    </p>
                  )}

                  {exp.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                      {exp.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center rounded-md border border-border/50 px-2 py-1 text-[11px] text-muted-foreground bg-gradient-to-r from-muted/30 to-muted/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
