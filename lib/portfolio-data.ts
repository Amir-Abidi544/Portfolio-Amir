export type Link = { label: string; href: string };

export type Experience = {
  org: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Project = {
  title: string;
  subtitle?: string;
  description: string[];
  highlights?: string[];
  tech: string[];
  links?: Link[];
};

export const portfolio = {
  person: {
    name: "LABIDI Amir",
    title: "Computer Systems Engineering",
    location: "Tunis",
    email: "amir.abidi.2000@gmail.com",
    phone: "+216 58060462",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/amir-abidi" },
      { label: "GitHub", href: "https://github.com/Amir-Abidi544" },
    ] satisfies Link[],
    tagline:
      "Automating cloud-native systems, Kubernetes platforms, and delivery pipelines — plus production websites that ship clean.",
    profile:
      "Cloud & DevOps Engineer focused on designing and automating cloud-native systems. I build production-ready Kubernetes environments and CI/CD pipelines to improve reliability, scalability, and deployment efficiency. My interests include GitOps, observability, distributed systems, cloud architecture, and AI-driven automation, with a strong focus on engineering best practices and continuous improvement. I am also interested in how AI can enhance infrastructure automation and software delivery workflows.", },

  experience: [
    {
      org: "Scheidt & Bachmann Maghreb",
      location: "Tunis",
      start: "03/2025",
      end: "09/2025",
      bullets: [
        "Designed a microservices architecture with Dockerized Spring Boot backends and an Angular frontend.",
        "Implemented CI/CD pipelines using Jenkins, GitLab, SonarQube, and Trivy.",
        "Deployed applications on Kubernetes (Minikube) using Helm charts: Services, Ingress, HPA, ConfigMaps, and Secrets.",
        "Configured monitoring with Prometheus and Grafana (resource & API dashboards and alerts).",
        "Integrated Trivy for automated container vulnerability scanning.",
        "Wrote and maintained technical documentation (deployment steps, CI/CD workflows, Kubernetes configuration).",
      ],
    },
    {
      org: "CyberPark Le KEF",
      location: "Le Kef",
      start: "06/2024",
      end: "08/2024",
      bullets: [
        "Implemented a security solution.",
        "Deployed and managed IDS/IPS systems.",
        "Performed vulnerability analysis and management.",
        "Automated basic security processes.",
      ],
    },
    {
      org: "Ashbot Futur Technology",
      location: "Tunis",
      start: "02/2023",
      end: "07/2023",
      bullets: [
        "Implemented a remote-controlled smart home using Firebase and ThingSpeak Cloud.",
        "Developed a mobile application for home management.",
        "Integrated voice assistants for automation.",
      ],
    },
  ] satisfies Experience[],

  skills: {
    DevOps: [
      { name: "Jenkins", level: 85 },
      { name: "SonarQube", level: 80 },
      { name: "Git", level: 90 },
      { name: "GitLab", level: 85 },
      { name: "GitHub Actions", level: 85 },
      { name: "CI/CD", level: 90 },
      { name: "Trivy", level: 75 },
      { name: "Load Balancing", level: 80 },
      { name: "GitOps (ArgoCD)", level: 85 },
    ],
    "Containers & Orchestration": [
      { name: "Kubernetes", level: 90 },
      { name: "Helm", level: 85 },
      { name: "Docker", level: 90 },
      { name: "Minikube", level: 80 },
    ],
    "Cloud & IaC": [
      { name: "AWS", level: 85 },
      { name: "Azure / AKS", level: 80 },
      { name: "Terraform", level: 80 },
      { name: "Ansible", level: 75 },
    ],
    Monitoring: [
      { name: "Prometheus", level: 80 },
      { name: "Grafana", level: 85 },
    ],
    "Web & Deployment": [
      { name: "React", level: 85 },
      { name: "Vercel", level: 90 },
      { name: "OVH DNS", level: 75 },
      { name: "REST APIs", level: 80 },
    ],
    "Programming & Scripting": [
      { name: "Python", level: 80 },
      { name: "Bash/Shell", level: 85 },
      { name: "Java (Spring Boot basics)", level: 70 },
    ],
    Databases: [
      { name: "SQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 75 },
    ],
    "Operating Systems": [
      { name: "Linux", level: 90 },
      { name: "Windows", level: 85 },
      { name: "Ubuntu", level: 85 },
      { name: "CentOS7", level: 80 },
    ],
    "System Administration": [
      { name: "Windows Server", level: 85 },
      { name: "Active Directory", level: 80 },
    ],
  } as const,

  personalProjects: [
    {
      title: "DevOps Microservices (CI/CD + Kubernetes)",
      subtitle: "Microservices architecture with automated delivery",
      description: [
        "Microservices architecture with Dockerized backends and a frontend.",
        "End-to-end CI/CD with quality gates and security scanning.",
        "Kubernetes deployment with Helm, Ingress, autoscaling, configuration and secrets.",
      ],
      highlights: [
        "CI/CD: Jenkins + GitLab + SonarQube + Trivy",
        "K8s: Helm, Ingress, HPA, ConfigMaps, Secrets",
        "Observability: Prometheus + Grafana dashboards & alerts",
      ],
      tech: [
        "Docker",
        "Kubernetes",
        "Helm",
        "Jenkins",
        "GitLab",
        "SonarQube",
        "Trivy",
        "Prometheus",
        "Grafana",
      ],
    },
    {
      title: "Hasanat Planner",
      subtitle: "Privacy-first Ramadan planner in French, Arabic (RTL) and English",
      description: [
        "Free web app that builds a personal Ramadan plan for adults and families: 30-day calendar, Quran reading plan, age-based good deeds for children, printable A4 PDF and a mobile checklist.",
        "No backend, no accounts, no tracking: everything runs in the browser and progress stays on the device. Works offline and installs on the phone as an app.",
        "Static site on Cloudflare Pages with security headers, sitemap and hreflang SEO, and GitHub Actions CI on every push.",
      ],
      highlights: [
        "CI: lint, type check, 158 unit tests and Playwright end-to-end tests with accessibility checks",
        "Full right-to-left Arabic, including a PDF generated in the browser with correctly joined Arabic text",
        "Offline mode with a service worker, plus a tasbih counter and calendar reminders",
      ],
      tech: [
        "Astro",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Vitest",
        "Playwright",
        "GitHub Actions",
        "Cloudflare Pages",
        "PWA",
      ],
      links: [
        { label: "Live", href: "https://hasanatplanner.pages.dev" },
        { label: "Source", href: "https://github.com/Amir-Abidi544/ramadan-planner" },
      ],
    },
    {
      title: "Espace Cosmétologie & Soins au Laser (Freelance)",
      subtitle: "Vercel deployment + WhatsApp API + social media + maps",
      description: [
        "Business website for a cosmetology & laser care center with a conversion-focused contact flow.",
        "WhatsApp API integration, social media links, and interactive map (carte) for location and directions.",
        "Deployed on Vercel with automatic CI/CD on push, plus custom domain and OVH Cloud DNS configuration using a DevOps approach.",
      ],
      highlights: [
        "Auto-deploy on Vercel (CI/CD automatique)",
        "Custom domain + OVH Cloud DNS configuration",
        "DevOps approach: repeatable deployments and environment configuration",
      ],
      tech: ["React", "Next.js", "Vercel", "OVH DNS", "API", "Maps"],
      links: [{ label: "Live", href: "https://monafazacenter.vercel.app" }],
    },
    {
      title: "Yoga Studio Website",
      subtitle: "Production React site + deployment + custom domain",
      description: [
        "Production React site with multi-page routing, animations, contact form, Google Maps integration, and WhatsApp direct-link.",
        "Deployment pipeline: GitHub → Vercel (auto-deploy on push) → custom domain with OVH DNS configuration.",
        "SEO metadata implementation for discoverability.",
      ],
      tech: ["React", "JavaScript", "Vercel", "OVH DNS", "Maps", "SEO"],
      links: [{ label: "Live", href: "https://artofmovementstudio.com" }],
    },
    {
      title: "DevOps Music Web Application",
      subtitle: "CI/CD to Kubernetes + GitOps on AWS",
      description: [
        "Customized and deployed a music streaming web application from GitHub.",
        "Complete CI/CD pipeline up to Kubernetes deployment and GitOps with ArgoCD.",
        "Hosted on AWS and integrated an external API.",
      ],
      tech: ["Docker", "AWS", "Jenkins", "Kubernetes", "ArgoCD", "Trivy", "API"],
    },
    {
      title: "Automated Jenkins Deployment for a Web Application",
      subtitle: "Container build/test/deploy + basic monitoring",
      description: [
        "Jenkins-based CI/CD pipeline for a simple web application.",
        "Automated build, test, and deployment using Docker containers.",
        "Basic monitoring with Prometheus and Grafana.",
      ],
      tech: ["Jenkins", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    },
    {
      title: "AKS Deployment with Azure DevOps (YAML Pipelines)",
      subtitle: "Build & push images and deploy to AKS",
      description: [
        "Automated CI/CD pipeline to build and push Docker images to AKS.",
        "Containerization and deployment using Docker and Kubernetes.",
      ],
      tech: ["Azure DevOps", "AKS", "Docker", "Kubernetes"],
    },
    {
      title: "n8n Workflow Automation",
      subtitle: "Business process automation with n8n",
      description: [
        "Designed and deployed n8n workflows to automate repetitive business tasks and data synchronization between apps.",
        "Built multi-step automations connecting CRM, email, Slack, Google Sheets, and custom APIs via webhooks.",
        "Reduced manual data entry and removed human error from lead routing and reporting.",
      ],
      highlights: [
        "Visual workflow builder with n8n nodes and expressions",
        "Webhook triggers and scheduled cron automations",
        "Error handling and retry logic for failed executions",
        "Self-hosted n8n instance with Docker + reverse proxy",
      ],
      tech: ["n8n", "Docker", "Webhooks", "API", "Automation", "Node.js"],
    },
  ] satisfies Project[],

  education: [
    {
      degree: "Professional Master's Degree in Network Administration and Security",
      org: "Higher Institute of Computer Science Kef",
      years: "2023 – 2025",
    },
    {
      degree: "Bachelor's Degree in Computer Systems Engineering",
      org: "Higher Institute of Computer Science and Management Kairouan",
      years: "2020 – 2023",
    },
  ],

  certifications: [
    "Containers & Kubernetes Essentials",
    "Introduction to Containers, Kubernetes, and OpenShift V2",
    "Cloud Core Trust and Security with Google Cloud",
    "Microsoft Security, Compliance, and Identity Fundamentals",
    "CCNA1/CCNA2",
  ],

  languages: [
    { name: "English", level: "B2" },
    { name: "French", level: "B2" },
    { name: "Arabic", level: "C2" },
  ],
} as const;

