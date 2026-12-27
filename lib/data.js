export const company = {
  name: "squared-i",
  tagline: "Engineering intelligent software.",
  email: "hello@squared-i.com",
  phone: "+94 11 234 5678",
  address: "Level 12, Innovation Tower, Colombo 03, Sri Lanka",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "Company" },
  { href: "/careers", label: "Careers" },
];

export const stats = [
  { value: 120, suffix: "+", label: "Products shipped" },
  { value: 38, suffix: "", label: "Engineers & designers" },
  { value: 99.98, suffix: "%", label: "Platform uptime", decimals: 2 },
  { value: 14, suffix: "", label: "Countries served" },
];

export const services = [
  {
    id: "product",
    icon: "cube",
    title: "Product Engineering",
    blurb: "From first sketch to scaled platform: web, mobile and SaaS products built by senior, product-minded teams.",
    points: ["Discovery & product strategy", "Web and mobile apps", "API & platform design", "MVP to scale-up roadmaps"],
  },
  {
    id: "ai",
    icon: "spark",
    title: "AI & Data Systems",
    blurb: "Practical machine learning, LLM copilots and data pipelines that move real business metrics.",
    points: ["LLM apps & agents", "RAG over private data", "Predictive models", "Data warehousing & BI"],
  },
  {
    id: "cloud",
    icon: "cloud",
    title: "Cloud & DevOps",
    blurb: "Resilient, observable and cost-aware infrastructure with delivery pipelines your team will love.",
    points: ["AWS · Azure · GCP", "Kubernetes & IaC", "CI/CD automation", "FinOps & reliability"],
  },
  {
    id: "security",
    icon: "shield",
    title: "Security & Compliance",
    blurb: "Security designed in, not bolted on. Audits, hardening and compliance readiness for regulated industries.",
    points: ["Threat modelling", "Penetration testing", "SOC 2 / ISO 27001 readiness", "Zero-trust architecture"],
  },
  {
    id: "design",
    icon: "layers",
    title: "Experience Design",
    blurb: "Research-led UX and design systems that make complex software feel effortless.",
    points: ["UX research", "Interface & motion design", "Design systems", "Accessibility audits"],
  },
  {
    id: "modernize",
    icon: "grid",
    title: "Legacy Modernization",
    blurb: "Untangle monoliths and migrate critical systems with zero-downtime strategies.",
    points: ["Architecture assessment", "Incremental re-platforming", "Data migration", "Team enablement"],
  },
];

export const process = [
  { n: "01", title: "Discover", text: "We map goals, users and constraints through workshops and rapid research." },
  { n: "02", title: "Design", text: "Prototypes and architecture decisions validated before a line of production code." },
  { n: "03", title: "Build", text: "Two-week iterations, continuous delivery and transparent progress every sprint." },
  { n: "04", title: "Scale", text: "Observability, optimisation and long-term partnership as your product grows." },
];

export const caseStudies = [
  {
    slug: "meridian",
    client: "Meridian Logistics",
    industry: "Logistics",
    title: "Real-time fleet intelligence across 9 countries",
    result: "-27% delivery delays",
    text: "A streaming platform ingesting 40M telemetry events per day, with predictive ETAs and a dispatcher console.",
    tags: ["Next.js", "Kafka", "Kubernetes", "ML"],
    hue: 200,
  },
  {
    slug: "aurelia",
    client: "Aurelia Bank",
    industry: "Fintech",
    title: "A mobile-first digital bank, launched in 5 months",
    result: "480k users in year one",
    text: "Onboarding, cards and payments on a PCI-compliant core with biometric security and instant KYC.",
    tags: ["React Native", "Go", "AWS", "PCI-DSS"],
    hue: 220,
  },
  {
    slug: "helix",
    client: "Helix Health",
    industry: "Healthcare",
    title: "AI clinical copilot for 2,000 physicians",
    result: "6 hrs saved / week",
    text: "A private LLM assistant that summarises records and drafts notes, deployed inside the hospital network.",
    tags: ["LLM", "RAG", "Azure", "HIPAA"],
    hue: 190,
  },
  {
    slug: "nimbus",
    client: "Nimbus Retail",
    industry: "E-commerce",
    title: "Headless commerce replatform at Black Friday scale",
    result: "3.1x checkout throughput",
    text: "Moved a 12-year-old monolith to a composable architecture without a single minute of downtime.",
    tags: ["Next.js", "GraphQL", "Edge", "Postgres"],
    hue: 210,
  },
];

export const testimonials = [
  { quote: "squared-i behaved like an extension of our own team. They challenged our assumptions and shipped something we're proud of.", name: "Priya Raman", role: "CTO, Meridian Logistics" },
  { quote: "The most rigorous engineering partner we've worked with. Launch day was boringly smooth, which is exactly what we wanted.", name: "Daniel Okafor", role: "VP Product, Aurelia Bank" },
  { quote: "Their AI team turned a vague idea into a clinically-trusted tool in a single quarter.", name: "Dr. Mei Lin", role: "CMIO, Helix Health" },
];

export const clients = ["Meridian", "Aurelia", "Helix", "Nimbus", "Orbital", "Vantage", "Northwind", "Kestrel"];

export const values = [
  { title: "Craft over speed", text: "We move fast, but never at the cost of quality. Every commit is something we'd defend in a review." },
  { title: "Radical clarity", text: "Plain language, honest estimates, visible progress. No surprises, ever." },
  { title: "Own the outcome", text: "We measure ourselves on your results, not on hours delivered." },
  { title: "Always learning", text: "Weekly deep-dives, open-source time and conference budgets for every engineer." },
];

export const team = [
  { name: "Tharindu Perera", role: "Founder & CEO" },
  { name: "Ayesha Fernando", role: "Chief Technology Officer" },
  { name: "Marcus Lee", role: "Head of AI" },
  { name: "Nadia Haddad", role: "Head of Design" },
];

export const jobs = [
  { title: "Senior Full-Stack Engineer", team: "Engineering", location: "Colombo / Remote", type: "Full-time" },
  { title: "Machine Learning Engineer", team: "AI & Data", location: "Remote", type: "Full-time" },
  { title: "Staff Site Reliability Engineer", team: "Cloud", location: "Colombo", type: "Full-time" },
  { title: "Product Designer", team: "Design", location: "Remote", type: "Full-time" },
  { title: "Security Engineer", team: "Security", location: "Colombo / Remote", type: "Full-time" },
];

export const perks = [
  { title: "Remote-flexible", text: "Work from our Colombo studio or anywhere in the world." },
  { title: "Growth budget", text: "Annual learning allowance, conferences and certifications covered." },
  { title: "Health & wellbeing", text: "Comprehensive medical cover for you and your family." },
  { title: "Equity participation", text: "Everyone shares in the company's long-term success." },
];

export const posts = [
  { tag: "AI", title: "Shipping LLM features without losing sleep", date: "Nov 18, 2026", read: "7 min" },
  { tag: "Engineering", title: "Zero-downtime migrations: our field guide", date: "Oct 30, 2026", read: "9 min" },
  { tag: "Security", title: "Threat modelling in a single afternoon", date: "Oct 02, 2026", read: "6 min" },
];
