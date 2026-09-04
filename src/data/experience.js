export const experience = [
  {
    title: 'Software Engineer I',
    company: 'Adobe',
    companyLink: 'https://www.adobe.com',
    logo: '/logos/adobe.png',
    startDate: '2025-06',
    endDate: null, // null = "Present"
    location: 'Noida, Uttar Pradesh, India',
    workMode: 'Hybrid',
    summary:
      "Adobe's Creative Cloud Desktop (CCD) app is what every Creative Cloud subscriber uses to install, update, and manage all Adobe Products like Photoshop and Illustrator. Behind it sits \"RESS\" — Adobe's internal release-engineering framework: a shared Jenkins + Grunt pipeline that every Adobe Product plugs into to get consistent building, signing, packaging, and publishing, instead of every team scripting their own. My work is on that shared framework and its rollout across products.",
    bullets: [
      'Developed and maintained Jenkins/Groovy CI-CD pipelines for Creative Cloud Desktop across Windows (x64, ARM64) and macOS (Intel, Apple Silicon), supporting daily, nightly, and scheduled release builds.',
      'Own and enhance a self-serve release-support UI that lets product owners independently trigger and manage routine builds, reducing their dependency on the release engineering team for day-to-day requests.',
      'Built and maintain an automation tool that creates and tracks JIRA tickets across GitHub, Slack, and email for every pull request, giving the team a complete audit trail from PR to resolution without manual ticket upkeep.',
      "Upgraded a core product's release pipeline to the latest version of Adobe's shared \"Flyover\" release-engineering library and integrated its centralized build-error bucketization capability — an independent feature available to any Adobe product on the framework, which matches failed-build logs against known error signatures to auto-categorize why a build failed, cutting down the manual log-reading previously needed to triage failures. Diagnosed and fixed a packaging regression that surfaced when it was enabled.",
      'Migrated dependency installation for a core CCD packaging pipeline from npm to Yarn and pruned unused/legacy dependencies, cutting build time from 3h 45m to 1h 15m.',
      "Migrated select build pipelines from Yarn to pnpm to cut dependency-install time further, using pnpm's shared package store to avoid re-downloading packages already cached elsewhere.",
      'Built an automated pipeline to deploy configuration/rule changes to production and reload the affected service automatically, replacing a manual, ticket-driven process with a self-service one gated by approval and audit notifications.',
      "Redesigned the build-versioning scheme for a plugin-installer product's release pipeline, making version tracking more reliable and easier to recover from failed builds.",
    ],
    skills: [
      'Jenkins', 'Groovy', 'CI/CD', 'Grunt', 'Yarn', 'pnpm', 'Docker', 'Kubernetes',
      'Shell Scripting', 'HashiCorp Vault', 'JIRA', 'Slack API', 'GitHub Actions',
      'Release Engineering', 'Windows & macOS Build Systems', 'Node.js',
    ],
  },
  {
    title: 'Junior Cloud Engineer',
    company: 'Matilda Cloud Pvt. Ltd.',
    companyLink: 'https://www.matildacloud.com/',
    logo: '/logos/matilda-cloud.jpg',
    startDate: '2023-05',
    endDate: '2024-11',
    location: 'Hyderabad, Telangana, India',
    workMode: 'On-site',
    summary:
      'As a Java Developer at Matilda Cloud, I contributed to Matilda Optimize, an AI-powered multi-cloud optimization (AIOps) platform — tracking cloud/on-prem infrastructure, automating scheduled jobs, and reporting on cost and usage across AWS, Azure, and OCI — and also delivered backend engineering for client projects.',
    bullets: [
      "Built REST APIs in Java and Spring Boot for Matilda Optimize's asset-management (CMDB) module, powering automated discovery and inventory of cloud and on-prem infrastructure across multiple cloud providers.",
      'Developed a dynamic job-scheduling service (Quartz + Spring Boot) that lets new customer accounts be onboarded with automated cost/discovery jobs via an API call instead of a code change and redeploy.',
      'Contributed to a self-service dashboard/report-builder module that let users compose ad-hoc queries and visualize results as charts, reducing one-off reporting requests routed to engineering.',
      'Client project — Centralized Exchange Application: contributed to a white-label centralized cryptocurrency exchange platform built on Spring Cloud microservices (Eureka, Zuul, Kafka, WebSocket), covering wallet management, order matching, live pricing, and P2P trading.',
      'Client project — Fintech Application: built backend APIs for an EV-loan origination platform, covering loan application intake, KYC document handling, and multi-lender routing.',
      'Integrated Elasticsearch, MongoDB, and MySQL for high-throughput data storage across distributed microservices; deployed via Docker/Kubernetes with Jenkins CI/CD pipelines and SonarQube static analysis.',
      'Wrote unit/integration tests with JUnit 5 and Mockito; collaborated in Agile sprints tracked via JIRA.',
    ],
    skills: [
      'Java', 'Spring Boot', 'REST APIs', 'Quartz Scheduler', 'Elasticsearch', 'MongoDB',
      'MySQL', 'Docker', 'Kubernetes', 'Jenkins', 'SonarQube', 'JUnit 5', 'Mockito', 'Agile/Scrum',
    ],
  },
];
