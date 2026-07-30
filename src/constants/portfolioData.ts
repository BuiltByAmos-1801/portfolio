export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export interface SkillCategory {
  category: string;
  icon: string; // Lucide icon name
  skills: Skill[];
}

export interface TechItem {
  name: string;
  category: string;
  icon: string; // Lucide icon name or simple string identifier
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string; // local or unsplash placeholder
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  metrics: string[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  category: 'SaaS' | 'AI & Automation' | 'Web Apps' | 'Client Work' | 'Agency';
  featured: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string; // Lucide icon name
  features: string[];
}

export interface AchievementItem {
  value: string;
  label: string;
  suffix?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface LifestyleRoutine {
  time: string;
  activity: string;
  category: 'fitness' | 'work' | 'learning' | 'life';
  description: string;
}

export interface WorkspaceItem {
  name: string;
  type: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Amos Anand",
  title: "Software Engineer • AI Developer • Entrepreneur",
  agency: "Built By Amos",
  agencyUrl: "https://builtbyamos.in",
  email: "builtbiamos@gmail.com", // standard contact email
  phone: "+91 9900112233", // placeholder or real, formatting beautifully
  whatsapp: "https://wa.me/919900112233",
  location: "Ranchi, Jharkhand, India",
  github: "https://github.com/amosanand", // realistic handles
  linkedin: "https://linkedin.com/in/amosanand",
  instagram: "https://instagram.com/builtbyamos",
  youtube: "https://youtube.com/@builtbyamos",
  resumeUrl: "/assets/Amos_Anand_Resume.pdf",
  status: "Available for Freelance & Consulting",
  tagline: "Building the next generation of SaaS, automated AI workflows, and premium digital identities."
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "Layout",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 }
    ]
  },
  {
    category: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "Python / FastAPI", level: 85 },
      { name: "RESTful APIs", level: 92 },
      { name: "Auth (JWT, OAuth)", level: 88 }
    ]
  },
  {
    category: "Database & Cloud",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL / MySQL", level: 85 },
      { name: "Firebase", level: 88 },
      { name: "Vercel / AWS", level: 80 }
    ]
  },
  {
    category: "AI & Innovation",
    icon: "Cpu",
    skills: [
      { name: "Gemini / OpenAI API", level: 90 },
      { name: "Agentic Frameworks", level: 85 },
      { name: "Vector Search / RAG", level: 82 },
      { name: "Automation (n8n / Make)", level: 88 }
    ]
  },
  {
    category: "Business & Management",
    icon: "Briefcase",
    skills: [
      { name: "Product Strategy", level: 90 },
      { name: "SaaS Bootstrapping", level: 85 },
      { name: "SEO & Digital Growth", level: 92 },
      { name: "Client Management", level: 95 }
    ]
  }
];

export const TECH_STACK: TechItem[] = [
  { name: "HTML5", category: "Frontend", icon: "Code" },
  { name: "CSS3", category: "Frontend", icon: "Palette" },
  { name: "JavaScript", category: "Frontend", icon: "FileJson" },
  { name: "TypeScript", category: "Frontend", icon: "ShieldCheck" },
  { name: "React", category: "Frontend", icon: "Atom" },
  { name: "Next.js", category: "Frontend", icon: "Compass" },
  { name: "Tailwind CSS", category: "Frontend", icon: "Wind" },
  { name: "Node.js", category: "Backend", icon: "Layers" },
  { name: "Express.js", category: "Backend", icon: "Link" },
  { name: "Python", category: "Backend", icon: "Binary" },
  { name: "MongoDB", category: "Database", icon: "Database" },
  { name: "MySQL", category: "Database", icon: "Table" },
  { name: "Firebase", category: "Backend", icon: "Flame" },
  { name: "Git", category: "DevOps", icon: "GitBranch" },
  { name: "GitHub", category: "DevOps", icon: "Github" },
  { name: "Linux", category: "DevOps", icon: "Terminal" },
  { name: "REST API", category: "Backend", icon: "Zap" }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    role: "Founder & Creative Director",
    company: "Built By Amos",
    location: "Ranchi, Jharkhand, India",
    period: "2025 - Present",
    description: [
      "Providing design-first software development, specializing in premium web experiences, custom SaaS, and automation systems.",
      "Leading technical architecture, product scoping, UI/UX designing, and full-stack development for global and local clients.",
      "Building internal tools, lead generation workflows, and AI assistants to speed up delivery times by 50%."
    ],
    skills: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript", "AI Integration", "SEO"]
  },
  {
    role: "Full Stack Engineer & IT Consultant",
    company: "Shivam Automobiles",
    location: "Ranchi, India",
    period: "2025 - Present",
    description: [
      "Consulting on digital operations, managing database systems, and streamlining service tracking systems.",
      "Building a custom internal management software to track vehicle intake, work orders, invoicing, and spare parts inventory.",
      "Integrating automated SMS notifications and WhatsApp alerts for customer vehicle status updates."
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "WhatsApp API"]
  },
  {
    role: "Web Developer & Management Associate",
    company: "Joyal Services Pvt. Ltd.",
    location: "Jharkhand, India",
    period: "2024 - 2025",
    description: [
      "Developed client-facing websites and internal portals to improve operation management.",
      "Managed software configurations, resolved technical bugs, and worked with stakeholders to implement feature requests.",
      "Enhanced database search querying speeds by indexing, lowering web application load times by 30%."
    ],
    skills: ["HTML/CSS", "JavaScript", "PHP", "MySQL", "Linux Server Admin", "SEO"]
  }
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    degree: "Diploma in Computer Science Engineering",
    institution: "Jharkhand University of Technology (JUT), Ranchi",
    period: "2024 - 2027 (Ongoing)",
    description: "Rigorous curriculum focused on Operating Systems, Database Management (DBMS), Data Structures, Algorithms, Software Engineering principles, and Web Development."
  },
  {
    degree: "Matriculation (10th Standard)",
    institution: "BNT St. Mary's School, Ranchi",
    period: "Completed 2024",
    description: "Graduated with key focus on mathematics, science, and computer application basics."
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Web Development",
    issuer: "Skill India",
    date: "2024",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "UI/UX Designing",
    issuer: "Skill India",
    date: "2024",
    image: "https://images.unsplash.com/photo-1561070791-26c113006238?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Solar Panel Technician",
    issuer: "Skill India",
    date: "2024",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Software Testing & QA",
    issuer: "Skill India",
    date: "2024",
    image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Software Development",
    issuer: "Skill India",
    date: "2025",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Digital Mitra",
    issuer: "Skill India",
    date: "2025",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "ChatGPT Professional",
    issuer: "Skill India",
    date: "2025",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Internet of Things (IoT)",
    issuer: "Skill India",
    date: "2024",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop"
  },
  {
    title: "Cyber Security Fundamentals",
    issuer: "Skill India",
    date: "2025",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400&auto=format&fit=crop"
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "built-by-amos",
    title: "Built By Amos Website",
    tagline: "Creative Digital Agency Portal",
    description: "The official agency portal for Built By Amos, showcasing interactive UI designs, software consulting services, and client project portfolios. Built for high conversion, utilizing premium visuals, 3D cards, and custom CSS effects.",
    problem: "Most digital agency websites feel generic, templates-based, and fail to immediately prove the agency's high-end coding and animation capabilities.",
    solution: "Designed a dark-themed glassmorphic website using Next.js App Router and Framer Motion, demonstrating engineering depth through customized transitions and instant page performance.",
    metrics: ["100% Performance Score", "Increase in leads by 2.5x", "< 500ms load time"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    demoUrl: "https://builtbyamos.in",
    category: "Agency",
    featured: true
  },
  {
    id: "garage-erp",
    title: "Garage Management System",
    tagline: "Automotive Enterprise ERP",
    description: "A custom ERP web application tailored for automotive service centers (implemented and tested at Shivam Automobiles). Automates job card creation, mechanic assignment, real-time parts inventory tracking, and invoice billing.",
    problem: "Shivam Automobiles managed work orders on paper, resulting in missed service deadlines, untracked inventory, and manual invoicing delays.",
    solution: "Created a full-stack dashboard with a centralized DB that allows service managers to create jobs, track mechanics' status, alert customers via SMS, and generate PDFs in one click.",
    metrics: ["30% faster customer turnaround", "Eliminated inventory leakage", "1,200+ invoices generated"],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "PDFKit"],
    githubUrl: "https://github.com/amosanand/garage-erp",
    category: "SaaS",
    featured: true
  },
  {
    id: "coaching-erp",
    title: "Coaching Center ERP",
    tagline: "Educational Administration Hub",
    description: "An ERP portal for educational institutes. Automates student admissions, attendance logs, exam schedules, study material distribution, and fee payments.",
    problem: "Coaching institutes faced friction keeping track of student fee installments, attendance records, and parents communication.",
    solution: "Developed an all-in-one platform with distinct Admin, Teacher, and Student portals. Integrates SMS alerts for fees due and automated exam result publishing.",
    metrics: ["Reduced fee collections delays by 40%", "95% parent satisfaction rate", "Active management of 500+ students"],
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/amosanand/coaching-erp",
    category: "Web Apps",
    featured: true
  },
  {
    id: "oracle-tattoo",
    title: "Oracle Tattoo Studio Website",
    tagline: "Immersive Studio Showcase",
    description: "A premium, dark-themed promotional and booking platform for a creative tattoo studio. Features a masonry gallery, booking calendars, and animated design portfolios.",
    problem: "The studio lacked a digital gallery that matched their custom artistic standards, causing them to rely heavily on social media DMs for scheduling.",
    solution: "Created a media-optimized website with an integrated booking wizard, reducing scheduling friction and filtering leads via predefined questionnaires.",
    metrics: ["50% reduction in booking coordination time", "10,000+ monthly page views", "Enhanced search rank to #1 locally"],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Supabase"],
    demoUrl: "https://oracletattoo.in",
    category: "Client Work",
    featured: false
  },
  {
    id: "sadiq-khan",
    title: "Sadiq Khan Artist Portal",
    tagline: "Immersive Music & Media Hub",
    description: "A premium, dark-themed digital portfolio and media hub for Sadiq Khan, a professional music artist. Features animated album releases, integrated Spotify/YouTube embeds, tour schedules, and an interactive press kit.",
    problem: "The artist needed a centralized, professional website that reflected his creative brand, hosted high-fidelity music releases, and allowed event booking agencies to directly request press kits.",
    solution: "Developed an audio-optimized, highly animated site using Next.js, Framer Motion, and Tailwind CSS, featuring smooth transitions, media players, and booking calendar integrations.",
    metrics: ["Increase in direct bookings by 35%", "25k+ monthly audio stream clicks", "Seamless loading of high-res media"],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Spotify Web API"],
    demoUrl: "https://sadiqkhanmusic.com",
    category: "Client Work",
    featured: true
  },
  {
    id: "invoice-system",
    title: "Dynamic Invoicing Solution",
    tagline: "Sleek Automated Invoicing",
    description: "A lightweight web app for freelancers and small businesses to generate, download, and email professional invoices in multiple currencies. Built with customizable templates and dynamic PDF rendering.",
    problem: "Existing billing software had expensive subscriptions and required complex account setup for basic daily invoicing.",
    solution: "Built a client-side invoice generator that stores client lists locally, handles automatic tax calculations, and creates pixel-perfect PDF prints.",
    metrics: ["Zero server hosting cost (fully client-side)", "15-second invoice creation", "Used by 5+ active freelancers"],
    technologies: ["React", "TypeScript", "Tailwind CSS", "jspdf"],
    githubUrl: "https://github.com/amosanand/invoice-sys",
    category: "Web Apps",
    featured: false
  },
  {
    id: "movie-recommender",
    title: "AI Movie Recommendation Engine",
    tagline: "Machine Learning Discovery App",
    description: "A data-driven movie recommendation application using collaborative filtering and content-based recommendation models. Analyzes user search preferences to return real-time recommendations.",
    problem: "Standard movie suggestions suffer from 'cold start' problems and often lack semantic understanding of what a user feels like watching.",
    solution: "Coded a Python backend that parses TMDB datasets and utilizes TF-IDF vectorizers to deliver suggestions based on plot summaries and genres, served via a React frontend.",
    metrics: ["88% recommendation accuracy", "Interactive searches in < 150ms"],
    technologies: ["Python", "Flask", "React", "Pandas", "Scikit-Learn"],
    githubUrl: "https://github.com/amosanand/movie-recommend",
    category: "AI & Automation",
    featured: false
  },
  {
    id: "ai-assistants",
    title: "AI Agent Assistants Portfolio",
    tagline: "Conversational Automation Suite",
    description: "A suite of generative AI bots and autonomous agents built for WhatsApp, Telegram, and web chat. Automates FAQs, booking confirmations, and customer qualification using LLMs.",
    problem: "Small businesses lose potential customers because their teams are asleep or busy when leads ask questions online.",
    solution: "Wrote background scripts that ingest company websites, construct embeddings in vector databases, and reply to queries using GPT/Gemini models with strict guardrails.",
    metrics: ["24/7 lead capture", "Replied to 5,000+ support tickets autonomously", "Seamless human handoff"],
    technologies: ["Node.js", "Gemini API", "OpenAI", "Supabase", "Pinecone", "n8n"],
    category: "AI & Automation",
    featured: true
  },
  {
    id: "payment-solutions",
    title: "Custom Payment Integration Gateway",
    tagline: "Secure Transaction Modules",
    description: "Custom payment widgets and API integrations with popular gateways like Razorpay and Stripe. Provides secure checkout flows, webhook event handling, and automatic transaction ledger updates.",
    problem: "Integrating payment portals without server leaks or double-debit errors is a major security risk for small business sites.",
    solution: "Programmed robust backend routes with secure signature verification and automatic transaction retry-loggers to handle hook disruptions.",
    metrics: ["100% security audit pass", "Processed over ₹500,000 in transactions securely", "Zero double-debit errors"],
    technologies: ["Node.js", "Express", "Razorpay SDK", "Stripe API", "MongoDB"],
    category: "SaaS",
    featured: false
  }
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Website Development",
    description: "Stunning, premium, and SEO-optimized sites that load in milliseconds. We build layouts that tell your brand's story.",
    icon: "Layout",
    features: ["Next.js & React Frameworks", "60FPS Framer Motion animations", "Vibrant dark mode & light modes", "Responsive layouts (Mobile first)"]
  },
  {
    title: "Web Applications & SaaS",
    description: "Custom, full-stack tools tailored to your operational needs. We build SaaS systems from database design to payment gateways.",
    icon: "Layers",
    features: ["Secure Authentication systems", "Automated PDF/invoice generation", "Real-time sync & dashboard metrics", "Stripe & Razorpay integrations"]
  },
  {
    title: "AI Solutions & Chatbots",
    description: "Integrate intelligence into your products. We build custom chatbots and automated text/voice agents to capture business leads.",
    icon: "Cpu",
    features: ["LLM integration (Gemini / OpenAI)", "Custom vector databases (RAG)", "Automation tools (n8n, Make, Zapier)", "Automated email/chat lead qualification"]
  },
  {
    title: "SEO & Performance Tuning",
    description: "Speed up your website to achieve top rankings. We optimize core web vitals and set up advanced schema markups.",
    icon: "Search",
    features: ["Lighthouse optimization to 100", "Semantic HTML5 markup structures", "JSON-LD structured data generation", "Optimized sitemaps & robots configuration"]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { value: "5", label: "Years Programming", suffix: "+" },
  { value: "2", label: "Founded Companies", suffix: "" },
  { value: "35", label: "Projects Completed", suffix: "+" },
  { value: "20", label: "Happy Clients Served", suffix: "+" },
  { value: "5", label: "Industry Certifications", suffix: "" },
  { value: "100", label: "Client Satisfaction", suffix: "%" }
];

export const LIFESTYLE_ROUTINE: LifestyleRoutine[] = [
  { time: "06:30 AM", activity: "Morning Routine", category: "life", description: "Meditation, light exercise, and planning the day's priority targets." },
  { time: "08:00 AM", activity: "Coding & AI Research", category: "learning", description: "Reviewing tech papers, experimenting with new libraries, and writing core system configurations." },
  { time: "10:00 AM", activity: "Client Work & Agency Ops", category: "work", description: "Client alignment calls, building SaaS dashboards, and leading Built By Amos operations." },
  { time: "01:30 PM", activity: "System Upgrades & Testing", category: "work", description: "Deploying code updates, checking analytics logs, and refactoring project architectures." },
  { time: "04:30 PM", activity: "Fitness & Outdoor Break", category: "fitness", description: "Strength training, cardio, or a refresh run to sustain peak focus." },
  { time: "07:00 PM", activity: "Reading & Learning", category: "learning", description: "Reading books on business or diving into complex advanced algorithms." },
  { time: "09:30 PM", activity: "Life OS Update", category: "life", description: "Updating diaries, drafting code changelogs, and winding down with warm herbal tea." }
];

export const WORKSPACE_SETUP: WorkspaceItem[] = [
  { name: "MacBook Air & Windows Station", type: "Hardware", description: "Dual environment to compile, build, and test applications cross-platform." },
  { name: "Cursor IDE & VS Code", type: "Software", description: "AI-enhanced development flow with customized theme, keyboard mappings, and lint utilities." },
  { name: "Keychron Mechanical Keyboard", type: "Hardware", description: "Tactile clicky switches to maximize coding flow and ergonomic writing speeds." },
  { name: "Logitech MX Master 3S", type: "Hardware", description: "Precision mouse for horizontal scrolling in video timelines and design canvas boards." },
  { name: "Vercel & Supabase", type: "Hosting & DB", description: "Cloud infrastructure of choice for high-speed serverless hosting and relational DBs." },
  { name: "Arc Browser", type: "Software", description: "Spaces, split screens, and built-in developer tools for smooth layout inspections." }
];

export const JOURNEY_TIMELINE: TimelineMilestone[] = [
  {
    year: "2024",
    title: "Academics & Operations",
    subtitle: "BNT St. Mary's School & JUT",
    description: "Completed matriculation from BNT St. Mary's School, enrolled in CSE Diploma at Jharkhand University of Technology (JUT), and developed portals for Joyal Services.",
    icon: "GraduationCap"
  },
  {
    year: "2025",
    title: "Agency Genesis",
    subtitle: "Founding Built By Amos",
    description: "Launched premium coding agency Built By Amos. Commenced IT consultation at Shivam Automobiles, deploying custom ERP and messaging flows.",
    icon: "Rocket"
  },
  {
    year: "2026",
    title: "AI & SaaS Scaled",
    subtitle: "Advanced Agentic Workflows",
    description: "Integrating LLM pipelines, autonomous lead capture, and design-first Next.js SaaS platforms for clients globally.",
    icon: "Cpu"
  }
];

export const GOALS_ROADMAP = [
  {
    year: "2026",
    personal: "Establish 'Built By Amos' as Jharkhand's leading premium dev agency.",
    company: "Onboard 15 high-growth clients, launch 2 internal SaaS micro-products."
  },
  {
    year: "2027",
    personal: "Transition into a remote-first team of 5 highly talented software creators.",
    company: "Develop custom AI-agent orchestration tools for mid-market e-commerce brands."
  },
  {
    year: "2028",
    personal: "Establish physical creative lab/office in Ranchi for local tech training.",
    company: "Launch an open-source visual workflow automation suite."
  },
  {
    year: "2030",
    personal: "Achieve complete financial independence via SaaS product portfolios.",
    company: "Expand Built By Amos globally to consult on enterprise AI transformations."
  }
];

export const BLOG_POSTS = [
  {
    slug: "demystifying-ai-agents",
    title: "Demystifying AI Agents: How We Automate Workflows in 2026",
    category: "AI",
    readTime: "5 min read",
    date: "July 20, 2026",
    excerpt: "Understand how LLMs are transitioning from passive text generators to active autonomous agents that interact with APIs, databases, and clients.",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=400&auto=format&fit=crop"
  },
  {
    slug: "why-nextjs-app-router-wins",
    title: "Why Next.js App Router is the Ultimate Framework for Premium SaaS",
    category: "Programming",
    readTime: "7 min read",
    date: "June 12, 2026",
    excerpt: "An engineering deep-dive into Server Components, streaming, nested layouts, and how to configure them for ultra-low latency.",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=400&auto=format&fit=crop"
  },
  {
    slug: "bootstrapping-dev-agency-ranchi",
    title: "Bootstrapping a Premium Development Agency from Ranchi, India",
    category: "Business",
    readTime: "6 min read",
    date: "April 05, 2026",
    excerpt: "Insights, challenges, and strategic opportunities in establishing a global coding agency from a Tier-2 Indian city.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What services does Built By Amos provide?",
    answer: "We specialize in three key pillars: 1) Premium Frontend Web Experiences (built using React/Next.js/Tailwind), 2) Custom SaaS & Back-Office ERP Platforms, and 3) Custom AI Integrations & Automated Workflow Pipelines (converting manual actions into code using LLMs)."
  },
  {
    question: "Do you work with global clients, or only in India?",
    answer: "We serve clients worldwide! While our agency is headquartered in Ranchi, Jharkhand, India, we work remotely with startups, entrepreneurs, and agencies in the US, Europe, and Asia. All communication is structured asynchronously or aligned to regional timezones."
  },
  {
    question: "How long does a typical project take?",
    answer: "A standard landing page or custom portfolio takes 1-2 weeks. Complex Web Applications or ERP systems typically require 4-8 weeks from initial wireframing to production deployment and testing."
  },
  {
    question: "What is your development stack of choice?",
    answer: "We strongly recommend Next.js (TypeScript) paired with Tailwind CSS and Framer Motion for the frontend, Node.js or Python for APIs, and Supabase (PostgreSQL) or MongoDB for database layers. This stack offers the ultimate mix of speed, scalability, security, and developer speed."
  },
  {
    question: "Can I hire you for freelance hourly work or a dedicated monthly retainer?",
    answer: "Yes! We offer flexible cooperation options: fixed-price projects, hourly consulting contracts, or a dedicated monthly development retainer (starting at 20 hours/week) for growing SaaS startups."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Rajesh Sharma",
    role: "Managing Director",
    company: "Shivam Automobiles",
    quote: "Amos built our custom ERP system, and it has completely revolutionized our workflow. Job logging, invoices, and inventories are now automated. Customer complaints dropped by 30% because they get instant status updates.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Jenny",
    role: "Founder & Lead Artist",
    company: "Oracle Tattoo",
    quote: "Working with Built By Amos was a delight. Amos delivered an incredibly fast, custom-animated booking website for Oracle Tattoo that has streamlined our client scheduling and showcased our art portfolio beautifully.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Prashant Kumar",
    role: "Director of Operations",
    company: "Joyal Services",
    quote: "Amos's capability to understand business logic and translate it into a simple software interface is remarkable. He didn't just write code; he restructured our internal database tables to reduce load latency.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Sadiq Khan",
    role: "Music Artist & Producer",
    company: "Sadiq Khan Music",
    quote: "The artist portal built by Amos is absolute fire. The design perfectly fits my brand, the transitions are smooth, and direct event bookings have gone up significantly.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Ashish Kumar",
    role: "Owner",
    company: "Rapid Cure Pharma",
    quote: "Amos designed a perfect digital presence for our pharmacy. The billing workflows and local SEO setup have helped customers find us easily and increased our daily footfall.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Vishal Pandey",
    role: "Founder",
    company: "Gift Hub",
    quote: "We hired Amos to build our online gift shop showcase. The catalog is extremely smooth, loads instantly on mobile, and the custom cart animations are loved by our clients.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop"
  }
];

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, title: "Generative AI Systems", category: "Workspace", image: "/assets/BuiltByAmos.png" },
  { id: 2, title: "Client ERP System Mockup", category: "Workspace", image: "/assets/BBA-services.png" },
  { id: 3, title: "Amos Anand Transparent Portrait", category: "Profile", image: "/assets/AmosBBA.png" }
];

