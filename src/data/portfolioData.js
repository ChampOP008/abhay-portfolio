export const PROFILE = {
  name: 'Abhay Dinesh Naik',
  shortName: 'Abhay Naik',
  initials: 'AN',
  handle: 'ChampOP008',
  greetings: [
    'Namaste',
    'Hello',
    'Namaskar',
    'Hola',
    'Bonjour',
    'Konnichiwa',
    'Ciao',
    'Hallo',
  ],
  sysTag: 'cloud.sys // v2.6',
  badgeId: 'ID: AN-2026-CLD',
  badgeRole: 'AWS CLOUD ENGINEER',
  avatarUrl: '/avatar.jpg',
  roles: [
    'AWS Cloud Engineer & Cloud Analyst',
    'Full-Stack & Spring Boot Developer',
    'Flutter & React App Builder',
  ],
  location: 'Goregaon, Mumbai - 400104',
  email: 'nabhay858@gmail.com',
  phone: '+91 9137124665',
  summary:
    'AWS Certified Solutions Architect – Associate & AI Practitioner with 1 year of production Cloud Analyst experience at SM Networks & Solutions, currently pursuing an MCA at VIVA Institute of Technology. Focused on building scalable AWS workloads, Python & TypeScript cybersecurity tools, React applications, and Java/Spring Boot services backed by Fortinet FCA & NSE 3 credentials.',
  availability: 'AVAILABLE FOR WORK',
  resumeUrl: '/Abhay_Dinesh_Naik_Resume.pdf',
  resumeFileName: 'Abhay_Dinesh_Naik_Resume.pdf',
  socials: {
    github: 'https://github.com/ChampOP008',
    linkedin: 'https://www.linkedin.com/in/abhay-naik-33a544283/',
    credly: 'https://www.credly.com/users/abhay-naik.ce8ea9d6/badges/credly',
  },
};

export const ABOUT_BIO = {
  eyebrow: 'ABOUT',
  heading: 'A bit about me.',
  leadDropCap: 'I',
  paragraphOneAfterDropCap:
    '’m an AWS Cloud Engineer and Cloud Analyst with one year of industry experience monitoring cloud workloads, troubleshooting network issues, and keeping production environments reliable. Certified as an AWS Solutions Architect – Associate and AWS Certified AI Practitioner, I focus on bridging resilient cloud architecture with clean software engineering.',
  paragraphTwo:
    'Currently pursuing my MCA at VIVA Institute of Technology, I build full-stack web and mobile applications using Java, Spring Boot, Python, React.js, Flutter, and Firebase. Beyond core coursework, I enjoy building practical tools across API security, AWS FinOps, and applied AI/ML—backed by Fortinet NSE and Forage cybersecurity credentials.',
  highlights: [
    { label: 'Primary Focus', value: 'AWS Cloud · Full-Stack · AppSec' },
    { label: 'Core Certs', value: 'AWS SAA · AI Practitioner · Fortinet NSE' },
    { label: 'Current Track', value: 'MCA @ VIVA Institute (2025–Present)' },
    { label: 'Based In', value: 'Goregaon, Mumbai, India' },
  ],
};

export const HERO_METRICS = [
  { label: 'Cloud Experience', value: '1+ Year', detail: 'SM Networks & Solutions' },
  { label: 'Multi-Cloud', value: 'AWS · Azure · GCP', detail: 'Workloads & Monitoring' },
  { label: 'Current Degree', value: 'MCA (2025–Now)', detail: 'VIVA Institute of Technology' },
];

export const EXPERIENCE = [
  {
    id: 'sm-networks',
    role: 'Cloud Analyst',
    company: 'SM Networks & Solutions Pvt. Ltd.',
    period: 'March 2024 – Feb 2025',
    duration: '1 Year',
    location: 'Mumbai, India',
    highlights: [
      {
        title: 'Infrastructure & Troubleshooting',
        description:
          'Monitored cloud workloads and network environments, diagnosing operational and connectivity issues to maintain high system reliability and meet delivery timelines.',
        metric: 'System Reliability',
      },
      {
        title: 'Requirement Analysis & Coordination',
        description:
          'Collaborated with engineering teams and stakeholders to gather technical requirements, track project milestones, and ensure smooth end-to-end solution delivery.',
        metric: 'Cross-Team Delivery',
      },
      {
        title: 'Process Optimization',
        description:
          'Identified recurring operational bottlenecks and implemented workflow improvements that increased team efficiency and reduced deployment delays.',
        metric: 'Faster Deployments',
      },
    ],
    tags: ['AWS Cloud', 'Network Monitoring', 'Incident Triage', 'Workflow Optimization', 'Linux'],
  },
];

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'cloud', label: 'Cloud & Security' },
  { id: 'frontend', label: 'Frontend & Mobile' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'tools', label: 'Tools & Soft Skills' },
];

export const SKILLS = [
  // Cloud & Security
  { name: 'AWS', category: 'cloud', level: 'Core', tag: 'Cloud Platform', usage: 'SM Networks · CloudPulse AWS · Solutions Architect Associate' },
  { name: 'Microsoft Azure', category: 'cloud', level: 'Working', tag: 'Cloud Platform', usage: 'Multi-cloud infrastructure & workload familiarity' },
  { name: 'Google Cloud (GCP)', category: 'cloud', level: 'Working', tag: 'Cloud Platform', usage: 'Multi-cloud compute & service environments' },
  { name: 'Linux', category: 'cloud', level: 'Core', tag: 'OS & Servers', usage: 'Server diagnostics, shell troubleshooting & monitoring' },
  { name: 'Wireshark', category: 'cloud', level: 'Proficient', tag: 'Network Analysis', usage: 'Packet inspection & network connectivity triage' },

  // Frontend & Mobile
  { name: 'Flutter', category: 'frontend', level: 'Core', tag: 'Cross-Platform', usage: 'Car Parking App · Responsive cross-platform mobile UI' },
  { name: 'Dart', category: 'frontend', level: 'Core', tag: 'Mobile Language', usage: 'Car Parking App state & mobile business logic' },
  { name: 'React.js', category: 'frontend', level: 'Core', tag: 'Web UI', usage: 'Movie Ticket Booking · API Sentinel · CloudPulse · NeuraScan ML' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Core', tag: 'Styling', usage: 'Responsive design systems & dark-mode interfaces' },
  { name: 'JavaScript', category: 'frontend', level: 'Core', tag: 'Language', usage: 'Client-side ML math, HAR parsing & interactive web apps' },
  { name: 'HTML5 & CSS3', category: 'frontend', level: 'Core', tag: 'Web Fundamentals', usage: 'Car Selling Management System & semantic layouts' },

  // Backend & Databases
  { name: 'Java & Spring Boot', category: 'backend', level: 'Core', tag: 'Backend APIs', usage: 'Enterprise backend services & MCA coursework' },
  { name: 'Python', category: 'backend', level: 'Proficient', tag: 'Scripting & Backend', usage: 'Automation scripting, data workflows & backend logic' },
  { name: 'Node.js & Express.js', category: 'backend', level: 'Proficient', tag: 'Runtime & API', usage: 'Movie Ticket Booking System backend services' },
  { name: 'Firebase & Realtime DB', category: 'backend', level: 'Core', tag: 'BaaS & Auth', usage: 'Car Parking App & Movie Ticket Booking auth + live sync' },
  { name: 'MySQL', category: 'backend', level: 'Core', tag: 'Relational DB', usage: 'Car Selling Management System inventory schemas' },
  { name: 'MongoDB', category: 'backend', level: 'Proficient', tag: 'NoSQL DB', usage: 'Document data modeling & flexible app storage' },

  // Tools & Soft Skills
  { name: 'Git & GitHub', category: 'tools', level: 'Core', tag: 'Version Control', usage: 'Source control & repository management (@ChampOP008)' },
  { name: 'Postman', category: 'tools', level: 'Core', tag: 'API Testing', usage: 'REST endpoint validation & payload inspection' },
  { name: 'VS Code', category: 'tools', level: 'Core', tag: 'IDE', usage: 'Primary development & debugging workspace' },
  { name: 'Analytical Thinking', category: 'tools', level: 'Strength', tag: 'Soft Skill', usage: 'Diagnosing recurring cloud & operational bottlenecks' },
  { name: 'Problem Solving', category: 'tools', level: 'Strength', tag: 'Soft Skill', usage: 'Root-cause incident resolution & workflow fixes' },
  { name: 'Team Collaboration', category: 'tools', level: 'Strength', tag: 'Soft Skill', usage: 'Cross-functional engineering & stakeholder coordination' },
];

export const FEATURED_PROJECTS = [
  {
    id: 'cyberguard-soc',
    title: 'CyberGuard SOC',
    subtitle: '5-in-1 Enterprise Threat Intelligence & AppSec Platform',
    category: 'Cybersecurity · SOC',
    group: 'cybersecurity',
    accent: 'emerald',
    description:
      'Company-grade Security Operations suite unifying Password Entropy Auditing, Network Packet Inspection, ML Phishing URL Detection, OWASP Lab Scanning, and SIEM Log Intrusion Detection.',
    highlights: [
      'Module #46–#47: Calculates Shannon password entropy/crack times and inspects TLS/DNS/HTTP/SSH packet captures with hex & anomaly alerts.',
      'Module #48–#49: Scores URLs with a feature-weighted ML phishing model and audits HTTP headers/HTML for OWASP Top 10 issues.',
      'Module #50: Correlates SSH & Nginx auth logs to flag brute-force bursts, root logins, and SQLi probes with UFW blocklist export.',
    ],
    techStack: ['SOC / SIEM', 'OWASP Top 10', 'React', 'ML Heuristics'],
    repoUrl: 'https://github.com/ChampOP008/cyberguard-soc',
    liveUrl: 'https://cyberguard-soc-abhay.netlify.app',
    mockupType: 'soc',
  },
  {
    id: 'passvault-auditor',
    title: 'PassVault Enterprise',
    subtitle: 'Password Strength, Entropy & Compliance Auditor',
    category: 'Cybersecurity · AppSec',
    group: 'cybersecurity',
    accent: 'emerald',
    description:
      'Dual TypeScript dashboard & Python CLI auditor measuring pool Shannon entropy, GPU brute-force crack times, breach dictionary collisions, and SOC2 / PCI-DSS / NIST 800-63B compliance.',
    highlights: [
      'Models real-time GPU cracking duration at 10B guesses/sec alongside keyboard pattern & repetition checks.',
      'Includes cryptographically random 16-char password and 4-word Diceware passphrase generators.',
      'Ships with a zero-dependency Python 3 CLI (`engine/passvault.py`), Docker image, and `unittest` suite.',
    ],
    techStack: ['TypeScript', 'Python', 'React', 'Web Crypto', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/passvault-auditor',
    liveUrl: 'https://passvault-auditor-abhay.netlify.app',
    mockupType: 'passvault',
  },
  {
    id: 'netpulse-packet-analyzer',
    title: 'NetPulse Packet Analyzer',
    subtitle: 'Binary PCAP Parser & Wireshark Traffic Dissector',
    category: 'Cybersecurity · Network',
    group: 'cybersecurity',
    accent: 'sky',
    description:
      'Python binary `.pcap` dissector and TypeScript Wireshark-style packet table exposing SSH brute-force probes, MySQL SYN scans, cleartext HTTP logins, and high-entropy DNS tunnels.',
    highlights: [
      'Parses Ethernet II, IPv4, TCP flags, and UDP headers in pure Python `struct` plus Wireshark JSON imports.',
      'Inspects raw hex/ASCII payloads per frame with instant protocol filtering (`TLSv1.3`, `DNS`, `SSH`, `HTTP`).',
      'Calculates DNS subdomain Shannon entropy (`> 3.4` bits/char) to detect covert C2 tunneling attempts.',
    ],
    techStack: ['Python', 'TypeScript', 'Wireshark / PCAP', 'React', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/netpulse-packet-analyzer',
    liveUrl: 'https://netpulse-analyzer-abhay.netlify.app',
    mockupType: 'netpulse',
  },
  {
    id: 'phishguard-ml',
    title: 'PhishGuard ML',
    subtitle: 'Lexical Feature ML & Brand Typosquatting URL Detector',
    category: 'Cybersecurity · ML',
    group: 'cybersecurity',
    accent: 'violet',
    description:
      'Machine-learning phishing threat workbench running single & batch URL triage across IPv4 hosts, IDN punycode homoglyphs, Levenshtein brand typosquatting, and risky TLD heuristics.',
    highlights: [
      'Extracts 9 weighted lexical & structural URL features with calibrated logistic probability scoring.',
      'Detects lookalike banking/cloud spoofs (`paypa1`, `amaz0n`, `hdfc-kyc`) via Levenshtein edit-distance.',
      'Supports batch CSV/JSON CLI scanning via `engine/phishguard.py` alongside a live React triage workbench.',
    ],
    techStack: ['Python', 'TypeScript', 'Machine Learning', 'React', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/phishguard-ml',
    liveUrl: 'https://phishguard-ml-abhay.netlify.app',
    mockupType: 'phishguard',
  },
  {
    id: 'owasp-lab-scanner',
    title: 'AppShield OWASP Scanner',
    subtitle: 'OWASP Top 10 Security Header & DOM XSS Lab Auditor',
    category: 'Cybersecurity · OWASP',
    group: 'cybersecurity',
    accent: 'emerald',
    description:
      'Defensive web lab auditor scoring HTTP response headers (CSP, HSTS, X-Frame-Options, CORS, Cookie flags) and HTML snapshots for mixed content and `.innerHTML` / `eval()` DOM XSS sinks.',
    highlights: [
      'Generates overall A+ to D security posture grades paired with copy-ready `netlify.toml` hardening headers.',
      'Audits `Set-Cookie` attributes for missing `HttpOnly`, `Secure`, and `SameSite` flags.',
      'Includes Python CLI local-lab probe (`engine/owasp_scanner.py`) for staging environments.',
    ],
    techStack: ['TypeScript', 'Python', 'OWASP Top 10', 'React', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/owasp-lab-scanner',
    liveUrl: 'https://owasp-scanner-abhay.netlify.app',
    mockupType: 'owasp',
  },
  {
    id: 'sentinel-siem-ids',
    title: 'Sentinel SIEM / IDS',
    subtitle: 'Log-Based Intrusion Correlator with MITRE ATT&CK Rules',
    category: 'Cybersecurity · SIEM',
    group: 'cybersecurity',
    accent: 'rose',
    description:
      'Intrusion detection engine correlating Linux `sshd` auth logs and Nginx access logs to detect password spraying (`T1110`), post-failure root logins (`T1078`), and SQLi/traversal probes (`T1190`).',
    highlights: [
      'Maps correlated IP bursts to MITRE ATT&CK technique IDs with instant `sudo ufw deny` mitigation export.',
      'Supports ArcSight CEF syslog & JSONL telemetry serialization via `engine/exporter.py`.',
      'Allows uploading real `.log` files in browser or streaming `/var/log/auth.log` through Python CLI.',
    ],
    techStack: ['Python', 'TypeScript', 'Linux SIEM', 'MITRE ATT&CK', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/sentinel-siem-ids',
    liveUrl: 'https://sentinel-siem-abhay.netlify.app',
    mockupType: 'siem',
  },
  {
    id: 'api-sentinel',
    title: 'API Sentinel',
    subtitle: 'API Discovery, Header Audit & JWT Inspector',
    category: 'Cybersecurity · API',
    group: 'cybersecurity',
    accent: 'emerald',
    description:
      'Defensive API surface auditor inspired by live traffic discovery tools: extracts endpoints from HAR captures, probes live CORS-enabled headers, and inspects JWT tokens client-side.',
    highlights: [
      'Parses browser HAR captures to discover, deduplicate, and risk-score REST/GraphQL endpoints and query parameters.',
      'Probes live HTTPS endpoints to inspect response latency, CORS exposure, and security header posture.',
      'Decodes JWT headers and claims 100% locally to flag weak algorithms (alg: none) and missing expiration claims.',
    ],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'OWASP API'],
    repoUrl: 'https://github.com/ChampOP008/api-sentinel',
    liveUrl: 'https://api-sentinel-abhay.netlify.app',
    mockupType: 'security',
  },
  {
    id: 'cloudpulse-aws',
    title: 'CloudPulse AWS',
    subtitle: 'AWS FinOps, Cost & IAM Security Analyzer',
    category: 'AWS Cloud · FinOps',
    group: 'cloud-ai',
    accent: 'sky',
    description:
      'Interactive AWS workload cost estimator and Cloud Analyst diagnostics console across EC2, RDS, S3, Lambda, and NAT Gateway with IAM & Security Group auditing.',
    highlights: [
      'Calculates regional AWS monthly & annual spend across ap-south-1 (Mumbai), us-east-1, and eu-west-1.',
      'Detects underutilized compute/database tiers, single-AZ RDS risks, and S3 Intelligent-Tiering savings.',
      'Audits IAM JSON policies and Security Group rules for wildcard (*:*) permissions and 0.0.0.0/0 port exposure.',
    ],
    techStack: ['AWS Architecture', 'FinOps', 'React', 'IAM Audit'],
    repoUrl: 'https://github.com/ChampOP008/cloudpulse-aws',
    liveUrl: 'https://cloudpulse-aws-abhay.netlify.app',
    mockupType: 'aws',
  },
  {
    id: 'neurascan-ml',
    title: 'NeuraScan ML',
    subtitle: 'In-Browser ML Training & Inference Studio',
    category: 'AI / ML · Analytics',
    group: 'cloud-ai',
    accent: 'violet',
    description:
      'Interactive client-side Machine Learning playground running Gradient Descent Regression, Logistic Classification, and K-Means Clustering with live loss curves and prediction sliders.',
    highlights: [
      'Trains Logistic Classifier, Multivariate Linear Regression, and K-Means Clustering live in the browser.',
      'Visualizes convergence curves, Confusion Matrix, R²/RMSE metrics, and cluster scatter plots via SVG.',
      'Provides real-time feature inference sliders for cloud anomaly detection and cost forecasting.',
    ],
    techStack: ['Machine Learning', 'React', 'Gradient Descent', 'K-Means'],
    repoUrl: 'https://github.com/ChampOP008/neurascan-ml',
    liveUrl: 'https://neurascan-ml-abhay.netlify.app',
    mockupType: 'aiml',
  },
  {
    id: 'movie-ticket-booking',
    title: 'Movie Management & Booking System',
    subtitle: 'Full-Stack Reservation, Seat Map & Admin Panel',
    category: 'Full-Stack · PHP + Postgres',
    group: 'fullstack-mobile',
    accent: 'emerald',
    description:
      'Full-stack movie ticket booking and theater management platform with interactive seat selection, user auth, and an admin panel for movies, screens, showtimes, and bookings.',
    highlights: [
      'Built dynamic showtime browsing, theater schedules, and interactive seat reservation flows.',
      'Implemented full admin CRUD for movies, poster uploads, screens, showtimes, and booking oversight.',
      'Powered by PHP PDO with PostgreSQL relational schemas and Docker container support.',
    ],
    techStack: ['PHP', 'PostgreSQL', 'JavaScript', 'Docker'],
    repoUrl: 'https://github.com/ChampOP008/movie-management-system',
    mockupType: 'cinema',
  },
  {
    id: 'car-parking-app',
    title: 'Car Parking App',
    subtitle: 'Real-Time Cross-Platform Mobile Solution',
    category: 'Mobile · Flutter',
    group: 'fullstack-mobile',
    accent: 'sky',
    description:
      'Cross-platform car parking application built with Flutter, Dart, and Firebase featuring real-time authentication, live slot tracking, and intuitive navigation.',
    highlights: [
      'Implemented real-time user authentication and live parking slot availability updates backed by Firebase.',
      'Designed a responsive, commuter-friendly UI that streamlined parking slot discovery and booking navigation.',
      'Structured clean state updates for smooth performance across mobile screen sizes.',
    ],
    techStack: ['Flutter', 'Dart', 'Firebase', 'Realtime Auth'],
    repoUrl: 'https://github.com/ChampOP008',
    mockupType: 'parking',
  },
  {
    id: 'car-selling-management',
    title: 'Car Selling Management System',
    subtitle: 'Data-Driven Vehicle Inventory & Listing Platform',
    category: 'Web · MySQL',
    group: 'fullstack-mobile',
    accent: 'violet',
    description:
      'Web-based vehicle listing and dealership management application engineered with HTML, CSS, JavaScript, and MySQL to organize inventory and power data-driven operations.',
    highlights: [
      'Architected relational MySQL schemas for structured vehicle listings, pricing, and inventory status tracking.',
      'Developed interactive client-side filtering and management views with vanilla JavaScript and CSS.',
      'Streamlined data entry and catalog lookup workflows for dealership operations.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    repoUrl: 'https://github.com/ChampOP008',
    mockupType: 'dealership',
  },
];

export const CERT_CATEGORIES = [
  { id: 'all', label: 'All (16)' },
  { id: 'aws', label: 'AWS Cloud & AI (9)' },
  { id: 'fortinet', label: 'Fortinet Security (4)' },
  { id: 'forage', label: 'Forage (3)' },
];

export const CERTIFICATIONS = [
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Certified Solutions Architect – Associate',
    platform: 'Credly',
    year: 'Expires Jul 8, 2027',
    badge: 'AWS Associate',
    category: 'aws',
    color: 'sky',
    featured: true,
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Certified AI Practitioner',
    platform: 'Credly',
    year: 'Expires Oct 1, 2027',
    badge: 'AWS Foundational AI',
    category: 'aws',
    color: 'emerald',
    featured: true,
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Certified AI Practitioner Early Adopter',
    platform: 'Credly',
    year: 'Issued Oct 1, 2024',
    badge: 'Early Adopter',
    category: 'aws',
    color: 'violet',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'Well-Architected Proficient',
    platform: 'Credly',
    year: 'Issued Nov 27, 2024',
    badge: 'Architecture',
    category: 'aws',
    color: 'sky',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Partner: Generative AI Essentials - Training Badge',
    platform: 'Credly',
    year: 'Issued Sep 5, 2024',
    badge: 'Generative AI',
    category: 'aws',
    color: 'emerald',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Partner: Cloud Economics Essentials - Training Badge',
    platform: 'Credly',
    year: 'Issued Jul 2, 2024',
    badge: 'Cloud FinOps',
    category: 'aws',
    color: 'sky',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Partner: Architecting SAP - Training Badge',
    platform: 'Credly',
    year: 'Issued Jun 28, 2024',
    badge: 'Enterprise Cloud',
    category: 'aws',
    color: 'sky',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Partner: Technical Accredited - Training Badge',
    platform: 'Credly',
    year: 'Issued Jun 4, 2024',
    badge: 'Technical',
    category: 'aws',
    color: 'emerald',
  },
  {
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Partner: Sales Accredited - Training Badge',
    platform: 'Credly',
    year: 'Issued Aug 22, 2024',
    badge: 'Partner',
    category: 'aws',
    color: 'amber',
  },
  {
    issuer: 'Fortinet',
    title: 'Fortinet FortiGate 7.4 Operator',
    platform: 'Credly · NSE Exam',
    year: 'Issued Aug 30, 2024',
    badge: 'Firewall Ops',
    category: 'fortinet',
    color: 'rose',
  },
  {
    issuer: 'Fortinet',
    title: 'Introduction to the Threat Landscape 2.0',
    platform: 'Credly · NSE Exam',
    year: 'Issued Aug 29, 2024',
    badge: 'Threat Intel',
    category: 'fortinet',
    color: 'amber',
  },
  {
    issuer: 'Fortinet',
    title: 'Fortinet Certified Associate Cybersecurity',
    platform: 'Credly',
    year: '2024 – Aug 2026',
    badge: 'FCA Security',
    category: 'fortinet',
    color: 'violet',
  },
  {
    issuer: 'Fortinet',
    title: 'Fortinet NSE 3 Certified in Cybersecurity',
    platform: 'Credly',
    year: '2024 – Aug 2026',
    badge: 'NSE 3',
    category: 'fortinet',
    color: 'sky',
  },
  {
    issuer: 'PwC',
    title: 'Cyber Security Consulting Job Simulation',
    platform: 'Forage',
    year: '2026',
    badge: 'Security Consulting',
    category: 'forage',
    color: 'sky',
  },
  {
    issuer: 'Datacom',
    title: 'Cyber Security Operations Job Simulation',
    platform: 'Forage',
    year: '2026',
    badge: 'SecOps & Triage',
    category: 'forage',
    color: 'emerald',
  },
  {
    issuer: 'Mastercard',
    title: 'Cybersecurity Job Simulation',
    platform: 'Forage',
    year: '2026',
    badge: 'Threat & Risk',
    category: 'forage',
    color: 'amber',
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'VIVA Institute of Technology, Virar (East)',
    period: 'Sep 2025 – Current',
    status: 'Pursuing',
    focus: 'Advanced Java (Spring), ADBMS, Cloud & Distributed Systems',
  },
  {
    degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    institution: 'M. L. Dahanukar College, Mumbai',
    period: 'Aug 2021 – March 2024',
    status: 'Completed',
    focus: 'Software Engineering, Networking, Databases & Web Technologies',
  },
];

export const SPOKEN_LANGUAGES = [
  { name: 'English', level: 'Conversational Proficiency' },
  { name: 'Hindi', level: 'Conversational Proficiency' },
  { name: 'Marathi', level: 'Conversational Proficiency' },
];
