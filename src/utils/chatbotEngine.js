import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE,
  SKILLS,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';

export const QUICK_PROMPTS = [
  'Tell me about his experience',
  'What are his top skills?',
  'Show his projects',
  'Education & certifications',
  'How can I contact or hire him?',
  'Download resume',
];

function matchAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw));
}

export function generateBotReply(rawInput) {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      text: "Ask me anything about Abhay's cloud experience, projects, tech stack, certifications, or how to get in touch!",
    };
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|namaskar|hola|bonjour|yo|sup)\b/.test(q)) {
    return {
      text: `Namaste! I'm Abhay's portfolio assistant. He's an AWS Cloud Engineer & Full-Stack / Flutter Developer based in Mumbai with 1 year of Cloud Analyst experience.\n\nWhat would you like to explore?`,
      actions: [
        { label: 'View Projects', href: '#projects' },
        { label: 'View Resume', href: '#resume' },
      ],
    };
  }

  // Resume / CV
  if (matchAny(q, ['resume', 'cv', 'pdf', 'download'])) {
    return {
      text: `You can view Abhay's resume online or download the PDF directly from the Resume section.`,
      actions: [
        { label: 'Go to Resume Section', href: '#resume' },
        { label: 'Download PDF', href: PROFILE.resumeUrl, download: PROFILE.resumeFileName },
      ],
    };
  }

  // Contact / Hire / Email / Phone
  if (matchAny(q, ['contact', 'email', 'mail', 'phone', 'call', 'hire', 'reach', 'location', 'mumbai', 'available'])) {
    return {
      text: `Abhay is currently **${PROFILE.availability}** and based in **${PROFILE.location}**.\n\n• **Email**: ${PROFILE.email}\n• **Phone**: ${PROFILE.phone}\n• **GitHub**: github.com/${PROFILE.handle}`,
      actions: [
        { label: 'Copy Email', copy: PROFILE.email },
        { label: 'Go to Contact Form', href: '#contact' },
        { label: 'Open GitHub', href: PROFILE.socials.github, external: true },
      ],
    };
  }

  // Experience / Work / Company
  if (matchAny(q, ['experience', 'work', 'job', 'company', 'sm networks', 'analyst', 'career', 'intern'])) {
    const job = EXPERIENCE[0];
    return {
      text: `Abhay worked as a **${job.role}** at **${job.company}** (${job.period}):\n\n• **Infrastructure & Troubleshooting**: Monitored cloud workloads & network environments to maintain reliability.\n• **Requirement Analysis**: Collaborated with engineering teams and stakeholders on delivery milestones.\n• **Process Optimization**: Eliminated operational bottlenecks to speed up deployments.`,
      actions: [{ label: 'Jump to Experience', href: '#about' }],
    };
  }

  // Projects
  if (matchAny(q, ['project', 'app', 'sentinel', 'cloudpulse', 'neurascan', 'ai', 'ml', 'cyber', 'parking', 'movie', 'ticket', 'car selling', 'build', 'built', 'portfolio', 'github'])) {
    const list = FEATURED_PROJECTS.map(
      (p) => `• **${p.title}** (${p.techStack.join(', ')}) — ${p.subtitle}`
    ).join('\n');
    return {
      text: `Here are Abhay's featured projects across Cybersecurity, AWS Cloud, AI/ML, and Full-Stack:\n\n${list}\n\nClick any project card for implementation highlights or explore his GitHub repos.`,
      actions: [
        { label: 'Explore Projects', href: '#projects' },
        { label: 'GitHub (@ChampOP008)', href: PROFILE.socials.github, external: true },
      ],
    };
  }

  // Cloud specific
  if (matchAny(q, ['aws', 'cloud', 'azure', 'gcp', 'linux', 'wireshark', 'devops', 'network'])) {
    const cloudSkills = SKILLS.filter((s) => s.category === 'cloud')
      .map((s) => s.name)
      .join(', ');
    return {
      text: `Abhay has **1 year of industry Cloud Analyst experience** and works across **${cloudSkills}** — focusing on cloud workload monitoring, network diagnostics, troubleshooting, and scalable backend architecture.`,
      actions: [
        { label: 'See Cloud Experience', href: '#about' },
        { label: 'See All Skills', href: '#skills' },
      ],
    };
  }

  // Skills / Tech stack
  if (matchAny(q, ['skill', 'tech', 'stack', 'language', 'java', 'python', 'flutter', 'react', 'spring', 'firebase', 'sql', 'mongo', 'node'])) {
    return {
      text: `Abhay's core technical stack:\n\n• **Cloud & OS**: AWS, Microsoft Azure, GCP, Linux, Wireshark\n• **Backend & DB**: Java, Spring Boot, Python, Node.js, Express.js, Firebase, MySQL, MongoDB\n• **Frontend & Mobile**: Flutter, Dart, React.js, Tailwind CSS, HTML5/CSS3, JavaScript\n• **Tools**: Git, GitHub, Postman, VS Code`,
      actions: [{ label: 'Filter Skills Matrix', href: '#skills' }],
    };
  }

  // Education & Certifications
  if (matchAny(q, ['education', 'degree', 'mca', 'bsc', 'college', 'viva', 'dahanukar', 'cert', 'forage', 'pwc', 'datacom', 'mastercard', 'credly', 'fortinet', 'nse', 'practitioner', 'solutions architect', 'security', 'azure', 'cisco', 'microsoft', 'ethical hacker'])) {
    const eduText = EDUCATION.map((e) => `• **${e.degree}** — ${e.institution} (${e.period})`).join('\n');
    const featuredCerts = CERTIFICATIONS.slice(0, 6)
      .map((c) => `• **${c.title}** — ${c.issuer} (${c.year})`)
      .join('\n');
    return {
      text: `**Education:**\n${eduText}\n\n**Top Certifications (${CERTIFICATIONS.length} verified badges):**\n${featuredCerts}`,
      actions: [{ label: `View All ${CERTIFICATIONS.length} Credentials`, href: '#credentials' }],
    };
  }

  // Spoken Languages
  if (matchAny(q, ['speak', 'spoken', 'hindi', 'marathi', 'english'])) {
    const langs = SPOKEN_LANGUAGES.map((l) => `${l.name} (${l.level})`).join(', ');
    return {
      text: `Abhay speaks **${langs}**.`,
    };
  }

  // Fallback helpful response
  return {
    text: `I can help you explore Abhay's **Cloud Analyst experience**, **AWS/Java/React/Flutter skills**, **featured projects**, **education & Forage certifications**, or **contact & resume details**. Try asking one of the topics below!`,
    actions: [
      { label: 'Projects', href: '#projects' },
      { label: 'Resume', href: '#resume' },
      { label: 'Contact', href: '#contact' },
    ],
  };
}
