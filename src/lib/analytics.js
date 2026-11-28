const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

function track(eventName, params = {}) {
  if (!GA_ID || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', eventName, params);
}

export const trackResumeDownload = (source) => track('resume_download', { source });
export const trackGithubClick = (source) => track('github_click', { source });
export const trackLinkedinClick = (source) => track('linkedin_click', { source });
export const trackContactSubmit = (reason) => track('contact_submit', { reason });
