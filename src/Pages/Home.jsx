import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Themes", href: "#themes" },
];

const STACK = ["React", "Node.js", "Express", "MongoDB"];

// 
const INPUT_CARDS = [
  {
    key: "resume",
    icon: <FileIcon />,
    title: "Resume / CV",
    desc: "Upload your PDF resume. Our parser extracts work history, education, skills and contact info automatically.",
    badge: "AI Parse",
    badgeClass: "text-[#c8f135] bg-[#c8f135]/10 border border-[#c8f135]/20",
    iconBg: "bg-[#c8f135]/10 text-[#c8f135]",
  },
  {
    key: "github",
    icon: <GithubIcon />,
    title: "GitHub profile",
    desc: "Enter your GitHub username. Folio fetches pinned repos, languages, stars and contribution activity.",
    badge: "REST API",
    badgeClass: "text-[#b09eff] bg-[#b09eff]/10 border border-[#b09eff]/20",
    iconBg: "bg-[#b09eff]/10 text-[#b09eff]",
  },
  {
    key: "linkedin",
    icon: <LinkedinIcon />,
    title: "LinkedIn profile",
    desc: "Enter Your LinkedIn Username.",
    badge: " Import",
    badgeClass: "text-[#ff5c3a] bg-[#ff5c3a]/10 border border-[#ff5c3a]/20",
    iconBg: "bg-[#ff5c3a]/10 text-[#ff5c3a]",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Upload & connect",
    desc: "Drop your resume PDF and enter your GitHub username. Optionally upload your LinkedIn JSON export.",
  },
  {
    num: "02",
    title: "Review & edit",
    desc: "Folio surfaces everything it found. Tweak descriptions, reorder sections, hide what you don't want.",
  },
  {
    num: "03",
    title: "Pick a theme",
    desc: "Choose from 12+ professionally designed templates. Preview in real time before committing.",
  },
  {
    num: "04",
    title: "Publish",
    desc: "Get a shareable link instantly. Or export the full HTML to host wherever you want.",
  },
];

const THEMES = [
  {
    name: "Clean",
    tag: "Minimal · Light",
    bg: "bg-[#f5f4f0]",
    bars: [
      { w: "60%", color: "#1a1a1a", opacity: 0.5 },
      { w: "40%", color: "#1a1a1a", opacity: 0.25 },
      { w: "80%", color: "#1a1a1a", opacity: 0.12 },
    ],
    popular: false,
  },
  {
    name: "Terminal",
    tag: "Dark · Dev",
    bg: "bg-[#0f0f0f]",
    bars: [
      { w: "55%", color: "#c8f135", opacity: 0.9 },
      { w: "38%", color: "#ffffff", opacity: 0.3 },
      { w: "70%", color: "#ffffff", opacity: 0.1 },
    ],
    popular: true,
  },
  {
    name: "Vivid",
    tag: "Bold · Creative",
    bg: "bg-[#1a0a2e]",
    bars: [
      { w: "50%", color: "#b09eff", opacity: 0.9 },
      { w: "35%", color: "#ff5c3a", opacity: 0.7 },
      { w: "65%", color: "#c8f135", opacity: 0.5 },
    ],
    popular: false,
  },
];

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how" },
    { label: "Themes", href: "#themes" },
    { label: "Changelog", href: "/changelog" },
  ],
  Developers: [
    { label: "GitHub", href: "https://github.com" },
    { label: "API docs", href: "/docs" },
    { label: "Open source", href: "/oss" },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

// ─── ICONS ───────────────────────────────────────────────────────────────────

function FileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14,2 14,8 20,8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function ArrowRight({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative min-h-[92vh] grid grid-cols-1 lg:grid-cols-2 gap-0 items-center px-6 max-w-7xl mx-auto overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(200,241,53,0.07) 0%, transparent 65%)" }} />

      {/* Left */}
      <div className="max-w-[560px] py-16 z-10 animate-[fadeUp_0.6s_ease_both]">
        <div className="inline-flex items-center gap-2 bg-[#c8f135]/10 border border-[#c8f135]/20 text-[#c8f135] font-['DM_Mono'] text-[0.72rem] px-3 py-1.5 rounded-[4px] tracking-[0.06em] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8f135] animate-pulse" />
          Now in beta — free to use
        </div>

        <h1 className="font-['Syne'] font-extrabold text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.0] tracking-[-0.04em] text-[#f0ede8] mb-6">
          Your work,<br />
          <span className="font-['Instrument_Serif'] italic font-normal text-[#c8f135] text-[1.1em] tracking-[-0.02em]">
            beautifully
          </span><br />
          presented.
        </h1>

        <p className="font-['DM_Mono'] text-[0.88rem] text-[#6b6866] leading-[1.75] max-w-[400px] mb-10">
          Drop your resume, connect GitHub and LinkedIn.<br />
          Folio builds a stunning developer portfolio in seconds — zero design skills needed.
        </p>

        <div className="flex items-center gap-3 flex-wrap">
          <Link
              to="/PortfolioBuilder"
              className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] active:scale-95 text-[#0a0a0a] font-['Syne'] font-bold text-[0.92rem] px-6 py-3.5 rounded-[8px] transition-all duration-150 no-underline hover:-translate-y-0.5"
            >
              Build My Portfolio
              <ArrowRight size={14} />
          </Link>

          <a href="#how" className="inline-flex items-center gap-2 bg-transparent border border-white/20 hover:border-white/30 hover:bg-white/5 text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] px-5 py-3.5 rounded-[8px] transition-all duration-150 no-underline">
            See how it works
          </a>
        </div>

        <div className="flex gap-8 mt-10 pt-8 border-t border-white/8">
          {[["2 min", "avg. build time"], ["12+", "templates"], ["3", "data sources"]].map(([num, lbl]) => (
            <div key={lbl}>
              <div className="font-['Syne'] font-extrabold text-[1.5rem] tracking-[-0.04em] text-[#f0ede8]">{num}</div>
              <div className="font-['DM_Mono'] text-[0.68rem] uppercase tracking-[0.05em] text-[#6b6866] mt-0.5">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — mock portfolio card */}
      <div className="hidden lg:flex justify-center items-center pl-12 py-8 z-10">
        <MockCard />
      </div>
    </section>
  );
}

function MockCard() {
  return (
    <div className="w-full max-w-[390px] bg-[#111111] border border-white/15 rounded-2xl overflow-hidden">
      {/* browser bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1a1a1a] border-b border-white/8">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5c3a]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbe2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#c8f135]" />
        <span className="font-['DM_Mono'] text-[0.65rem] text-[#6b6866] ml-2">portfolio.folio.dev/alex</span>
      </div>
      {/* card body */}
      <div className="p-5">
        <div className="w-14 h-14 rounded-full mb-4" style={{ background: "linear-gradient(135deg,#b09eff 0%,#c8f135 100%)" }} />
        <div className="font-['Syne'] font-extrabold text-[1.15rem] tracking-tight text-[#f0ede8] mb-1">Alex Chen</div>
        <div className="font-['DM_Mono'] text-[0.72rem] text-[#c8f135] mb-4">// full-stack engineer · open to work</div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {["React", "Node.js", "MongoDB", "TypeScript", "Docker"].map(t => (
            <span key={t} className="font-['DM_Mono'] text-[0.65rem] text-[#6b6866] bg-[#1a1a1a] border border-white/10 px-2 py-1 rounded-[4px]">{t}</span>
          ))}
        </div>

        <div className="font-['DM_Mono'] text-[0.62rem] uppercase tracking-[0.08em] text-[#3a3836] mb-2">skills</div>
        {[["JavaScript", "92%", "#c8f135"], ["Python", "78%", "#b09eff"], ["Go", "65%", "#ff5c3a"]].map(([lang, pct, color]) => (
          <div key={lang} className="mb-2">
            <div className="h-1.5 bg-[#1a1a1a] rounded-full mb-1 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: pct, background: color }} />
            </div>
            <div className="flex justify-between font-['DM_Mono'] text-[0.65rem] text-[#6b6866]">
              <span>{lang}</span><span style={{ color }}>{pct}</span>
            </div>
          </div>
        ))}

        <div className="font-['DM_Mono'] text-[0.62rem] uppercase tracking-[0.08em] text-[#3a3836] mt-4 mb-2">pinned repos</div>
        {[["ecommerce-platform", "TypeScript"], ["ml-dashboard", "Python"], ["folio-api", "Node.js"]].map(([repo, lang]) => (
          <div key={repo} className="flex items-center justify-between py-2 border-b border-white/5 last:border-b-0">
            <span className="font-['DM_Mono'] text-[0.75rem] text-[#f0ede8]">{repo}</span>
            <span className="font-['DM_Mono'] text-[0.65rem] text-[#b09eff] bg-[#b09eff]/10 px-2 py-0.5 rounded-[3px]">{lang}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


// ─── FEATURES ────────────────────────────────────────────────────────────────

function Features() {
  return (
    <section id="features" className="px-6 py-24 max-w-7xl mx-auto">
      <p className="font-['DM_Mono'] text-[0.72rem] uppercase tracking-[0.1em] text-[#c8f135] mb-3">// data sources</p>
      <h2 className="font-['Syne'] font-extrabold text-[clamp(2rem,3.5vw,2.8rem)] tracking-[-0.04em] text-[#f0ede8] leading-tight mb-3 max-w-[520px]">
        Three inputs.<br />One complete portfolio.
      </h2>
      <p className="font-['DM_Mono'] text-[0.88rem] text-[#6b6866] max-w-[460px] leading-[1.7] mb-14">
        Folio pulls from everywhere you already exist online. No manual entry, no copy-paste marathon.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INPUT_CARDS.map((card) => (
          <div key={card.key} className="bg-[#111111] border border-white/8 hover:border-white/18 rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 cursor-default">
            <div className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-5 ${card.iconBg}`}>
              {card.icon}
            </div>
            <h3 className="font-['Syne'] font-bold text-[1rem] tracking-[-0.03em] text-[#f0ede8] mb-2">{card.title}</h3>
            <p className="font-['DM_Mono'] text-[0.76rem] text-[#6b6866] leading-[1.65] mb-5">{card.desc}</p>
            <span className={`font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.05em] px-2.5 py-1 rounded-[4px] ${card.badgeClass}`}>
              {card.badge}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section id="how" className="px-6 py-24 border-t border-white/8 max-w-7xl mx-auto">
      <p className="font-['DM_Mono'] text-[0.72rem] uppercase tracking-[0.1em] text-[#c8f135] mb-3">// workflow</p>
      <h2 className="font-['Syne'] font-extrabold text-[clamp(2rem,3.5vw,2.8rem)] tracking-[-0.04em] text-[#f0ede8] leading-tight mb-14 max-w-[520px]">
        From inputs to live portfolio<br />in four steps.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/8 rounded-2xl overflow-hidden">
        {STEPS.map((step, i) => (
          <div key={step.num} className={`p-7 hover:bg-[#1a1a1a] transition-colors duration-200 ${i < STEPS.length - 1 ? "border-b lg:border-b-0 lg:border-r border-white/8" : ""} ${i === 1 ? "sm:border-b lg:border-b-0" : ""}`}>
            <div className="font-['DM_Mono'] text-[0.68rem] text-[#c8f135] tracking-[0.08em] mb-5">{step.num} —</div>
            <h3 className="font-['Syne'] font-bold text-[0.98rem] tracking-[-0.03em] text-[#f0ede8] mb-2">{step.title}</h3>
            <p className="font-['DM_Mono'] text-[0.74rem] text-[#6b6866] leading-[1.7]">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── THEMES ──────────────────────────────────────────────────────────────────

function Themes() {
  return (
    <section id="themes" className="px-6 py-24 border-t border-white/8 max-w-7xl mx-auto">
      <p className="font-['DM_Mono'] text-[0.72rem] uppercase tracking-[0.1em] text-[#c8f135] mb-3">// templates</p>
      <h2 className="font-['Syne'] font-extrabold text-[clamp(2rem,3.5vw,2.8rem)] tracking-[-0.04em] text-[#f0ede8] leading-tight mb-14 max-w-[520px]">
        Themes for every<br />kind of developer.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {THEMES.map((theme) => (
          <div key={theme.name} className={`border rounded-xl overflow-hidden hover:-translate-y-1 transition-all duration-200 cursor-pointer ${theme.popular ? "border-[#c8f135]/30" : "border-white/8 hover:border-white/18"}`}>
            <div className={`h-36 flex items-end p-4 ${theme.bg}`}>
              <div className="w-full space-y-1.5">
                {theme.bars.map((bar, i) => (
                  <div key={i} className="h-1.5 rounded-full" style={{ width: bar.w, background: bar.color, opacity: bar.opacity }} />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-3 bg-[#111111] relative">
              {theme.popular && (
                <span className="absolute -top-3 left-4 bg-[#c8f135] text-[#0a0a0a] font-['DM_Mono'] font-bold text-[0.6rem] uppercase tracking-[0.04em] px-2.5 py-0.5 rounded-[4px]">
                  Popular
                </span>
              )}
              <span className="font-['Syne'] font-bold text-[0.88rem] tracking-[-0.02em] text-[#f0ede8]">{theme.name}</span>
              <span className="font-['DM_Mono'] text-[0.65rem] text-[#6b6866] uppercase tracking-[0.04em]">{theme.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── CTA BANNER ──────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <div className="mx-6 mb-24 max-w-7xl lg:mx-auto">
      <div className="relative bg-[#111111] border border-white/15 rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(200,241,53,0.06) 0%, transparent 65%)" }} />
        <div className="z-10">
          <h2 className="font-['Syne'] font-extrabold text-[clamp(1.6rem,3vw,2.6rem)] tracking-[-0.04em] text-[#f0ede8] leading-tight mb-3">
            Ready to build{" "}
            <span className="font-['Instrument_Serif'] italic font-normal text-[#c8f135]">your</span>{" "}
            portfolio?
          </h2>
          <p className="font-['DM_Mono'] text-[0.84rem] text-[#6b6866] max-w-[360px] leading-[1.7]">
            Takes under minutes. No design experience required. Free while in beta.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2 z-10 shrink-0">
          <Link
              to="/PortfolioBuilder"
              className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] active:scale-95 text-[#0a0a0a] font-['Syne'] font-bold text-[0.95rem] px-6 py-3.5 rounded-[8px] transition-all duration-150 no-underline hover:-translate-y-0.5"
            >
              Start Building 
              <ArrowRight size={14} />
            </Link>

          <span className="font-['DM_Mono'] text-[0.65rem] text-[#3a3836] tracking-[0.04em]">No sign-up required to preview</span>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Instrument+Serif:ital@0;1&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ticker { from { transform:translateX(0); } to { transform:translateX(-50%); } }
      `}</style>

      <Navbar/>

  
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Themes />
        <CTABanner />
      </main>
      <Footer/>
  
    </div>
  );
}
