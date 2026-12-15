export const initialProfile = {
  name: "Pankaj Wani",
  role: "Senior App Developer",
  subtitle: "Android, React Native & AI-Accelerated Mobile App Development",
  city: "Nashik, India",
  timezone: "Asia/Kolkata",
  email: "wani.pankaj227@gmail.com",
  phone: "+91 8600129412",
  linkedinUrl: "https://www.linkedin.com/in/pankaj-wani-90524433",
  freelanceAvailable: true,
  freelanceHeadline: "Available for Freelance: AI-Accelerated Mobile App Builds (iOS & Android)",
  bio: "Senior Mobile App Architect & Team Leader with 14+ years of experience shipping 40+ Android and React Native apps. Combining deep native architecture with AI-driven development workflows to build, modernize, and launch production-ready iOS & Android applications faster—available for freelance MVPs, AI feature integration, and end-to-end builds.",
 avatarUrl: `${import.meta.env.BASE_URL}profile.jpeg`,
  stats: [
    { label: "Years Experience", value: "14+" },
    { label: "Apps Shipped", value: "40+" },
    { label: "Native Android", value: "8+ Yrs" },
    { label: "React Native", value: "6+ Yrs" },
  ],
};

export const aboutData = {
  approachLabel: "My Approach",
  approachPrefix: "Thoughtful engineering. Clear communication.",
  approachHighlight: "Mobile experiences that work in the real world.",
  primaryLine: "Developer by craft.",
  secondaryLine: "Problem solver by nature.",
  heading: "I turn ideas and business requirements into practical mobile experiences.",
  paragraphs: [
    "My work centres on React Native and Native Android development for Android and iOS. I enjoy solving complex mobile challenges, integrating APIs, improving existing applications and taking features from development through release.",
    "I value maintainable code, dependable user experiences and collaboration that keeps projects moving forward.",
    "I combine 14+ years of mobile engineering discipline with AI-accelerated development workflows—turning product ideas into tested, store-ready Android and React Native apps in a fraction of traditional timelines, without sacrificing clean architecture or maintainability."
  ],
  ctaLabel: "Let's work together",
  education: "MSc Computer Science · Pune University",
  highlights: [
    "14+ years building & shipping 40+ Android and React Native apps",
    "Team Leader at Techlogic Consulting & independent freelance architect",
    "AI-driven prototyping, clean offline-first builds",
    "End-to-end delivery from architecture specs to Play Store & App Store release",
  ],
  pillars: [
    {
      num: "01",
      title: "Reliable delivery",
      desc: "Careful implementation and testing.",
    },
    {
      num: "02",
      title: "Practical thinking",
      desc: "Technology that solves real needs.",
    },
    {
      num: "03",
      title: "Continuous learning",
      desc: "Always improving the craft.",
    },
  ],
};



export const projectsData = [
  {
    id: "scholarpulse",
    aliasTitle: "ScholarPulse",
    category: "React Native",
    tagline: "Gamified student habit, goal-planning, and weekly points reward platform.",
    stack: ["React Native", "React Hooks", "REST APIs", "Push Notifications", "iOS & Android"],
    challenge:
      "Students struggled to stay consistent with weekly academic schedules and extracurricular goals without immediate positive reinforcement.",
    solution:
      "Built a cross-platform mobile experience enabling weekly planning, activity check-ins, automated point calculations, and milestone reward tracking.",
    impact: "Published on both Google Play Store and Apple App Store with high weekly check-in retention.",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    id: "opshub-unified",
    aliasTitle: "OpsHub Unified",
    category: "React Native",
    tagline: "All-in-one enterprise workflow, asset management, and team communication suite.",
    stack: ["React Native", "Axios", "SQLite", "Offline Sync", "Enterprise Auth"],
    challenge:
      "Distributed operations teams were losing productivity switching across fragmented tools for tasks, asset tracking, and internal messaging.",
    solution:
      "Engineered a unified mobile hub consolidating workflow approvals, asset inventories, task assignments, and real-time team communication.",
    impact: "Streamlined daily operational reporting into a single cost-effective cross-platform app.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "brandcart-retail",
    aliasTitle: "BrandCart Retail",
    category: "React Native",
    tagline: "Multi-brand DIY and retail e-commerce storefront with fast catalog discovery.",
    stack: ["React Native", "RESTful Web Services", "Payment Gateways", "Search & Filters"],
    challenge:
      "Retail shoppers needed a fast, mobile-native way to browse thousands of multi-brand SKUs and complete orders effortlessly.",
    solution:
      "Developed a responsive cross-platform shopping app synced with the web storefront, featuring instant search, brand filtering, and seamless checkout.",
    impact: "Expanded mobile conversion across Android and iOS shoppers in European retail markets.",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "fieldforce-crm",
    aliasTitle: "FieldForce CRM",
    category: "React Native",
    tagline: "Mobile CRM and field merchandising productivity suite synced with web enterprise tools.",
    stack: ["React Native", "Google Maps SDK", "REST APIs", "JSON", "Role-Based Access"],
    challenge:
      "Field merchandisers and sales reps needed real-time CRM visibility and route accountability while visiting client locations.",
    solution:
      "Built a companion mobile CRM connected to web-based enterprise modules for store audits, task execution, and performance analytics.",
    impact: "Improved field reporting turnaround and merchandising compliance across distributed teams.",
    accent: "from-violet-500 to-purple-600",
  },
  {
    id: "circlesphere",
    aliasTitle: "CircleSphere",
    category: "Native Android",
    tagline: "Interest-based social network with granular privacy, chat, and auto-renewable subscriptions.",
    stack: ["Android SDK", "Java", "FCM", "Google Play Billing", "SQLite"],
    challenge:
      "Users wanted a privacy-first social platform to organize photo timelines, groups, events, and real-time messaging without sacrificing control.",
    solution:
      "Architected a full-featured native Android social app with custom privacy controls, real-time chat, event invites, and yearly auto-renewable Google Billing.",
    impact: "Delivered smooth media timeline performance and recurring in-app subscription revenue.",
    accent: "from-pink-500 to-rose-600",
  },
  {
    id: "signcast-pos",
    aliasTitle: "SignCast POS",
    category: "Native Android",
    tagline: "24/7 cloud-to-POS digital signage and promotional content broadcasting system.",
    stack: ["Android SDK", "Java", "Kiosk Mode", "REST APIs", "Media Caching"],
    challenge:
      "Retail stores needed a reliable 24/7 way to push scheduled marketing campaigns from a central web dashboard onto Point-of-Sale Android displays.",
    solution:
      "Developed an autonomous Android display client with local media caching, remote playlist sync, and uninterrupted kiosk playback.",
    impact: "Enabled automated 24/7 in-store promotional broadcasting with minimal manual intervention.",
    accent: "from-cyan-500 to-sky-600",
  },
  {
    id: "vista360",
    aliasTitle: "Vista360",
    category: "Native Android",
    tagline: "DIY 360-degree real estate virtual tour creator and portal/social embedder.",
    stack: ["Android SDK", "Java", "360 Panorama Stitching", "Social APIs", "Web Embed"],
    challenge:
      "Real estate agents lacked an affordable, non-technical tool to capture and publish interactive 360-degree property walkthroughs.",
    solution:
      "Built an intuitive Android capture and tour-assembly app with one-click embedding for real estate portals, websites, and social media.",
    impact: "Empowered property agents to publish immersive digital tours without specialized hardware.",
    accent: "from-fuchsia-500 to-indigo-600",
  },
];

export const experienceData = [
  {
    period: "Jan 2026 — Present",
    role: "Senior App Developer & Team Leader",
    company: "Techlogic Consulting",
    location: "Nashik, India",
    current: true,
    highlights: [
      "Leading mobile application architecture, technical delivery, and engineering mentorship across cross-functional app teams.",
      "Integrating AI-driven development workflows to accelerate prototyping, code quality, and release cycles.",
      "Collaborating directly with stakeholders on product roadmaps, scalable system design, and client delivery.",
    ],
  },
  {
    period: "Aug 2018 — Dec 2025",
    role: "Senior Software Engineer & Team Leader",
    company: "Netwin Infosolutions Pvt. Ltd.",
    location: "Nashik, India",
    current: false,
    highlights: [
      "Anchored the mobility department across Android and React Native client engagements from concept to Play Store / App Store launch.",
      "Engineered security patches, reusable component libraries, and RESTful integrations while mentoring junior and mid-level developers.",
      "Authored technical specifications and partnered with global clients to boost app adoption and retention.",
    ],
  },
  {
    period: "Aug 2014 — Jul 2018",
    role: "Senior Software Engineer & Team Lead",
    company: "Webwing Technologies",
    location: "Nashik, India",
    current: false,
    highlights: [
      "Led native Android application design, third-party SDK integrations (Google Maps, FCM, payment gateways), and release management.",
    ],
  },
  {
    period: "Dec 2013 — Aug 2014",
    role: "Senior Software Engineer (Android)",
    company: "ClearCom Global",
    location: "Mumbai, India",
    current: false,
    highlights: [
      "Developed high-reliability Android mobile solutions and REST/JSON backend integrations for enterprise clients.",
    ],
  },
  {
    period: "Apr 2011 — Nov 2013",
    role: "Mobile Application Developer (Android)",
    company: "PMSTek",
    location: "Pune, India",
    current: false,
    highlights: [
      "Built foundational native Android applications using Android SDK, Java, and SQLite.",
    ],
  },
];

export const skillsData = [
  {
    category: "AI-Driven App Development",
    badge: "Modern Workflow",
    items: [
      "AI-Assisted Rapid Prototyping",
      // "LLM & AI API Integration",
      "Prompt-Driven Code Generation & Refactoring",
      // "Automated Testing & AI QA Workflows",
      // "Intelligent In-App Search & Recommendations",
    ],
  },
  {
    category: "Cross-Platform & Native Mobile",
    badge: "Core Stack",
    items: [
      "React Native (iOS & Android)",
      "React Hooks & Component Architecture",
      "Native Android SDK & Android Studio",
      "Java & JavaScript (ES6+)",
      "SQLite, ORMLite & Offline-First Storage",
    ],
  },
  {
    category: "APIs, Payments & Cloud Integrations",
    badge: "Ecosystem",
    items: [
      "RESTful Web Services, JSON, Axios & Fetch",
      "Firebase Cloud Messaging (FCM) & Google Maps",
      "Stripe, Razorpay, PayPal, PayTM & Google Billing",
      "Social SDKs & Auto-Renewable Subscriptions",
    ],
  },
  {
    category: "Leadership & Delivery",
    badge: "Execution",
    items: [
      "Mobile Team Leadership & Code Reviews",
      "Technical Specification & Architecture Design",
      "Git, GitHub, Bitbucket & Jira",
      "App Store & Google Play Store Deployment",
      "Client Consulting & Agile Sprint Delivery",
    ],
  },
];
