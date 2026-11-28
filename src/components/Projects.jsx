import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';

const Projects = ({ projects }) => {
  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Projects
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl mx-auto">
            A few personal Java/Spring Boot demos exploring backend patterns — CRUD APIs, messaging, streaming, and cross-cutting concerns.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              className="group relative rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    {proj.title}
                  </h3>
                  {proj.period && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      <strong>Period:</strong> {proj.period}
                    </p>
                  )}
                </div>
                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <button
                      className="inline-flex h-8 items-center rounded-md border border-border/50 px-3 text-xs bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 transition-all duration-300"
                      aria-label={`View details for ${proj.title}`}
                    >
                      Details
                    </button>
                  </Dialog.Trigger>
                  <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
                    <Dialog.Content
                      {...(!proj.period && { 'aria-describedby': undefined })}
                      className="fixed left-1/2 top-1/2 w-[90vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border/50 bg-card/95 backdrop-blur-md p-6 shadow-2xl z-50 focus:outline-none">
                      <Dialog.Title className="text-lg font-semibold">{proj.title}</Dialog.Title>
                      {proj.period && (
                        <Dialog.Description className="text-sm text-muted-foreground mt-1">{proj.period}</Dialog.Description>
                      )}
                      <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                        {proj.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                      <div className="mt-6 flex gap-3">
                        {proj.links.code && (
                          <a href={proj.links.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 transition-all duration-300">
                            <FaGithub /> View Code
                          </a>
                        )}
                        {proj.links.demo && (
                          <a href={proj.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 transition-all duration-300">
                            <FaExternalLinkAlt /> Live Demo
                          </a>
                        )}
                      </div>
                      <Dialog.Close asChild>
                        <button className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border/50 hover:bg-muted/50 transition-all duration-300" aria-label="Close dialog">
                          ×
                        </button>
                      </Dialog.Close>
                    </Dialog.Content>
                  </Dialog.Portal>
                </Dialog.Root>
              </div>

              <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                {proj.bullets.slice(0, 2).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              {proj.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {proj.tags.map((t, i) => (
                    <span key={i} className="inline-flex items-center rounded-md border border-border/50 px-2 py-1 text-[11px] text-muted-foreground bg-gradient-to-r from-muted/30 to-muted/50">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-3 mt-4">
                {proj.links.code && (
                  <a href={proj.links.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border/50 px-3 py-2 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 transition-all duration-300">
                    <FaGithub /> Code
                  </a>
                )}
                {proj.links.demo && (
                  <a href={proj.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border/50 px-3 py-2 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20 transition-all duration-300">
                    <FaExternalLinkAlt /> Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
