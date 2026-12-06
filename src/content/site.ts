/**
 * CHAKRAVYUH 2.0 — SINGLE SOURCE OF TRUTH (SITE CONTENT)
 * 
 * Rules:
 * 1. Put EVERY event fact, date, prize, link, phone, email, and sponsor here.
 * 2. Unverified values are clearly tagged with TODO_ prefixes so organizers
 *    can fill them easily without touching UI components.
 */

export interface TeamMember {
  name: string;
  role: string;
  department?: string;
  phone: string;
  photo: string;
  quote: string;
}

export interface GateStage {
  id: number;
  gateNumber: string;
  badge: string;
  title: string;
  datetime: string;
  timestamp: string; // ISO format
  description: string;
  icon: string;
  accentColor: string;
  status: 'live' | 'upcoming' | 'completed';
}

export interface TrackDomain {
  id: string;
  code: string;
  title: string;
  tagline: string;
  iconName: string;
  tags: string[];
}

export interface ProblemStatement {
  id: string;
  code: string;
  heading: string;
  spotlightHeading?: string;
  domain: string;
  astraCode: string;
  subtitle: string;
  brief: string;
  challengePrompts: string[];
  tags: string[];
  image: string;
  alt: string;
  driveLink: string;
  difficulty?: string;
  deliverable?: string;
}

export interface RuleItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Sponsor {
  name: string;
  tier: 'title' | 'gold' | 'silver' | 'partner';
  tagline?: string;
  logoUrl?: string;
  websiteUrl?: string;
}

export const SITE_CONFIG = {
  // Event Essentials
  EVENT_NAME: "CHAKRAVYUH 2.0",
  EVENT_EDITION: "2.0",
  TAGLINE: "Break The Chakravyuh",
  SUBTITLE: "National Level 24-Hour Hackathon",
  ORGANIZER: "GITA Autonomous College, Bhubaneswar",
  ACADEMIC_PARTNER: "In association with BPUT, Odisha",
  COLLEGE_FULL_NAME: "Gandhi Institute for Technological Advancement (GITA Autonomous College)",
  
  // Single Toggle: External Registration vs Built-in Multi-Step Form
  // Set to true to redirect to REGISTRATION_URL, false to show built-in multi-step modal
  USE_EXTERNAL_REGISTRATION: false,
  REGISTRATION_URL: "TODO_REGISTRATION_PORTAL_LINK_DEV_OR_UNSTOP", // e.g. "https://unstop.com/hackathons/chakravyuh-2"

  // Dates & Deadlines (Live Countdown Target)
  // Format: YYYY-MM-DDTHH:mm:ss+05:30
  REGISTRATION_START: "2026-12-15T10:00:00+05:30",
  REGISTRATION_DEADLINE: "2027-01-10T23:59:59+05:30",
  SHORTLIST_ANNOUNCEMENT: "2027-01-15T18:00:00+05:30",
  EVENT_START: "2027-02-16T09:00:00+05:30",
  EVENT_END: "2027-02-17T18:00:00+05:30",

  // Venue & Location
  VENUE: {
    NAME: "GITA Autonomous College Campus",
    HALL: "TODO_MAIN_AUDITORIUM_OR_CS_BLOCK_NAME",
    ADDRESS: "Badaraghunathpur, Madanpur, Bhubaneswar, Odisha 752054",
    GOOGLE_MAPS_EMBED_URL: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.184948834044!2d85.73373207593675!3d20.219958014766206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a861d8a25c61%3A0xc3d29dd5496d8011!2sGITA%20Autonomous%20College!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    GOOGLE_MAPS_LINK: "https://maps.app.goo.gl/gita-bhubaneswar",
  },

  // Key Event Metrics
  METRICS: {
    PRIZE_POOL_TOTAL: "₹1,00,000",
    PRIZE_POOL_DISPLAY: "₹1,00,000/-",
    FIRST_PRIZE: "TODO_FIRST_PRIZE_AMOUNT_E_G_75000",
    SECOND_PRIZE: "TODO_SECOND_PRIZE_AMOUNT_E_G_45000",
    THIRD_PRIZE: "TODO_THIRD_PRIZE_AMOUNT_E_G_25000",
    DURATION_HOURS: "24 Hours",
    EXPECTED_PARTICIPANTS: "500+",
    SHORTLISTED_TEAMS: "125 Teams",
    COLLEGES_REPRESENTED: "40+",
    TEAM_SIZE_MIN: 2,
    TEAM_SIZE_MAX: 4,
    REGISTRATION_FEE_SUBMISSION: "Free",
    HOSPITALITY_FEE_PER_MEMBER: "₹400", // Accommodation & Food for 24 hours for shortlisted finals
  },

  // Official Documents
  DOCUMENTS: {
    RULEBOOK_PDF_URL: "/rulebook.pdf", // Placeholder in public/rulebook.pdf
    SPONSORSHIP_BROCHURE_URL: "/sponsorship-brochure.pdf",
    BROCHURE_URL: "https://drive.google.com/drive/folders/1f4F0OjmPFtDey511NOAwlKqXQM6pqeGM?usp=drive_link",
    PS_DRIVE_FOLDER_URL: "https://drive.google.com/drive/folders/1yZ8N-chakravyuh2-ps-docs?usp=sharing",
  },

  // Socials & Communities
  COMMUNITIES: {
    WHATSAPP_NAME: "chakravyuh hackathon",
    WHATSAPP_JOIN_LINK: "https://chat.whatsapp.com/KAWnfgp14F66qYHyYuLUli",
    DISCORD_JOIN_LINK: "TODO_DISCORD_SERVER_INVITE_URL",
    INSTAGRAM_HANDLE: "chakravyuh_hackathon",
    INSTAGRAM_URL: "https://www.instagram.com/chakravyuh_hackathon/",
    LINKEDIN_HANDLE: "ai club gita",
    LINKEDIN_URL: "https://www.linkedin.com/company/ai-club-gita/",
    GITHUB_ORG_URL: "https://github.com/gita-chakravyuh",
  },

  // Contact Info
  CONTACT: {
    PRIMARY_PHONE: "+91 94370 12840",
    SECONDARY_PHONE: "+91 82491 55312",
    EMAIL: "chakravyuh@gita.edu.in",
    WAR_ROOM_HELP_DESK: "+91 79784 31029",
  },

  // Seven Gates of Kurukshetra
  TIMELINE_GATES: [
    {
      id: 1,
      gateNumber: "Gate I",
      badge: "Live Now",
      title: "Registration Opens",
      datetime: "01 DEC 2026 · 07:00 PM",
      timestamp: "2026-12-01T19:00:00+05:30",
      description: "Portal opens for squads of 3–5 warriors across India to submit team roster and track preference.",
      icon: "Calendar",
      accentColor: "#F2B84B", // Gold Highlight
      status: "live",
    },
    {
      id: 2,
      gateNumber: "Gate II",
      badge: "Deadline",
      title: "Registration Closes",
      datetime: "05 JAN 2026 · 11:59 PM",
      timestamp: "2026-01-05T23:59:59+05:30",
      description: "Final deadline to lock squad details and submit initial problem statement ideation deck.",
      icon: "Hourglass",
      accentColor: "#E8761E", // Saffron
      status: "upcoming",
    },
    {
      id: 3,
      gateNumber: "Gate III",
      badge: "Selection",
      title: "Shortlisting Team Announcement",
      datetime: "16 JAN 2026 · 06:00 PM",
      timestamp: "2026-01-16T18:00:00+05:30",
      description: "Top 125 teams chosen by the jury receive official Gate Passes to GITA Campus, Bhubaneswar.",
      icon: "CheckCircle",
      accentColor: "#4F74BE", // Krishna Blue
      status: "upcoming",
    },
    {
      id: 4,
      gateNumber: "Gate IV",
      badge: "Kickoff",
      title: "Final Hackathon",
      datetime: "16 FEB 2027 · 09:00 AM",
      timestamp: "2027-02-16T09:00:00+05:30",
      description: "Campus check-in, warrior badge issuance, inaugural conch, and 24-hour sprint commences.",
      icon: "Rocket",
      accentColor: "#F2B84B", // Gold Highlight
      status: "upcoming",
    },
    {
      id: 5,
      gateNumber: "Gate V",
      badge: "Checkpoint",
      title: "Mid Evaluation & Mentoring",
      datetime: "16 FEB 2027 · 08:00 PM",
      timestamp: "2027-02-16T20:00:00+05:30",
      description: "Architecture critique, progress checks, and deep mentorship with leading industry architects.",
      icon: "Users",
      accentColor: "#3E8E5A", // Peacock Green
      status: "upcoming",
    },
    {
      id: 6,
      gateNumber: "Gate VI",
      badge: "Day 2",
      title: "Final Pitch & Demonstration",
      datetime: "17 FEB 2027 · 02:00 PM",
      timestamp: "2027-02-17T14:00:00+05:30",
      description: "Live working product demos before the national jury and venture scouts.",
      icon: "Gavel",
      accentColor: "#E8761E", // Saffron
      status: "upcoming",
    },
    {
      id: 7,
      gateNumber: "Gate VII",
      badge: "Grand Finale",
      title: "Prize Distribution & Conclave",
      datetime: "17 FEB 2027 · 05:30 PM",
      timestamp: "2027-02-17T17:30:00+05:30",
      description: "Champions crowned, trophies consecrated, and ₹1,00,000 prize pool handed to victors.",
      icon: "Trophy",
      accentColor: "#F2B84B", // Gold Highlight
      status: "upcoming",
    },
  ] as GateStage[],

  // Hackathon Tracks (Astra Themes)
  TRACKS: [
    {
      id: "ai-ml",
      code: "Astra 01",
      title: "AI & Machine Learning",
      tagline: "Applied GenAI, Computer Vision, and Autonomous AI Agents.",
      iconName: "BrainCircuit",
      tags: ["GenAI", "Vision", "Agents"],
    },
    {
      id: "web3-trust",
      code: "Astra 02",
      title: "Web3 & Digital Trust",
      tagline: "Decentralized identity, DeFi rails, and verifiable credentials.",
      iconName: "ShieldCheck",
      tags: ["DeFi", "Identity", "Zero-Knowledge"],
    },
    {
      id: "fintech",
      code: "Astra 03",
      title: "FinTech & Payments",
      tagline: "UPI-scale transaction engines, fraud defense, and financial inclusion.",
      iconName: "Landmark",
      tags: ["Payments", "Security", "Credit Rails"],
    },
    {
      id: "healthtech",
      code: "Astra 04",
      title: "HealthTech & Diagnostics",
      tagline: "Rural telemedicine, AI triage, and low-cost diagnostic systems.",
      iconName: "HeartPulse",
      tags: ["Triage", "MedTech", "ABDM"],
    },
    {
      id: "open-innovation",
      code: "Astra 05",
      title: "Open Innovation & Smart Odisha",
      tagline: "AgriTech, IoT systems, clean energy, and smart governance.",
      iconName: "Globe",
      tags: ["AgriTech", "IoT", "Sustainability"],
    },
  ] as TrackDomain[],

  // Problem Statements (PS) with Dedicated Drive Links & Sticky Scroll Details
  PROBLEM_STATEMENTS: [
    {
      id: "ps-01",
      code: "PS 01",
      heading: "AI-Powered Predictive Infrastructure Digital Twin",
      spotlightHeading: "Intelligent Infrastructure Digital Twin",
      domain: "AI, Simulation & Digital Twin",
      astraCode: "Astra 01",
      subtitle: "Astra 01 · Predictive Infrastructure Resilience",
      brief: "Build an AI-powered digital twin of critical infrastructure that continuously monitors asset health, detects hidden anomalies, predicts potential failures, and simulates future scenarios to enable proactive maintenance and prevent critical failures.",
      challengePrompts: [
        "Real-time multi-sensor telemetry integration and digital twin state synchronization.",
        "AI-driven anomaly detection, fault diagnosis, and component health monitoring.",
        "Predictive failure analysis with degradation forecasting and Remaining Useful Life (RUL) estimation.",
        "What-if simulations for changing loads, environmental conditions, and component degradation.",
        "Intelligent maintenance recommendations with measurable prediction accuracy and risk assessment.",
      ],
      tags: ["Digital Twin", "Predictive AI", "Simulation"],
      image: "/assets/track_digital_twin.jpg",
      alt: "Engineer inspecting holographic digital twin telemetry of electrical power substation transformer",
      driveLink: "https://drive.google.com/file/d/1t-R1D3RYCgIhjp--ummZpXIgcvbKv5Dw/view?usp=sharing",
      difficulty: "Advanced",
      deliverable: "Working Digital Twin Prototype + Predictive AI Model + Simulation Dashboard",
    },
    {
      id: "ps-02",
      code: "PS 02",
      heading: "Autonomous Multi-Agent Emergency Response",
      spotlightHeading: "Smart Multi-Agent Emergency Response System",
      domain: "AI & Multi-Agent Systems",
      astraCode: "Astra 02",
      subtitle: "Intelligent Emergency Coordination",
      brief: "Build an AI-powered system where multiple emergency teams, such as ambulances, fire units, drones, and rescue teams, work together. The system should assign tasks, find the best routes, manage available resources, and change plans automatically when an emergency situation changes.",
      challengePrompts: [
        "Coordinate different emergency teams and handle multiple emergencies at the same time.",
        "Assign the right team to each emergency based on its location, skills, and urgency.",
        "Find the best routes and change them when roads are blocked or conditions change.",
        "Manage limited resources and avoid assigning the same team to multiple tasks.",
        "Automatically update plans when new emergencies occur or a team becomes unavailable.",
        "Show how the system improves response time and uses resources more effectively.",
      ],
      tags: ["Multi-Agent", "Routing AI", "Disaster Response"],
      image: "/assets/track_emergency_response.jpg",
      alt: "Autonomous drones, ambulances, and fire response units coordinated by AI telemetry grid over a city",
      driveLink: "https://drive.google.com/file/d/10pgM9YqqCwrSL5P-38uU5QeAU0iwD5Xx/view?usp=sharing",
      difficulty: "Advanced",
      deliverable: "Multi-Agent Dispatch Simulation + Dynamic Routing Engine + Live Command Dashboard",
    },
    {
      id: "ps-03",
      code: "PS 03",
      heading: "Project Trishul – GPS-Free Smart Navigation",
      spotlightHeading: "Project Trishul: Smart Navigation Without GPS",
      domain: "Smart Navigation & Robotics",
      astraCode: "Astra 03",
      subtitle: "Astra 03 · Tactical Dead Reckoning",
      brief: "Build a smart navigation system that can track the position and movement of soldiers, drones, or robots even when GPS signals are unavailable. Use cameras and motion sensors to help the system understand movement, maintain its location, and continue working in challenging conditions.",
      challengePrompts: [
        "Build a navigation system that works without depending on GPS signals.",
        "Use cameras and motion sensors to track movement and estimate the current position.",
        "Keep tracking smoothly during fast movements, sudden turns, and shaking.",
        "Make the system work when the camera is blocked or the surroundings are dark.",
        "Help the system recognize previously visited places and correct location errors.",
        "Support both a computer-based simulation and a smartphone application.",
      ],
      tags: ["SLAM", "Sensor Fusion", "GPS-Free Nav"],
      image: "/assets/track_trishul_nav.jpg",
      alt: "Tactical autonomous drone and ground robotics navigating rugged terrain using optical SLAM and motion sensors without GPS",
      driveLink: "https://drive.google.com/file/d/1RP1rIWgpBwlOIA2krK0f0eyApQ-Dv0k8/view?usp=sharing",
      difficulty: "Advanced",
      deliverable: "Visual-Inertial Navigation Prototype + Simulation & Mobile App Demo",
    },
    {
      id: "ps-04",
      code: "PS 04",
      heading: "Project Agnirakshak – Autonomous Fire Detection Robot",
      spotlightHeading: "Project Agnirakshak: Autonomous Fire Detection & Emergency Response",
      domain: "Robotics & Embedded Systems",
      astraCode: "Astra 04",
      subtitle: "Astra 04 · Smart Fire Safety & Disaster Prevention",
      brief: "Build a smart robot that can move around buildings, detect early signs of fire using different sensors, avoid obstacles, and send emergency alerts with the location of the danger. The goal is to identify fire hazards early and help keep people safe.",
      challengePrompts: [
        "Build a robot that can move independently and patrol different areas.",
        "Use smoke, temperature, and flame sensors to detect possible fire hazards.",
        "Detect obstacles and avoid collisions while moving.",
        "Identify the location of a possible fire and send emergency alerts automatically.",
        "Display sensor readings, hazard details, and robot location on a monitoring dashboard.",
        "Ensure reliable operation through proper sensor integration and fast emergency notifications.",
      ],
      tags: ["Fire Robotics", "Embedded Systems", "IoT Alerts"],
      image: "/assets/track_agnirakshak_robot.jpg",
      alt: "Autonomous firefighting and early fire detection robot scanning an indoor corridor with thermal and flame sensors",
      driveLink: "https://drive.google.com/file/d/1aFAXZx4q-zM8fADJYTy9LiZA2cOH3Dv7/view?usp=sharing",
      difficulty: "Intermediate",
      deliverable: "Autonomous Fire Patrol Robot + Sensor Alert Pipeline + Live Monitoring Dashboard",
    },
    {
      id: "ps-05",
      code: "PS 05",
      heading: "Project Urjarakshak – Smart Energy-Saving Streetlights",
      spotlightHeading: "Project Urjarakshak: Intelligent Energy-Saving Streetlight System",
      domain: "IoT & Smart Infrastructure",
      astraCode: "Astra 05",
      subtitle: "Astra 05 · Smart Lighting & Energy Conservation",
      brief: "Build a smart streetlight system that automatically adjusts lighting based on daylight and movement. The lights should turn OFF during the day, increase brightness when people or vehicles are nearby, and reduce brightness when roads are empty. The goal is to save electricity while keeping roads safe and well-lit.",
      challengePrompts: [
        "Use light sensors to automatically turn streetlights ON at night and OFF during the day.",
        "Detect pedestrians and vehicles using motion sensors.",
        "Increase light brightness when movement is detected and reduce it when the road is empty.",
        "Connect multiple streetlights to provide better lighting across different road sections.",
        "Measure electricity usage and compare energy savings with normal streetlights.",
        "Build a reliable, low-cost system using sensors and microcontrollers.",
      ],
      tags: ["Smart Lighting", "IoT Sensors", "Energy Saving"],
      image: "/assets/track_urjarakshak_lights.jpg",
      alt: "Smart adaptive LED streetlights brightening automatically around moving vehicles and pedestrians at twilight",
      driveLink: "https://drive.google.com/file/d/1ghBrHEi8_4GcMRmQRDoGiWhXL280-y3L/view?usp=sharing",
      difficulty: "Open / High Impact",
      deliverable: "Microcontroller Sensor Prototype + Mesh Lighting Controller + Energy Savings Analytics",
    },
  ] as ProblemStatement[],

  // Rules of the Battlefield (Niyam)
  RULES: [
    {
      id: "rule-1",
      number: "NIYAM 01",
      category: "Squads",
      title: "Team Size & Eligibility",
      description: "Teams must consist of 3 to 5 students. No compulsory girls participant. Open for all college students across India. Inter-college teams and multidisciplinary branches are warmly encouraged.",
    },
    {
      id: "rule-2",
      number: "NIYAM 02",
      category: "Integrity",
      title: "Original Code & GitHub Push",
      description: "All project code must be authored during the 24-hour sprint. Repositories must be initialized on kickoff morning and committed continuously to public or jury-accessible GitHub repos.",
    },
    {
      id: "rule-3",
      number: "NIYAM 03",
      category: "Arsenal",
      title: "Tech Stack & Hardware Kit",
      description: "Any open-source library, cloud service, or hardware toolkit is permitted. Teams should bring laptops, chargers, extension boards, and official college photo IDs.",
    },
    {
      id: "rule-4",
      number: "NIYAM 04",
      category: "Conduct",
      title: "Sportsmanship & Fair Play",
      description: "Strict zero-tolerance policy against plagiarism, pre-built proprietary software, harassment, or unethical conduct. Jury decisions on gate clearance are definitive and binding.",
    },
  ] as RuleItem[],

  // Judging Weights
  JUDGING_CRITERIA: [
    { title: "Innovation & Originality", weight: 30, color: "bg-saffron" },
    { title: "Technical Depth & Execution", weight: 30, color: "bg-bronze-brown" },
    { title: "Real-World Impact & Feasibility", weight: 25, color: "bg-krishna-blue" },
    { title: "Presentation & Live Demo", weight: 15, color: "bg-gold-rich" },
  ],

  // Frequently Asked Questions
  FAQS: [
    {
      id: "faq-1",
      question: "Who can participate in CHAKRAVYUH 2.0?",
      answer: "CHAKRAVYUH 2.0 is open to all college students across India, irrespective of their academic department, branch, or field of study.",
    },
    {
      id: "faq-2",
      question: "What is the minimum and maximum team size?",
      answer: "Each team must consist of a minimum of 3 and a maximum of 5 members.",
    },
    {
      id: "faq-3",
      question: "Can students from different academic branches participate together?",
      answer: "Yes! Students from different academic branches, departments, and disciplines can form a team and participate together.",
    },
    {
      id: "faq-4",
      question: "Is individual participation allowed?",
      answer: "No. Individual participation is not permitted. All participants must register as a team of 3–5 members.",
    },
    {
      id: "faq-5",
      question: "Can we work on our own project idea instead of the given problem statements?",
      answer: "No. Participants must select and work on one of the problem statements provided by the CHAKRAVYUH 2.0 organizing team.",
    },
    {
      id: "faq-6",
      question: "Can we use open-source frameworks, APIs, and AI tools?",
      answer: "Yes! Participants are free to use open-source frameworks, cloud APIs, AI tools, and other development resources to build their solutions.",
    },
    {
      id: "faq-7",
      question: "Will the hackathon be conducted offline or online?",
      answer: "CHAKRAVYUH 2.0 will be conducted entirely offline at GITA Autonomous College, Bhubaneswar, Odisha. All participating teams are required to be physically present at the venue.",
    },
    {
      id: "faq-8",
      question: "Is there an entry fee to apply for CHAKRAVYUH 2.0?",
      answer: "No, initial online registration and idea submission are 100% free. Only the top 125 teams selected for the on-campus round pay a nominal ₹400 per person fee, which fully covers accommodation, meals, drinks, high-speed WiFi, and 24-hour campus facilities.",
    },
    {
      id: "faq-9",
      question: "Will participation certificates and goodies be provided?",
      answer: "Every participant attending the physical hackathon receives an official BPUT-recognized certificate of participation, Chakravyuh 2.0 t-shirt, stickers, and partner swags.",
    },
  ] as FAQItem[],

  // Sponsors & Partners
  SPONSORS: {
    TITLE: {
      name: "Premier Title Partner",
      slotStatus: "Slot Open",
      tagline: "Empowering National Innovation & Student Builders",
      cta: "Become Title Sponsor",
    },
    GOLD: [
      { name: "Odisha Cloud Collective", tier: "gold", tagline: "Cloud Infrastructure Partner" },
      { name: "Kalinga DevWorks", tier: "gold", tagline: "Developer Tools Partner" },
    ],
    COMMUNITY: [
      { name: "BPUT Innovation Cell", tier: "partner", tagline: "University Ecosystem Partner" },
      { name: "TODO_COMMUNITY_PARTNER_2", tier: "partner", tagline: "Tech Community Partner" },
    ],
  },

  // Organizing Team & Commanders
  TEAM: [
    {
      name: "Prof. D. Mohanty",
      role: "Faculty Convener",
      department: "Dept. of Computer Science & Engineering",
      phone: "+91 94370 12840",
      photo: "/team/coordinator_faculty.jpg",
      quote: "Guiding student builders from classroom theory to national-scale impact.",
    },
    {
      name: "Ananya Pattnaik",
      role: "Lead Student Coordinator",
      department: "Organizing Committee",
      phone: "+91 82491 55312",
      photo: "/team/coordinator_lead_1.jpg",
      quote: "Every gate is an invitation to pierce complacency and ship something unforgettable.",
    },
    {
      name: "Subham Tripathy",
      role: "Operations & Alliances",
      department: "Hospitality & Logistics",
      phone: "+91 79784 31029",
      photo: "/team/coordinator_lead_2.jpg",
      quote: "24 hours of seamless campus hospitality, mentorship, and uninterrupted building.",
    },
    {
      name: "Rohan Behera",
      role: "Technical & Design Lead",
      department: "Platform & Judging Systems",
      phone: "+91 90402 67118",
      photo: "/team/coordinator_tech.jpg",
      quote: "Built by developers who care about visual elegance and engineering craft in equal measure.",
    },
  ] as TeamMember[],
};
