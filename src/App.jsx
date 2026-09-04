import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './components/theme/ThemeProvider';
import Header from './components/Header';
import About from './components/About';
import Footer from './components/Footer';

const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const CodingProfiles = lazy(() => import('./components/CodingProfiles'));
const Education = lazy(() => import('./components/Education'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));

import { useContent } from './hooks/useContent';
import { profile as profileFallback } from './data/profile';
import { experience as experienceFallback } from './data/experience';
import { projects as projectsFallback } from './data/projects';
import { skills as skillsFallback } from './data/skills';
import { education as educationFallback } from './data/education';
import { certifications as certificationsFallback } from './data/certifications';

const QUERIES = {
  profile: '*[_type == "profile"][0]',
  experience: '*[_type == "experience"] | order(order asc)',
  projects: '*[_type == "project"] | order(order asc)',
  skills: '*[_type == "skillGroup"] | order(order asc)',
  education: '*[_type == "education"] | order(order asc)',
  certifications: '*[_type == "certification"] | order(order asc)',
};

function App() {
  const profile = useContent(QUERIES.profile, profileFallback);
  const experience = useContent(QUERIES.experience, experienceFallback);
  const projects = useContent(QUERIES.projects, projectsFallback);
  const skills = useContent(QUERIES.skills, skillsFallback);
  const education = useContent(QUERIES.education, educationFallback);
  const certifications = useContent(QUERIES.certifications, certificationsFallback);

  return (
    <ThemeProvider>
      <Header name={profile.name} resumeUrl={profile.resumeUrl} />
      <main>
        <About profile={profile} />
        <Suspense fallback={<div className="container py-16 text-center text-muted-foreground">Loading...</div>}>
          <Experience experience={experience} />
          <Projects projects={projects} />
          <Skills skills={skills} />
          <CodingProfiles usernames={profile.codingUsernames} social={profile.social} />
          <Education education={education} />
          <Certifications certifications={certifications} />
          <Contact profile={profile} />
        </Suspense>
      </main>
      <Footer profile={profile} />
    </ThemeProvider>
  );
}

export default App;
