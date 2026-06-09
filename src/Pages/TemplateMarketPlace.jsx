import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const TEMPLATES = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    desc: "Dark terminal aesthetic with code-inspired typography, GitHub stats, and project showcase.",
    tags: ["Dark", "Dev", "Technical"],
    accent: "#c8f135",
    bg: "#0a0a0a",
    preview: "SoftwareEngineerPreview",
    route: "/templates/software-engineer",
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    desc: "Clean analytical layout with data visualisation cards, skill progress bars, and research sections.",
    tags: ["Clean", "Analytical", "Charts"],
    accent: "#38bdf8",
    bg: "#0f172a",
    preview: "DataScientistPreview",
    route: "/templates/data-scientist",
  },
  {
    id: "ui-designer",
    title: "UI Designer",
    desc: "Bold editorial design with large typography, color swatches, and a visual project grid.",
    tags: ["Bold", "Creative", "Visual"],
    accent: "#f472b6",
    bg: "#fafaf9",
    preview: "UIDesignerPreview",
    route: "/templates/ui-designer",
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    desc: "Matrix-style dark theme with glitch effects, certifications, and threat analysis sections.",
    tags: ["Dark", "Matrix", "Technical"],
    accent: "#00ff88",
    bg: "#050d05",
    preview: "CyberSecurityPreview",
    route: "/templates/cyber-security",
  },
  {
    id: "student",
    title: "Student Portfolio",
    desc: "Fresh minimal layout with academic timeline, coursework highlights, and internship showcase.",
    tags: ["Minimal", "Fresh", "Academic"],
    accent: "#a78bfa",
    bg: "#f8f7ff",
    preview: "StudentPreview",
    route: "/templates/student",
  },
];

export default function TemplateMarketplace() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

const handleUseTemplate = (templateId) => {
  const portfolioId = localStorage.getItem("portfolioId");

  if (!portfolioId) {
    alert("Please generate a portfolio first.");
    navigate("/PortfolioBuilder");
    return;
  }

  localStorage.setItem("selectedTemplate", templateId);

  navigate(`/portfolio/${portfolioId}/${templateId}`);
};

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e4de]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono { font-family: 'DM Mono', monospace; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.5s ease both; }
        .delay-1{animation-delay:0.05s} .delay-2{animation-delay:0.10s}
        .delay-3{animation-delay:0.15s} .delay-4{animation-delay:0.20s}
        .delay-5{animation-delay:0.25s}
        .card-hover { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-6px); }
      `}</style>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5 px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline group">
          <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
          <span className="font-syne font-extrabold text-[1rem] tracking-tight text-[#e8e4de]">Folio</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="font-mono text-[0.72rem] text-[#4a4a4a] hover:text-[#e8e4de] transition-colors no-underline">Dashboard</Link>
          <Link to="/builder" className="font-syne font-bold text-[0.78rem] bg-[#c8f135] hover:bg-[#d4f54e] text-[#0a0a0a] px-4 py-1.5 rounded-[6px] transition-all no-underline">
            Build portfolio
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 text-center fade-up">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#c8f135] mb-4">// template marketplace</p>
        <h1 className="font-syne font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.04em] leading-tight mb-4">
          Pick your style.<br />
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400, color: "#c8f135" }}>
            We fill in the rest.
          </span>
        </h1>
        <p className="font-mono text-[0.84rem] text-[#5a5a5a] max-w-[480px] mx-auto leading-[1.8]">
          5 professionally designed templates. Each one built for a different kind of developer. Pick one — your data fills it automatically.
        </p>
      </div>

      {/* Template grid */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((t, i) => (
  <div
    key={t.id}
    className={`card-hover fade-up delay-${i + 1} rounded-2xl overflow-hidden border cursor-pointer relative`}
    style={{ borderColor: hovered === t.id ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.08)" }}
    onClick={() => navigate(t.route)}          // ✅ click card → go to template
    onMouseEnter={() => setHovered(t.id)}
    onMouseLeave={() => setHovered(null)}
  >
    {/* thumbnail */}
    <div className="h-52 relative overflow-hidden" style={{ background: t.bg }}>
      <TemplateThumbnail template={t} />

      {/* hover overlay */}
      <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-200 ${hovered === t.id ? "opacity-100" : "opacity-0"}`}
        style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
        <button
          onClick={(e) => { e.stopPropagation(); navigate(t.route); }}
          className="font-mono text-[0.72rem] text-[#e8e4de] border border-white/30 hover:border-white/60 bg-transparent px-4 py-2 rounded-[6px] transition-all cursor-pointer">
          Preview
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleUseTemplate(t.id); }}
          className="font-syne font-bold text-[0.75rem] px-4 py-2 rounded-[6px] transition-all cursor-pointer border-none"
          style={{ background: t.accent, color: "#0a0a0a" }}>
          Use template
        </button>
      </div>
    </div>

    {/* info */}
    <div className="p-5 bg-[#0f0f0f]">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-syne font-bold text-[0.95rem] text-[#e8e4de] tracking-tight">{t.title}</h3>
        <div className="w-3 h-3 rounded-full shrink-0 mt-1" style={{ background: t.accent }} />
      </div>
      <p className="font-mono text-[0.7rem] text-[#5a5a5a] leading-[1.6] mb-3">{t.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {t.tags.map(tag => (
          <span key={tag} className="font-mono text-[0.6rem] text-[#4a4a4a] border border-white/8 px-2 py-0.5 rounded-[4px]">{tag}</span>
        ))}
      </div>
    </div>
  </div>
))}

          {/* Coming soon card */}
          <div className="card-hover fade-up delay-5 rounded-2xl overflow-hidden border border-dashed border-white/8 flex flex-col items-center justify-center min-h-[320px] gap-3 text-center p-8">
            <div className="w-10 h-10 rounded-xl border border-dashed border-white/15 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3a3a3a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </div>
            <p className="font-syne font-bold text-[0.88rem] text-[#2a2a2a]">More coming soon</p>
            <p className="font-mono text-[0.68rem] text-[#2a2a2a] max-w-[160px] leading-[1.6]">Freelancer, Academic, Startup Founder...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Mini thumbnails for each template

function TemplateThumbnail({ template }) {
  const { id, accent, bg } = template;

  if (id === "software-engineer") {
    return (
      <div className="p-4 h-full" style={{ background: "#0a0a0a" }}>
        <div className="flex items-center gap-1.5 mb-3">
          <div className="w-2 h-2 rounded-full bg-[#ff5c3a]" />
          <div className="w-2 h-2 rounded-full bg-[#ffbe2e]" />
          <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
          <div className="h-3 flex-1 rounded bg-[#1a1a1a] ml-2" />
        </div>
        <div className="flex gap-2 mb-3">
          <div className="w-12 h-12 rounded-full flex-shrink-0" style={{ background: `linear-gradient(135deg, #b09eff, ${accent})` }} />
          <div className="flex flex-col gap-1 justify-center">
            <div className="h-2.5 w-20 rounded" style={{ background: accent, opacity: 0.9 }} />
            <div className="h-1.5 w-28 rounded bg-[#2a2a2a]" />
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mb-3">
          {["React","Node","MongoDB","Docker"].map(s => (
            <div key={s} className="h-4 rounded px-1.5 font-mono text-[0.45rem] flex items-center"
              style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30` }}>{s}</div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[0,1,2,3].map(i => (
            <div key={i} className="rounded p-1.5" style={{ background: "#111111", border: "1px solid #1a1a1a" }}>
              <div className="h-1.5 w-12 rounded bg-[#2a2a2a] mb-1" />
              <div className="h-1 w-16 rounded bg-[#1a1a1a]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "data-scientist") {
    return (
      <div className="p-4 h-full" style={{ background: "#0f172a" }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg" style={{ background: `${accent}20`, border: `1px solid ${accent}40` }}>
            <div className="w-full h-full flex items-end justify-center gap-0.5 px-1 pb-1">
              {[60,90,45,75,55].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: accent, opacity: 0.8 }} />
              ))}
            </div>
          </div>
          <div>
            <div className="h-2 w-16 rounded mb-1" style={{ background: accent, opacity: 0.8 }} />
            <div className="h-1.5 w-24 rounded bg-[#1e293b]" />
          </div>
        </div>
        <div className="flex gap-2 mb-3">
          {[["Python","88%"],["ML","75%"],["SQL","92%"]].map(([label, pct]) => (
            <div key={label} className="flex-1 rounded p-1.5" style={{ background: "#1e293b" }}>
              <div className="font-mono text-[0.42rem] mb-1" style={{ color: accent }}>{label}</div>
              <div className="h-1 rounded-full bg-[#334155] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: pct, background: accent }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["#0f172a","#1e293b","#0f172a"].map((bg2, i) => (
            <div key={i} className="rounded p-2 border" style={{ background: bg2, borderColor: "#334155" }}>
              <div className="h-6 flex items-end gap-0.5">
                {[40,70,55,85,60,75].map((h,j) => (
                  <div key={j} className="flex-1 rounded-sm" style={{ height:`${h}%`, background: accent, opacity: 0.5 + i*0.15 }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "ui-designer") {
    return (
      <div className="p-4 h-full" style={{ background: "#fafaf9" }}>
        <div className="flex gap-2 mb-3">
          <div className="flex-1 h-16 rounded-xl" style={{ background: "#f0e6f7" }} />
          <div className="flex-1 h-16 rounded-xl" style={{ background: "#fde8f0" }} />
          <div className="flex-1 h-16 rounded-xl" style={{ background: "#e8f4fd" }} />
        </div>
        <div className="mb-2">
          <div className="h-4 w-24 rounded font-mono text-[0.5rem] bg-[#1a1a1a] flex items-center px-2 text-white mb-1.5">UI Designer</div>
          <div className="h-1.5 w-32 rounded bg-[#e5e5e5] mb-1" />
          <div className="h-1.5 w-24 rounded bg-[#e5e5e5]" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {["#f0e6f7","#fde8f0","#e8f4fd","#fef3e2"].map((c, i) => (
            <div key={i} className="rounded-xl h-10" style={{ background: c }} />
          ))}
        </div>
      </div>
    );
  }

  if (id === "cyber-security") {
    return (
      <div className="p-3 h-full font-mono" style={{ background: "#050d05" }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accent }} />
          <div className="text-[0.45rem]" style={{ color: accent }}>SECURE TERMINAL v2.1</div>
        </div>
        <div className="space-y-1 mb-2">
          {["> scanning vulnerabilities...","[OK] firewall active","[OK] encryption enabled","$ whoami → security_eng"].map((line, i) => (
            <div key={i} className="text-[0.45rem]" style={{ color: i === 0 ? accent : "#00aa55", opacity: 1 - i*0.1 }}>
              {line}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1">
          {[["CVE","0"],["Uptime","99.9%"],["Certs","4"],["CTF","12"]].map(([label, val]) => (
            <div key={label} className="rounded p-1.5 border" style={{ background: "#0a1a0a", borderColor: `${accent}25` }}>
              <div className="text-[0.4rem]" style={{ color: accent }}>{label}</div>
              <div className="text-[0.55rem] font-bold" style={{ color: accent }}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "student") {
    return (
      <div className="p-4 h-full" style={{ background: "#f8f7ff" }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full" style={{ background: `linear-gradient(135deg, ${accent}, #818cf8)` }} />
          <div>
            <div className="h-2.5 w-16 rounded mb-1" style={{ background: accent, opacity: 0.8 }} />
            <div className="h-1.5 w-24 rounded bg-[#e2e0f0]" />
          </div>
        </div>
        <div className="space-y-1.5 mb-3">
          {["Computer Science — 2021-2025","Internship at TechCorp — 2024","Hackathon Winner — 2023"].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
              <div className="h-1.5 flex-1 rounded bg-[#e2e0f0]" />
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          {["Python","React","Figma","SQL"].map(s => (
            <div key={s} className="h-5 rounded-full px-2 text-[0.42rem] flex items-center font-mono"
              style={{ background: `${accent}15`, color: accent, border: `1px solid ${accent}25` }}>{s}</div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
