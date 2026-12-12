import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Network,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';

const DOMAINS = [
  {
    id: 'aws-cloud',
    index: '01',
    shortTitle: 'Cloud & AWS',
    title: 'AWS CLOUD, IaC & DEVOPS',
    tagline: 'Architect. Automate. Scale.',
    description:
      'Cloud engineering grounded in 1 year of Cloud Analyst operations and AWS Solutions Architect certification: infrastructure as code, containers, serverless and CI/CD pipelines that deploy themselves.',
    icon: Cloud,
    accent: 'emerald',
    tools: ['AWS (EC2, VPC, RDS, S3)', 'Terraform', 'Docker & ECS Fargate', 'Lambda & API Gateway', 'GitHub Actions (OIDC)', 'CloudWatch', 'IAM', 'Linux'],
    focusAreas: [
      'Multi-AZ VPC, ALB, Auto Scaling & RDS Multi-AZ built as reusable Terraform modules',
      'Container CI/CD to ECS Fargate with automatic rollback and keyless OIDC deploys',
      'Serverless cost & security scanning with Lambda, EventBridge, DynamoDB & SNS',
      'Least-privilege IAM, IMDSv2, encryption at rest and SSM instead of SSH',
    ],
  },
  {
    id: 'defensive-secops',
    index: '02',
    shortTitle: 'Defensive SecOps',
    title: 'DEFENSIVE SECOPS & SIEM CORRELATION',
    tagline: 'Detect. Correlate. Mitigate.',
    description:
      'Log-driven intrusion detection and blue-team incident triage mapping real server and web telemetry directly to MITRE ATT&CK techniques and firewall rules.',
    icon: ShieldAlert,
    accent: 'rose',
    tools: ['Sentinel SIEM', 'Linux auth.log', 'Nginx Access Logs', 'MITRE ATT&CK', 'FortiGate 7.4', 'UFW / CEF Export'],
    focusAreas: [
      'SSH brute-force burst & credential-spraying correlation across IP histories',
      'Automated MITRE ATT&CK mapping (T1110, T1078, T1190) in Python & TypeScript',
      'Instant UFW firewall deny script & ArcSight CEF / JSONL telemetry export',
      'Fortinet NSE / FCA perimeter hardening and SOC incident playbook triage',
    ],
  },
  {
    id: 'appsec-owasp',
    index: '03',
    shortTitle: 'AppSec & OWASP',
    title: 'APPSEC, API & OWASP AUDITING',
    tagline: 'Inspect. Harden. Verify.',
    description:
      'Defensive application security tooling covering OWASP Top 10 posture grading, browser HAR endpoint discovery, JWT verification, and cryptographic password auditing.',
    icon: ShieldCheck,
    accent: 'teal',
    tools: ['AppShield OWASP', 'API Sentinel', 'PassVault Auditor', 'JWT Inspector', 'HAR Dissector', 'Web Crypto CSPRNG'],
    focusAreas: [
      'CSP, HSTS, X-Frame-Options, CORS & HttpOnly/Secure cookie auditing',
      'DOM XSS sink detection (.innerHTML / eval) and A+ to D remediation scoring',
      'Local JWT decoding for weak algorithms (alg: none) & missing expiration claims',
      'Shannon entropy calculation & SOC2 / PCI-DSS 4.0 / NIST 800-63B gating',
    ],
  },
  {
    id: 'network-infra',
    index: '04',
    shortTitle: 'Network & PCAP',
    title: 'NETWORKING & PACKET INSPECTION',
    tagline: 'Capture. Dissect. Defend.',
    description:
      'Low-level packet analysis and network troubleshooting bridging Wireshark workflows with a custom pure-Python libpcap (.pcap) binary dissector.',
    icon: Network,
    accent: 'sky',
    tools: ['Wireshark', 'NetPulse PCAP', 'Python struct', 'TCP / IPv4 / UDP', 'DNS Tunneling', 'TLSv1.3 / SSH'],
    focusAreas: [
      'Binary Ethernet II, IPv4, TCP flag & UDP datagram header parsing from .pcap',
      'High-entropy subdomain scoring (Shannon > 3.4 bits) for covert DNS tunnels',
      'Database port SYN-scan detection and cleartext HTTP login alerting',
      'Hex & ASCII frame inspection alongside enterprise network latency diagnostics',
    ],
  },
  {
    id: 'fullstack-mobile',
    index: '05',
    shortTitle: 'Full-Stack & Apps',
    title: 'FULL-STACK WEB & MOBILE ENGINEERING',
    tagline: 'Design. Build. Deliver.',
    description:
      'End-to-end product development spanning React & TypeScript interfaces, Spring Boot / Node.js / PHP APIs, relational SQL databases, and Flutter mobile apps.',
    icon: Code2,
    accent: 'violet',
    tools: ['React.js & Tailwind', 'TypeScript', 'Java & Spring Boot', 'Python', 'Flutter & Dart', 'Node.js / PHP', 'PostgreSQL / MySQL', 'Firebase'],
    focusAreas: [
      'Interactive React 19, TypeScript, Tailwind CSS v4 & Framer Motion web platforms',
      'Backend APIs and schemas with Java Spring Boot, Node/Express & PHP PDO',
      'Real-time Flutter mobile solutions integrated with Firebase Authentication & DB',
      'Normalized PostgreSQL, MySQL & MongoDB inventory and booking workflows',
    ],
  },
  {
    id: 'aiml-devops',
    index: '06',
    shortTitle: 'AI / ML & DevOps',
    title: 'APPLIED AI / ML & DEVOPS AUTOMATION',
    tagline: 'Train. Automate. Deploy.',
    description:
      'Client-side & Python machine learning classifiers paired with reproducible Docker containers, GitHub Actions CI pipelines, and automated cloud deployments.',
    icon: Brain,
    accent: 'amber',
    tools: ['PhishGuard ML', 'NeuraScan ML', 'Docker', 'GitHub Actions', 'Git & CI/CD', 'Postman', 'Netlify'],
    focusAreas: [
      'Lexical URL phishing classification with Levenshtein brand typosquat scoring',
      'In-browser Gradient Descent Regression, Logistic Classification & K-Means',
      'Multi-stage Node + Python Dockerfiles & automated GitHub Actions unit testing',
      'Automated production deployments across Vercel & Netlify CI workflows',
    ],
  },
];

const ACCENT_THEMES = {
  emerald: {
    text: 'text-emerald-600 dark:text-emerald-400',
    indexText: 'text-emerald-500/90 dark:text-emerald-400',
    subhead: 'text-emerald-600 dark:text-emerald-300',
    stroke: '#10b981',
    glowShadow: 'drop-shadow(0 0 14px rgba(16, 185, 129, 0.65))',
    pillBorder: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200',
    divider: 'from-emerald-500/50',
  },
  rose: {
    text: 'text-rose-600 dark:text-rose-400',
    indexText: 'text-rose-500/90 dark:text-rose-400',
    subhead: 'text-rose-600 dark:text-rose-300',
    stroke: '#f43f5e',
    glowShadow: 'drop-shadow(0 0 14px rgba(244, 63, 94, 0.65))',
    pillBorder: 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-200',
    divider: 'from-rose-500/50',
  },
  teal: {
    text: 'text-teal-600 dark:text-teal-400',
    indexText: 'text-teal-500/90 dark:text-teal-400',
    subhead: 'text-teal-600 dark:text-teal-300',
    stroke: '#14b8a6',
    glowShadow: 'drop-shadow(0 0 14px rgba(20, 184, 166, 0.65))',
    pillBorder: 'border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-200',
    divider: 'from-teal-500/50',
  },
  sky: {
    text: 'text-sky-600 dark:text-sky-400',
    indexText: 'text-sky-500/90 dark:text-sky-400',
    subhead: 'text-sky-600 dark:text-sky-300',
    stroke: '#38bdf8',
    glowShadow: 'drop-shadow(0 0 14px rgba(56, 189, 248, 0.65))',
    pillBorder: 'border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-200',
    divider: 'from-sky-500/50',
  },
  violet: {
    text: 'text-violet-600 dark:text-violet-400',
    indexText: 'text-violet-500/90 dark:text-violet-400',
    subhead: 'text-violet-600 dark:text-violet-300',
    stroke: '#a78bfa',
    glowShadow: 'drop-shadow(0 0 14px rgba(167, 139, 250, 0.65))',
    pillBorder: 'border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-200',
    divider: 'from-violet-500/50',
  },
  amber: {
    text: 'text-amber-600 dark:text-amber-400',
    indexText: 'text-amber-500/90 dark:text-amber-400',
    subhead: 'text-amber-600 dark:text-amber-300',
    stroke: '#fbbf24',
    glowShadow: 'drop-shadow(0 0 14px rgba(251, 191, 36, 0.65))',
    pillBorder: 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-200',
    divider: 'from-amber-500/50',
  },
};

export default function SkillsMatrix() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDomain = DOMAINS[activeIndex];
  const theme = ACCENT_THEMES[activeDomain.accent] || ACCENT_THEMES.emerald;
  const ActiveIcon = activeDomain.icon;

  const stepDomain = (delta) => {
    setActiveIndex((prev) => (prev + delta + DOMAINS.length) % DOMAINS.length);
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <span id="domains" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Eyebrow Header matching reference Command Center */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">
            <span className="text-slate-500 dark:text-zinc-500">
              AWS SAA · AI Practitioner · Fortinet FCA
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              // EXPERTISE DOMAINS
            </span>
            <span className="text-slate-500 dark:text-zinc-500">16 Verified Badges</span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight uppercase text-slate-900 sm:text-5xl dark:text-white">
            ENGINEERING{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent">
              COMMAND CENTER
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl font-mono text-xs text-slate-600 sm:text-sm dark:text-zinc-400">
            Six core domains across AWS Cloud, Cybersecurity, Full-Stack &amp; Applied AI/ML.
          </p>
        </motion.div>

        {/* Main Command Center Split: Left Hexagonal Orbit | Right Domain Details */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left 6 Cols: Interactive Hexagonal Radar Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center justify-center lg:col-span-6"
          >
            <div className="relative mx-auto h-[350px] w-[350px] sm:h-[420px] sm:w-[420px]">
              {/* Rotating Dashed Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-emerald-500/25 dark:border-emerald-400/20"
              />

              {/* Static Inner Ring */}
              <div className="pointer-events-none absolute inset-[23%] rounded-full border border-slate-300/60 dark:border-white/10" />

              {/* Center Cyber Core Hexagon / Orbit Hub */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-emerald-500/35 bg-white/95 shadow-lg dark:border-emerald-400/30 dark:bg-[#08100d]/95">
                <div
                  className="pointer-events-none absolute inset-1.5 rounded-full opacity-35"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, rgba(16,185,129,0.22) 1px, transparent 1px)',
                    backgroundSize: '8px 8px',
                  }}
                />
                <Cpu className={`relative z-10 h-5 w-5 ${theme.text}`} />
                <span className="relative z-10 mt-1.5 font-mono text-[9px] font-bold tracking-[0.18em] text-slate-700 uppercase dark:text-zinc-300">
                  BUILD · SECURE
                </span>
                <span className="relative z-10 font-mono text-[8px] tracking-[0.16em] text-emerald-600 uppercase dark:text-emerald-400">
                  SCALE
                </span>
              </div>

              {/* Radial Spoke Lines + 6 Hexagon Interactive Domain Nodes */}
              {DOMAINS.map((domain, idx) => {
                const angleDeg = idx * 60 - 90;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radiusPct = 37;
                const xPct = 50 + Math.cos(angleRad) * radiusPct;
                const yPct = 50 + Math.sin(angleRad) * radiusPct;
                const isActive = idx === activeIndex;
                const nodeTheme = ACCENT_THEMES[domain.accent] || ACCENT_THEMES.emerald;
                const IconComp = domain.icon;

                return (
                  <div key={domain.id}>
                    {/* Radial Connector Spoke */}
                    <div
                      aria-hidden="true"
                      style={{
                        transform: `rotate(${angleDeg}deg)`,
                        transformOrigin: '0% 50%',
                      }}
                      className={`pointer-events-none absolute top-1/2 left-1/2 h-px w-[30%] transition-colors duration-300 ${
                        isActive ? 'bg-emerald-400/70' : 'bg-slate-300/60 dark:bg-slate-800'
                      }`}
                    />

                    {/* Interactive Hexagon Node */}
                    <motion.button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      animate={{
                        y: isActive ? 0 : [idx % 2 === 0 ? -3 : 3, idx % 2 === 0 ? 3 : -3, idx % 2 === 0 ? -3 : 3],
                        scale: isActive ? 1.14 : 1,
                      }}
                      transition={{
                        y: { duration: 4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
                        scale: { type: 'spring', stiffness: 360, damping: 24 },
                      }}
                      whileHover={{ scale: 1.16 }}
                      style={{
                        left: `${xPct}%`,
                        top: `${yPct}%`,
                        filter: isActive ? nodeTheme.glowShadow : 'none',
                      }}
                      className="group absolute z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center focus:outline-none sm:h-28 sm:w-28"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        className="absolute inset-0 h-full w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <polygon
                          points="50,4 93,27 93,73 50,96 7,73 7,27"
                          className={`transition-colors duration-300 ${
                            isActive
                              ? 'fill-white dark:fill-[#0a1014]'
                              : 'fill-white/85 group-hover:fill-white dark:fill-[#090d12]/85 dark:group-hover:fill-[#0d141a]'
                          }`}
                          stroke={isActive ? nodeTheme.stroke : '#334155'}
                          strokeWidth={isActive ? '2.4' : '1.2'}
                        />
                        {isActive && (
                          <polygon
                            points="50,11 87,31 87,69 50,89 13,69 13,31"
                            fill="none"
                            stroke={nodeTheme.stroke}
                            strokeWidth="0.7"
                            strokeOpacity="0.6"
                          />
                        )}
                      </svg>

                      <div className="relative z-10 flex flex-col items-center px-2 text-center">
                        <span
                          className={`font-mono text-[9px] font-bold tracking-wider ${
                            isActive ? nodeTheme.indexText : 'text-slate-500 dark:text-zinc-400'
                          }`}
                        >
                          {domain.index}
                        </span>
                        <IconComp
                          className={`my-1 h-4 w-4 transition-colors ${
                            isActive
                              ? nodeTheme.text
                              : 'text-slate-600 group-hover:text-slate-900 dark:text-zinc-300 dark:group-hover:text-white'
                          }`}
                        />
                        <span className="font-mono text-[9px] leading-tight font-semibold text-slate-800 dark:text-slate-200">
                          {domain.shortTitle}
                        </span>
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            {/* Mobile/Quick Selector Strip */}
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {DOMAINS.map((domain, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      isActive
                        ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 bg-white/75 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {domain.index} · {domain.shortTitle}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right 6 Cols: Domain Details Inspector Panel */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-[#090d12]/90 dark:shadow-black/50"
              >
                {/* Header Row: Large Index + DOMAIN DETAILS + Steppers */}
                <div className="flex items-center justify-between gap-4">
                  <span className={`font-display text-4xl font-extrabold tracking-tight ${theme.indexText}`}>
                    {activeDomain.index}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase dark:text-zinc-500">
                      DOMAIN DETAILS [{activeDomain.index}/06]
                    </span>
                    <button
                      type="button"
                      onClick={() => stepDomain(-1)}
                      aria-label="Previous expertise domain"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-400 dark:border-white/10 dark:text-zinc-300 dark:hover:border-emerald-400"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepDomain(1)}
                      aria-label="Next expertise domain"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-400 dark:border-white/10 dark:text-zinc-300 dark:hover:border-emerald-400"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Title, Tagline, Description */}
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">
                  {activeDomain.title}
                </h3>
                <p className={`mt-1 font-mono text-xs font-semibold ${theme.subhead}`}>
                  {activeDomain.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  {activeDomain.description}
                </p>

                {/* Divider + Tools & Technologies Pills */}
                <div className={`mt-5 h-px w-full bg-gradient-to-r ${theme.divider} to-transparent`} />
                <div className="mt-4">
                  <p className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${theme.subhead}`}>
                    Tools &amp; Technologies
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeDomain.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${theme.pillBorder}`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Divider + Key Focus Areas */}
                <div className={`mt-5 h-px w-full bg-gradient-to-r ${theme.divider} to-transparent`} />
                <div className="mt-4">
                  <p className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${theme.subhead}`}>
                    Key Focus Areas
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeDomain.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-200"
                      >
                        <ActiveIcon className={`mt-0.5 h-4 w-4 shrink-0 ${theme.text}`} />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
