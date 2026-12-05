export const BASEEC_LINKS = {
  contact: "/contact",
  kitchen: "/kitchen",
  email: "mailto:baseecbase@gmail.com",
  emailDisplay: "baseecbase@gmail.com",
  work: "#work",
  services: "#services",
  studio: "#studio",
  pricing: "#pricing",
  faq: "#faq",
};

export const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const STACK_CAPABILITIES = [
  "Next.js",
  "React Native",
  "Web GIS",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "Motion UI",
  "Data Pipelines",
  "Operations Dashboards",
  "Design Systems",
];

export const DEFAULT_CHALLENGES = [
  {
    title: "Tools stay disconnected.",
    description:
      "Teams juggle spreadsheets, chat threads, and manual reports without a shared source of truth.",
    image: "/assets/exploration/how-it-works/overspending-background.webp",
  },
  {
    title: "Data arrives too late.",
    description:
      "Scattered records and uncleaned exports slow down regional and operational decisions when timing matters.",
    image: "/assets/exploration/how-it-works/receipt-chaos-background.webp",
  },
  {
    title: "Roadmaps lose momentum.",
    description:
      "Without clear sprint milestones and ownership, product launches slip quarter after quarter.",
    image: "/assets/exploration/how-it-works/goal-planning-background.webp",
  },
  {
    title: "Interfaces feel clunky.",
    description:
      "Unclear navigation and inconsistent UI force teams to spend time learning the tool instead of working.",
    image: "/assets/exploration/how-it-works/financial-stress-background.webp",
  },
  {
    title: "Manual handoffs pile up.",
    description:
      "Repetitive data entry, legacy scripts, and brittle integrations quietly drain hours every week.",
    image: "/assets/exploration/how-it-works/spending-wallet-background.webp",
  },
  {
    title: "Visibility stays fragmented.",
    description:
      "Inventory, supply flow, and district-level data live in silos instead of one calm operational view.",
    image: "/assets/exploration/how-it-works/card-payment-background.webp",
  },
];

export const DELIVERY_FEED_STATES = [
  {
    badge: "Active",
    items: [
      { project: "Web GIS Commodity", status: "District Map" },
      { project: "Commodity System", status: "Inventory Flow" },
      { project: "Motion System", status: "UI Kit" },
    ],
  },
  {
    badge: "Synced",
    items: [
      { project: "Commodity System", status: "Live Metrics" },
      { project: "Web GIS Commodity", status: "GeoJSON Ready" },
      { project: "Kitchen CMS", status: "Published" },
    ],
  },
];

export const SPRINT_MILESTONES = [
  { title: "Scope & architecture", target: "Week 1", pct: 100 },
  { title: "Interface & motion", target: "Week 2", pct: 72 },
  { title: "Production & data", target: "Launch", pct: 45 },
];

export const OPERATIONS_ACCOUNTS = [
  { label: "Web GIS Commodity", sub: "District Coverage", metric: "100% Synced" },
  { label: "Commodity System", sub: "Inventory Flow", metric: "Real-time" },
];

export const ORBIT_PILLARS = ["Web", "Mobile", "GIS", "Motion"];

export const DEFAULT_PROJECTS = [
  {
    title: "Web GIS Commodity",
    type: "Public Data Product",
    detail: "Commodity intelligence platform for district-level decision making.",
    image: "/img/Project-1.png",
  },
  {
    title: "Commodity System",
    type: "Internal Operations",
    detail: "Supply, inventory, and operational flow tracking in one dashboard.",
    image: "/img/Project-2.png",
  },
  {
    title: "Baseec Studio Showcase",
    type: "Interface & Product Design",
    detail: "Design systems, interactive prototypes, and motion direction crafted for clarity.",
    image: "/img/Project-3.png",
  },
];

export const DEFAULT_SERVICES = [
  {
    title: "Software Engineering",
    subtitle: "Web, mobile & internal tools",
    description:
      "Web and mobile products, internal tools, and operational dashboards built for real-world workflows.",
    image: "/assets/exploration/bento/money-command-center.webp",
  },
  {
    title: "Interface & Motion Design",
    subtitle: "UI systems & creative direction",
    description:
      "Interfaces, design systems, and purposeful motion that help people find their way quickly.",
    image: "/assets/exploration/bento/intelligence-container.webp",
  },
  {
    title: "Data & Web GIS",
    subtitle: "Maps, pipelines & decisions",
    description:
      "District-level spatial maps, data pipelines, and tools that turn raw records into clear decisions.",
    image: "/assets/exploration/bento/spaces-that-stay-clear.webp",
  },
  {
    title: "Tech Support & Optimization",
    subtitle: "Setup, speed & reliability",
    description:
      "Practical software setup, performance tuning, and hardware-related support to keep teams moving.",
    image: "/assets/exploration/bento/signals-you-can-act-on.webp",
  },
];

export const BENTO_PROMPTS = [
  "Build a district-level Web GIS commodity platform",
  "Design an internal inventory and supply dashboard",
  "Ship an MVP build sprint with clear scope",
];

export const PIPELINE_BREAKDOWN = [
  {
    area: "Software",
    scope: "Web, mobile & internal tools",
    track: "Build Sprint",
    width: "88%",
  },
  {
    area: "Design",
    scope: "Product UI & motion direction",
    track: "Design & Motion",
    width: "68%",
  },
  {
    area: "Data",
    scope: "Maps, pipelines & analytics",
    track: "Data Systems",
    width: "54%",
  },
];

export const DELIVERY_STEPS = [
  {
    num: "01",
    title: "Share what you're building",
    description:
      "Send the idea, operational bottleneck, or existing product via Contact or WhatsApp.",
  },
  {
    num: "02",
    title: "Align on scope & sprint",
    description:
      "Choose a focused Build Sprint, Design & Motion package, or Tech Support track.",
  },
  {
    num: "03",
    title: "Ship & manage effortlessly",
    description:
      "Launch clean software, clear dashboards, and editable Kitchen CMS content.",
  },
];

export const DEFAULT_METRICS = [
  {
    title: "Rapid MVP scoping and sprint kickoff with clear milestones.",
    prefix: "<",
    value: "2",
    suffix: " wk",
  },
  {
    title: "Core studio disciplines combined: software, design, and data.",
    prefix: "",
    value: "3",
    suffix: " pillars",
  },
  {
    title: "Direct collaboration with the builders—no agency handoff layers.",
    prefix: "",
    value: "1",
    suffix: " studio",
  },
  {
    title: "Unnecessary complexity or bloated retainers in our process.",
    prefix: "",
    value: "0",
    suffix: " bloat",
  },
];

export const DEFAULT_PLANS = [
  {
    title: "Build Sprint",
    description: "For teams needing fast MVP execution with clear scope.",
    range: "IDR 1.000k – 10.000k",
    highlight: false,
    timeline: "1–2 weeks",
    deliverables: "MVP web or mobile app",
    directAccess: "✓",
    dataSystems: "✓",
    cmsIncluded: "Included",
    support: "14-day handoff",
  },
  {
    title: "Design and Motion",
    description: "For product UI, motion direction, and campaign creative assets.",
    range: "IDR 100k – 1.000k",
    highlight: true,
    timeline: "3–7 days",
    deliverables: "UI system & motion assets",
    directAccess: "✓",
    dataSystems: "Visuals & charts",
    cmsIncluded: "Asset & Figma kit",
    support: "2 revision rounds",
  },
  {
    title: "Tech Support",
    description: "For software setup, optimization, and hardware-related support.",
    range: "IDR 50k – 500k",
    highlight: false,
    timeline: "Same day – 48h",
    deliverables: "Setup & speed tuning",
    directAccess: "✓",
    dataSystems: "Diagnostics",
    cmsIncluded: "Live maintenance",
    support: "On-demand",
  },
];

export const PLAN_COMPARISON_SPECS = [
  { key: "timeline", label: "Delivery timeline", fallback: "Scoped per sprint" },
  { key: "deliverables", label: "Core deliverables", fallback: "Custom scope" },
  { key: "directAccess", label: "Direct builder access", fallback: "✓" },
  { key: "dataSystems", label: "Data & Web GIS support", fallback: "Available" },
  { key: "cmsIncluded", label: "Kitchen CMS & handoff", fallback: "Included" },
  { key: "support", label: "Post-delivery support", fallback: "Included" },
];

export const DEFAULT_TEAM = [
  {
    name: "Ahmad Rifa'i",
    role: "Mobile Developer and Animator",
    image: "/img/1.png",
    bio: "Builds cross-platform mobile experiences and purposeful product motion that feel responsive and clear.",
    whatsapp: "6287777555336",
  },
  {
    name: "Khusnul Hisyam",
    role: "Web Developer and Designer",
    image: "/img/2.png",
    bio: "Designs crisp web interfaces, brand systems, and accessible frontends from concept to production.",
    whatsapp: "628558711886",
  },
  {
    name: "Sultan Atha Naufal",
    role: "Web Developer and Data Engineer",
    image: "/img/3.png",
    bio: "Architects full-stack web applications, spatial maps, and data pipelines that turn records into decisions.",
    whatsapp: "6283815743382",
  },
];

export const PRINCIPLES_CARDS = [
  {
    id: "scope",
    title: "Clear scope from day one",
    description:
      "Every build sprint starts with concrete deliverables, timelines, and transparent IDR ranges.",
  },
  {
    id: "craft",
    title: "Interface & motion craft",
    description:
      "Interfaces and transitions designed so users understand where they are without guesswork.",
  },
  {
    id: "data",
    title: "Decision-ready data",
    description:
      "From district-level Web GIS maps to internal inventory dashboards, records stay structured and usable.",
  },
  {
    id: "performance",
    title: "Fast, accessible engineering",
    description:
      "Built on modern web standards with semantic HTML, keyboard navigation, and lean bundles.",
  },
  {
    id: "cms",
    title: "Live control with Kitchen CMS",
    description:
      "Publish projects, team updates, pricing plans, services, metrics, and FAQs anytime via /kitchen.",
  },
  {
    id: "ownership",
    title: "Full codebase & data ownership",
    description:
      "You own your repository, database, and creative assets without vendor lock-in.",
  },
];

export const DEFAULT_FAQS = [
  {
    question: "What kind of projects does Baseec Tech build?",
    answer:
      "We build custom web and mobile applications, internal operations dashboards, Web GIS commodity and spatial platforms, product UI/motion assets, and provide practical tech support.",
  },
  {
    question: "How does pricing work for a new project?",
    answer:
      "We offer three clear tracks: Build Sprint (IDR 1.000k – 10.000k) for MVP execution, Design and Motion (IDR 100k – 1.000k) for UI and creative assets, and Tech Support (IDR 50k – 500k) for setup and optimization.",
  },
  {
    question: "Can we update landing page content ourselves?",
    answer:
      "Yes. Everything from Projects, Team Members, and Pricing Plans to Challenges, Services, Metrics, and FAQs can be edited live inside Baseec Kitchen (/kitchen) and saved to the content store.",
  },
  {
    question: "How do we start a conversation with the studio?",
    answer:
      "Visit the Contact page to send us an email at baseecbase@gmail.com or message Ahmad Rifa'i, Khusnul Hisyam, or Sultan Atha Naufal directly on WhatsApp.",
  },
];
