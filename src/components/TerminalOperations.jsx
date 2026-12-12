import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE, FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';

const COMMAND_DEFS = [
  { cmd: 'whoami', desc: 'Profile & current engineering track' },
  { cmd: 'projects', desc: 'Top live Netlify & GitHub builds' },
  { cmd: 'certifications', desc: 'AWS, Fortinet & Forage credentials' },
  { cmd: 'skills', desc: 'Cloud, SecOps & full-stack matrix' },
  { cmd: 'experience', desc: 'SM Networks & Solutions work log' },
  { cmd: 'socials', desc: 'Portfolio, GitHub & LinkedIn links' },
  { cmd: 'clear', desc: 'Clear terminal screen' },
  { cmd: 'help', desc: 'Show this help menu' },
];

const TAG_COLORS = {
  SCAN: 'text-sky-400',
  RECON: 'text-teal-400',
  SYSTEM: 'text-emerald-400',
  AUTH: 'text-violet-400',
  NET: 'text-cyan-300',
  AWS: 'text-amber-400',
  VULN: 'text-rose-400',
};

const ACTIVITY_POOL = [
  { tag: 'SCAN', msg: 'Port 443/tcp OPEN — TLSv1.3 verified on cyberguard-soc-abhay.netlify.app' },
  { tag: 'AWS', msg: 'ap-south-1 FinOps telemetry synced — EC2 & RDS utilization nominal' },
  { tag: 'SYSTEM', msg: 'Sentinel IDS signature & MITRE ATT&CK ruleset (T1110/T1078) active' },
  { tag: 'AUTH', msg: 'IAM least-privilege policy audit: 0 wildcard (*:*) escalations detected' },
  { tag: 'NET', msg: 'NetPulse PCAP monitor: 0 high-entropy DNS tunnel anomalies flagged' },
  { tag: 'RECON', msg: 'Certificate transparency & HSTS preload status verified' },
  { tag: 'VULN', msg: 'AppShield OWASP scan: CSP, X-Frame-Options & HttpOnly flags enforced' },
  { tag: 'SYSTEM', msg: 'PassVault CSPRNG generator pool healthy (104-bit NIST 800-63B grade)' },
  { tag: 'NET', msg: 'SSL handshake completed — X25519 key exchange (latency 14ms)' },
  { tag: 'AWS', msg: 'Security Group audit passed — 0 unrestricted 0.0.0.0/0 SSH rules' },
  { tag: 'SCAN', msg: 'PhishGuard ML lexical scorer online — Levenshtein threshold calibrated' },
  { tag: 'AUTH', msg: 'SSH bastion publickey session authenticated for abhay@ap-south-1' },
];

function formatClock(date) {
  return date.toTimeString().slice(0, 8);
}

function buildInitialEvents() {
  const now = Date.now();
  return ACTIVITY_POOL.map((item, idx) => ({
    id: `init-${idx}`,
    time: formatClock(new Date(now - (ACTIVITY_POOL.length - idx) * 2800)),
    tag: item.tag,
    msg: item.msg,
  }));
}

function resolveCommandOutput(rawInput) {
  const cmd = rawInput.trim().toLowerCase();

  if (!cmd) return [];

  if (cmd === 'help') {
    return [
      { kind: 'heading', text: 'Available commands:' },
      ...COMMAND_DEFS.map((item) => ({
        kind: 'cmdRow',
        cmd: item.cmd,
        desc: item.desc,
      })),
    ];
  }

  if (cmd === 'whoami') {
    return [
      { kind: 'heading', text: `${PROFILE.name} (${PROFILE.handle})` },
      { kind: 'text', text: 'Role      : AWS Cloud Engineer · Cloud Analyst · Full-Stack & SecOps Builder' },
      { kind: 'text', text: `Location  : ${PROFILE.location}` },
      { kind: 'text', text: 'Track     : MCA @ VIVA Institute of Technology (2025–Present) · B.Sc. IT (2024)' },
      { kind: 'text', text: 'Focus     : AWS Architecture, SIEM/OWASP Security, Python, TypeScript, React, Java' },
    ];
  }

  if (cmd === 'projects') {
    const topFive = FEATURED_PROJECTS.slice(0, 5);
    return [
      { kind: 'heading', text: `Deployed Portfolio Showcase (${FEATURED_PROJECTS.length} total projects):` },
      ...topFive.map((p, i) => ({
        kind: 'linkRow',
        label: `[0${i + 1}] ${p.title}`,
        href: p.liveUrl || p.repoUrl,
        sub: p.subtitle,
      })),
      { kind: 'muted', text: 'Tip: Scroll to #projects above to inspect all 12 interactive slides.' },
    ];
  }

  if (cmd === 'certifications' || cmd === 'certs') {
    const featured = CERTIFICATIONS.filter((c) => c.featured);
    return [
      { kind: 'heading', text: `Verified Credentials (${CERTIFICATIONS.length} Badges & Simulations):` },
      ...featured.map((c) => ({ kind: 'text', text: `[AWS]      ${c.title} (${c.year})` })),
      { kind: 'text', text: '[FORTINET] Fortinet Certified Associate (FCA) · NSE 3 · FortiGate 7.4 Operator' },
      { kind: 'text', text: '[FORAGE]   PwC Consulting · Datacom SecOps · Mastercard Cybersecurity (2026)' },
      { kind: 'linkRow', label: 'Credly Verification Profile', href: PROFILE.socials.credly, sub: 'credly.com' },
    ];
  }

  if (cmd === 'skills') {
    return [
      { kind: 'heading', text: 'Technical Capability Matrix:' },
      { kind: 'text', text: 'Cloud     : AWS (SAA / EC2 / RDS / S3 / IAM / FinOps), Azure, GCP' },
      { kind: 'text', text: 'Security  : SIEM / auth.log, OWASP Top 10, Wireshark / PCAP, Linux' },
      { kind: 'text', text: 'Languages : Python, TypeScript, JavaScript, Java, Dart, SQL, PHP' },
      { kind: 'text', text: 'Stack     : AWS, Terraform, Docker, ECS, Lambda, GitHub Actions, Spring Boot, Python, React.js' },
    ];
  }

  if (cmd === 'experience' || cmd === 'exp') {
    const exp = EXPERIENCE[0];
    return [
      { kind: 'heading', text: `${exp.role} @ ${exp.company} (${exp.period})` },
      ...exp.highlights.map((h) => ({ kind: 'text', text: `- ${h.title}: ${h.description}` })),
    ];
  }

  if (cmd === 'socials' || cmd === 'contact') {
    return [
      { kind: 'heading', text: 'Direct Profiles & Links:' },
      { kind: 'linkRow', label: 'Portfolio', href: 'https://abhay-naik-portfolio.netlify.app', sub: 'Live Netlify' },
      { kind: 'linkRow', label: 'GitHub', href: PROFILE.socials.github, sub: '@ChampOP008' },
      { kind: 'linkRow', label: 'LinkedIn', href: PROFILE.socials.linkedin, sub: 'abhay-naik-33a544283' },
      { kind: 'linkRow', label: 'Email', href: `mailto:${PROFILE.email}`, sub: PROFILE.email },
    ];
  }

  return [
    {
      kind: 'error',
      text: `Command not found: "${rawInput}". Type "help" for valid commands.`,
    },
  ];
}

export default function TerminalOperations() {
  const [inputValue, setInputValue] = useState('');
  const [entries, setEntries] = useState([
    {
      id: 'boot-help',
      command: 'help',
      lines: resolveCommandOutput('help'),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState(['help']);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [events, setEvents] = useState(() => buildInitialEvents());
  const [streamPaused, setStreamPaused] = useState(false);

  const termScrollRef = useRef(null);
  const activityScrollRef = useRef(null);
  const inputRef = useRef(null);
  const eventSeqRef = useRef(0);

  // Auto-scroll internal terminal pane when new commands execute
  useEffect(() => {
    if (termScrollRef.current) {
      termScrollRef.current.scrollTop = termScrollRef.current.scrollHeight;
    }
  }, [entries]);

  // Auto-tick simulated cloud & security operations telemetry
  useEffect(() => {
    if (streamPaused) return;
    const timer = setInterval(() => {
      const nextTemplate = ACTIVITY_POOL[eventSeqRef.current % ACTIVITY_POOL.length];
      eventSeqRef.current += 1;
      setEvents((prev) => [
        ...prev.slice(-27),
        {
          id: `evt-${Date.now()}-${eventSeqRef.current}`,
          time: formatClock(new Date()),
          tag: nextTemplate.tag,
          msg: nextTemplate.msg,
        },
      ]);
    }, 2600);
    return () => clearInterval(timer);
  }, [streamPaused]);

  // Keep internal activity feed pinned to newest event without scrolling window
  useEffect(() => {
    if (activityScrollRef.current && !streamPaused) {
      activityScrollRef.current.scrollTop = activityScrollRef.current.scrollHeight;
    }
  }, [events, streamPaused]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
      setCmdHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
      setHistoryCursor(-1);
      setInputValue('');
      return;
    }

    const outputLines = resolveCommandOutput(trimmed);
    setEntries((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        command: trimmed,
        lines: outputLines,
      },
    ]);
    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryCursor(-1);
    setInputValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(cmdHistory.length - 1, historyCursor + 1);
      setHistoryCursor(nextIdx);
      setInputValue(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInputValue('');
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setInputValue(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      const partial = inputValue.trim().toLowerCase();
      if (!partial) return;
      const match = COMMAND_DEFS.find((d) => d.cmd.startsWith(partial));
      if (match) {
        e.preventDefault();
        setInputValue(match.cmd);
      }
    }
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.22em] text-rose-500 uppercase dark:text-emerald-400">
            <TerminalIcon className="h-3.5 w-3.5" />
            // SYSTEM OPERATIONS
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Terminal &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent">
              Activity
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Query my profile, AWS credentials, projects, and stack directly in the interactive shell—paired with a simulated SOC &amp; cloud operations telemetry stream.
          </p>
        </motion.div>

        {/* Dual Console Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          {/* Left Panel: Interactive CLI Terminal */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="flex h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#080c12] text-slate-200 shadow-2xl shadow-black/40 ring-1 ring-emerald-500/15"
          >
            {/* macOS Window Titlebar */}
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0d131d] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="ml-2 font-mono text-xs text-slate-400">abhay@cloud-ops:~$</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setEntries([{ id: 'reset-help', command: 'help', lines: resolveCommandOutput('help') }]);
                }}
                aria-label="Reset terminal"
                title="Reset terminal"
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] text-slate-400 transition hover:bg-white/5 hover:text-emerald-300"
              >
                <RotateCcw className="h-3 w-3" />
                reset
              </button>
            </div>

            {/* Scrollable Shell Output */}
            <div ref={termScrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
              {/* Banner matching reference box */}
              <div className="rounded-lg border border-amber-500/35 bg-amber-500/5 px-3 py-2 text-amber-300">
                Type &quot;help&quot; for available commands — or click any quick chip below.
              </div>

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">abhay@cloud-ops:~$</span>
                    <span className="text-slate-100">{entry.command}</span>
                  </div>

                  <div className="space-y-1 pl-1">
                    {entry.lines.map((line, i) => {
                      if (line.kind === 'heading') {
                        return (
                          <p key={i} className="font-semibold text-sky-400">
                            {line.text}
                          </p>
                        );
                      }
                      if (line.kind === 'cmdRow') {
                        return (
                          <div key={i} className="flex items-baseline gap-3">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                executeCommand(line.cmd);
                              }}
                              className="w-28 shrink-0 text-left text-emerald-300 underline decoration-emerald-500/30 underline-offset-2 transition hover:text-emerald-200"
                            >
                              {line.cmd}
                            </button>
                            <span className="text-slate-400">— {line.desc}</span>
                          </div>
                        );
                      }
                      if (line.kind === 'linkRow') {
                        return (
                          <div key={i} className="flex flex-wrap items-baseline gap-2">
                            <a
                              href={line.href}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-emerald-300 underline decoration-emerald-500/40 underline-offset-2 hover:text-emerald-200"
                            >
                              {line.label} ↗
                            </a>
                            <span className="text-slate-400">— {line.sub}</span>
                          </div>
                        );
                      }
                      if (line.kind === 'error') {
                        return (
                          <p key={i} className="text-rose-400">
                            {line.text}
                          </p>
                        );
                      }
                      if (line.kind === 'muted') {
                        return (
                          <p key={i} className="text-slate-500 italic">
                            {line.text}
                          </p>
                        );
                      }
                      return (
                        <p key={i} className="text-slate-300">
                          {line.text}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Active Prompt Line */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                <span className="shrink-0 text-emerald-400">abhay@cloud-ops:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="enter command..."
                  aria-label="Terminal command input"
                  spellCheck={false}
                  autoComplete="off"
                  className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-600 focus:outline-none"
                />
              </form>
            </div>

            {/* Quick Tap Command Bar */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/90 bg-[#0b1019] px-3 py-2">
              {['whoami', 'projects', 'certifications', 'skills', 'socials', 'clear'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand(chip);
                  }}
                  className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel: Simulated Activity Telemetry Stream */}
          <div className="flex h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#080c12] text-slate-200 shadow-2xl shadow-black/40 ring-1 ring-rose-500/15">
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0d131d] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    streamPaused ? 'bg-amber-400' : 'animate-pulse bg-rose-500'
                  }`}
                />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-rose-400 uppercase">
                  SIMULATED ACTIVITY // DEMO
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] text-slate-400">{events.length} events</span>
                <button
                  type="button"
                  onClick={() => setStreamPaused((p) => !p)}
                  aria-label={streamPaused ? 'Resume activity stream' : 'Pause activity stream'}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  {streamPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  {streamPaused ? 'Resume' : 'Live'}
                </button>
              </div>
            </div>

            <div
              ref={activityScrollRef}
              className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-[11.5px] leading-relaxed"
            >
              {events.map((ev) => (
                <div key={ev.id} className="flex items-baseline gap-2.5">
                  <span className="shrink-0 text-slate-500">{ev.time}</span>
                  <span className={`w-16 shrink-0 font-semibold ${TAG_COLORS[ev.tag] || 'text-slate-300'}`}>
                    [{ev.tag}]
                  </span>
                  <span className="text-slate-300">{ev.msg}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-800/90 bg-[#0b1019] px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>Telemetry Mode: Simulated Cloud &amp; SecOps Feed</span>
              <span className="text-emerald-400">ap-south-1 · TLS 1.3</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
