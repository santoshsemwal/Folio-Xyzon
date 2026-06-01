import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axios";

export default function PortfolioPreview() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [copied, setCopied]       = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [customPhoto, setCustomPhoto]     = useState(null);  // user uploaded profile photo
  const [photoHover, setPhotoHover]       = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        if (!id) { setError("Missing portfolio id in URL"); setLoading(false); return; }
        const { data } = await API.get(`/portfolio/${id}`);
        setPortfolio(data);
      } catch (err) {
        console.log(err);
        setError("Portfolio not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, [id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // handle custom profile photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCustomPhoto(ev.target.result); // base64 URL
    reader.readAsDataURL(file);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-[#c8f135]/20 border-t-[#c8f135] rounded-full animate-spin" />
          <p style={{ fontFamily: "'DM Mono', monospace" }} className="text-[0.75rem] text-[#4a4a4a] tracking-[0.1em] uppercase">
            Building your portfolio...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <p style={{ fontFamily: "'DM Mono', monospace" }} className="text-[0.78rem] text-[#ff5c3a]">{error}</p>
      </div>
    );
  }

  const NAV_LINKS = [
    { id: "about",      label: "About" },
    { id: "academics",  label: "Academics" },
    { id: "experience", label: "Experience" },
    { id: "projects",   label: "Projects" },
    { id: "internship", label: "Internship" },
  ];

  const scrollTo = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e8e4de]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Playfair+Display:ital,wght@0,700;1,400;1,700&display=swap');

        * { box-sizing: border-box; }

        .font-syne    { font-family: 'Syne', sans-serif; }
        .font-mono    { font-family: 'DM Mono', monospace; }
        .font-play    { font-family: 'Playfair Display', serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideRight {
          from { width: 0; }
          to   { width: 100%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(1);    opacity: 0.6; }
          100% { transform: scale(1.5);  opacity: 0; }
        }

        .animate-fadeUp  { animation: fadeUp  0.7s ease both; }
        .animate-fadeIn  { animation: fadeIn  0.5s ease both; }
        .animate-float   { animation: float   4s ease-in-out infinite; }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }

        .section-divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, #c8f135, transparent);
          margin-bottom: 2rem;
        }

        .glow-accent {
          box-shadow: 0 0 20px rgba(200, 241, 53, 0.15);
        }

        .card-hover {
          transition: all 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(200,241,53,0.15);
        }

        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #c8f135;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .tag {
          background: rgba(200, 241, 53, 0.08);
          border: 1px solid rgba(200, 241, 53, 0.15);
          color: #c8f135;
          font-family: 'DM Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.06em;
          padding: 0.25rem 0.65rem;
          border-radius: 4px;
        }

        .tag-purple {
          background: rgba(176, 158, 255, 0.08);
          border: 1px solid rgba(176, 158, 255, 0.15);
          color: #b09eff;
        }
        .tag-coral {
          background: rgba(255, 92, 58, 0.08);
          border: 1px solid rgba(255, 92, 58, 0.15);
          color: #ff5c3a;
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(200,241,53,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,241,53,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .noise-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #c8f135; }
      `}</style>

      {/* ── Top publish bar ── */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 no-underline group">
              <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
              <span className="font-syne font-extrabold text-[0.95rem] tracking-tight text-[#e8e4de]">Folio</span>
            </Link>
            <span className="text-white/10 mx-1">·</span>
            <span className="font-mono text-[0.65rem] text-[#3a3a3a] tracking-[0.08em] uppercase hidden sm:block">Preview</span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)}
                className={`nav-link font-mono text-[0.7rem] uppercase tracking-[0.06em] bg-transparent border-none cursor-pointer transition-colors duration-200 pb-0.5 ${activeSection === link.id ? "text-[#c8f135] active" : "text-[#4a4a4a] hover:text-[#e8e4de]"}`}>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={handleCopy}
              className="font-mono text-[0.68rem] text-[#4a4a4a] hover:text-[#e8e4de] bg-transparent border border-white/8 hover:border-white/15 px-3 py-1.5 rounded-[5px] transition-all cursor-pointer hidden sm:block">
              {copied ? "✓ Copied" : "Copy link"}
            </button>
            <Link to="/builder"
              className="font-mono text-[0.68rem] text-[#4a4a4a] hover:text-[#e8e4de] border border-white/8 hover:border-white/15 px-3 py-1.5 rounded-[5px] transition-all no-underline">
              Edit
            </Link>
            <button className="font-syne font-bold text-[0.75rem] bg-[#c8f135] hover:bg-[#d4f54e] text-[#050505] px-4 py-1.5 rounded-[5px] border-none cursor-pointer transition-all active:scale-95">
              Publish
            </button>
          </div>
        </div>
      </div>

      {/* ── HERO SECTION ── */}
      <section id="hero" className="relative min-h-screen flex items-center pt-14 grid-bg overflow-hidden">
        {/* noise overlay */}
        <div className="noise-overlay absolute inset-0" />

        {/* decorative circles */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #c8f135 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full opacity-[0.03]"
          style={{ background: "radial-gradient(circle, #b09eff 0%, transparent 70%)" }} />

        <div className="max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div className="animate-fadeUp">
              <div className="flex items-center gap-2 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8f135] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c8f135]" />
                </span>
                <span className="font-mono text-[0.65rem] text-[#c8f135] tracking-[0.12em] uppercase">
                  Available for opportunities
                </span>
              </div>

              <h1 className="font-syne font-extrabold text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.04em] text-[#e8e4de] mb-4">
                {portfolio.name || "Your Name"}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-[#c8f135]" />
                <p className="font-play italic text-[1.1rem] text-[#c8f135]">
                  {portfolio.bio?.split(".")[0] || "Full Stack Developer"}
                </p>
              </div>

              <p className="font-mono text-[0.82rem] text-[#6a6a6a] leading-[1.8] max-w-[480px] mb-8">
                {portfolio.bio || "Passionate developer building impactful digital experiences."}
              </p>

              {/* contact row */}
              <div className="flex flex-wrap gap-3 mb-8">
                {portfolio.location && (
                  <span className="font-mono text-[0.7rem] text-[#4a4a4a] flex items-center gap-1.5">
                    <span className="text-[#c8f135]">📍</span> {portfolio.location}
                  </span>
                )}
                {portfolio.email && (
                  <span className="font-mono text-[0.7rem] text-[#4a4a4a] flex items-center gap-1.5">
                    <span className="text-[#c8f135]">✉</span> {portfolio.email}
                  </span>
                )}
              </div>

              {/* CTA buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                {portfolio.githubUrl && (
                  <a href={portfolio.githubUrl} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#e8e4de] hover:bg-white text-[#050505] font-syne font-bold text-[0.8rem] px-5 py-2.5 rounded-[6px] transition-all no-underline active:scale-95">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                    GitHub
                  </a>
                )}
                {portfolio.linkedinUrl && (
                  <a href={portfolio.linkedinUrl} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-transparent border border-white/15 hover:border-white/30 text-[#e8e4de] font-syne font-bold text-[0.8rem] px-5 py-2.5 rounded-[6px] transition-all no-underline active:scale-95">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* Right — avatar + stats */}
            <div className="flex flex-col items-center gap-6 animate-fadeUp delay-300">
              {/* ── Clickable profile photo with upload ── */}
              <div className="relative animate-float">
                {/* glow ring */}
                <div className="absolute inset-0 rounded-full"
                  style={{ background: "radial-gradient(circle, rgba(200,241,53,0.2) 0%, transparent 70%)", transform: "scale(1.3)" }} />

                {/* photo wrapper — click to upload */}
                <label
                  className="relative block w-40 h-40 rounded-full cursor-pointer z-10 group/photo"
                  onMouseEnter={() => setPhotoHover(true)}
                  onMouseLeave={() => setPhotoHover(false)}
                >
                  {/* hidden file input */}
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-30 rounded-full"
                    onChange={handlePhotoUpload}
                  />

                  {/* photo display */}
                  {customPhoto ? (
                    <img src={customPhoto} alt="Profile"
                      className="w-40 h-40 rounded-full object-cover border-2 border-[#c8f135]/40" />
                  ) : portfolio.avatarUrl ? (
                    <img src={portfolio.avatarUrl} alt={portfolio.name}
                      className="w-40 h-40 rounded-full object-cover border-2 border-white/10" />
                  ) : (
                    <div className="w-40 h-40 rounded-full border-2 border-white/10"
                      style={{ background: "linear-gradient(135deg, #b09eff 0%, #c8f135 100%)" }} />
                  )}

                  {/* hover overlay — shows upload prompt */}
                  <div className={`absolute inset-0 rounded-full flex flex-col items-center justify-center gap-1.5 transition-all duration-200 ${photoHover ? "opacity-100" : "opacity-0"}`}
                    style={{ background: "rgba(5,5,5,0.75)", backdropFilter: "blur(4px)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8f135" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    <span style={{ fontFamily: "'DM Mono', monospace" }}
                      className="text-[0.6rem] text-[#c8f135] tracking-[0.06em] uppercase text-center px-2">
                      {customPhoto ? "Change photo" : "Upload photo"}
                    </span>
                  </div>
                </label>

                {/* accent dot — green if custom photo uploaded, white otherwise */}
                <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-[#050505] z-20 transition-colors duration-300 ${customPhoto ? "bg-[#c8f135]" : "bg-white/30"}`} />

                {/* "custom photo" badge when uploaded */}
                {customPhoto && (
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span style={{ fontFamily: "'DM Mono', monospace" }}
                      className="text-[0.58rem] text-[#c8f135] tracking-[0.06em] uppercase flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-[#c8f135]" />
                      Custom photo
                    </span>
                  </div>
                )}
              </div>

              {/* stats row */}
              <div className="grid grid-cols-3 gap-4 w-full max-w-[320px]">
                {[
                  { num: portfolio.projects?.length || 0,  label: "Projects" },
                  { num: portfolio.skills?.length || 0,    label: "Skills" },
                  { num: portfolio.experience?.length || 0, label: "Roles" },
                ].map(stat => (
                  <div key={stat.label} className="bg-[#0f0f0f] border border-white/6 rounded-xl p-4 text-center">
                    <div className="font-syne font-extrabold text-[1.8rem] text-[#c8f135] tracking-tight leading-none">{stat.num}</div>
                    <div className="font-mono text-[0.6rem] text-[#4a4a4a] uppercase tracking-[0.08em] mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* skills preview */}
              {portfolio.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 justify-center max-w-[320px]">
                  {portfolio.skills.slice(0, 8).map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                  {portfolio.skills.length > 8 && (
                    <span className="tag">+{portfolio.skills.length - 8} more</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fadeIn delay-500">
          <span className="font-mono text-[0.6rem] text-[#3a3a3a] uppercase tracking-[0.1em]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#c8f135]/40 to-transparent" />
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section id="about" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="01" title="About Me" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="font-mono text-[0.85rem] text-[#7a7a7a] leading-[1.9] mb-6">
                {portfolio.bio || "A passionate developer who loves building great products."}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {portfolio.email && (
                  <InfoRow label="Email" value={portfolio.email} />
                )}
                {portfolio.location && (
                  <InfoRow label="Location" value={portfolio.location} />
                )}
                {portfolio.githubUsername && (
                  <InfoRow label="GitHub" value={`@${portfolio.githubUsername}`} />
                )}
                <InfoRow label="Status" value="Open to work" accent />
              </div>
            </div>
            {/* Skills full list */}
            {portfolio.skills?.length > 0 && (
              <div className="bg-[#0a0a0a] border border-white/6 rounded-2xl p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">Technical Skills</p>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills.map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── ACADEMICS SECTION ── */}
      <section id="academics" className="py-24 border-t border-white/5 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="02" title="Academics" />
          {portfolio.education?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.education.map((edu, i) => (
                <div key={i} className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6 relative overflow-hidden">
                  {/* accent line */}
                  <div className="absolute top-0 left-0 w-full h-[2px]"
                    style={{ background: "linear-gradient(90deg, #c8f135, transparent)" }} />
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#c8f135]/10 border border-[#c8f135]/20 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8f135" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    </div>
                    {edu.period && <span className="font-mono text-[0.65rem] text-[#3a3a3a]">{edu.period}</span>}
                  </div>
                  <h3 className="font-syne font-bold text-[1rem] text-[#e8e4de] mb-1">{edu.school || "University"}</h3>
                  <p className="font-mono text-[0.75rem] text-[#c8f135]">{edu.degree || "Degree"}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState text="No education data extracted from resume." />
          )}
        </div>
      </section>

      {/* ── EXPERIENCE SECTION ── */}
      <section id="experience" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="03" title="Experience" />
          {portfolio.experience?.length > 0 ? (
            <div className="relative">
              {/* timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#c8f135]/40 via-[#c8f135]/10 to-transparent hidden md:block" />
              <div className="flex flex-col gap-8">
                {portfolio.experience.map((exp, i) => (
                  <div key={i} className="card-hover md:pl-12 relative">
                    {/* timeline dot */}
                    <div className="absolute left-0 top-6 w-8 h-8 rounded-full bg-[#0f0f0f] border border-[#c8f135]/40 items-center justify-center hidden md:flex">
                      <div className="w-2 h-2 rounded-full bg-[#c8f135]" />
                    </div>
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6 hover:border-[#c8f135]/20 transition-all">
                      <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                        <div>
                          <h3 className="font-syne font-bold text-[1rem] text-[#e8e4de] mb-0.5">{exp.role || "Role"}</h3>
                          <p className="font-mono text-[0.72rem] text-[#c8f135]">{exp.company || "Company"}</p>
                        </div>
                        {exp.period && (
                          <span className="tag">{exp.period}</span>
                        )}
                      </div>
                      {exp.desc && (
                        <p className="font-mono text-[0.75rem] text-[#6a6a6a] leading-[1.7] mb-3">{exp.desc}</p>
                      )}
                      {exp.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tags.map(tag => (
                            <span key={tag} className="tag tag-purple">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <EmptyState text="No experience data extracted from resume." />
          )}
        </div>
      </section>

      {/* ── INTERNSHIP SECTION ── */}
      <section id="internship" className="py-24 border-t border-white/5 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="04" title="Internships" />
          {portfolio.experience?.filter(e =>
            e.role?.toLowerCase().includes("intern") ||
            e.company?.toLowerCase().includes("intern")
          ).length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.experience
                .filter(e =>
                  e.role?.toLowerCase().includes("intern") ||
                  e.company?.toLowerCase().includes("intern")
                )
                .map((intern, i) => (
                  <div key={i} className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[2px]"
                      style={{ background: "linear-gradient(90deg, #b09eff, transparent)" }} />
                    <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
                      <div className="w-10 h-10 rounded-xl bg-[#b09eff]/10 border border-[#b09eff]/20 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b09eff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                      </div>
                      {intern.period && <span className="tag tag-purple">{intern.period}</span>}
                    </div>
                    <h3 className="font-syne font-bold text-[0.95rem] text-[#e8e4de] mb-1">{intern.role}</h3>
                    <p className="font-mono text-[0.72rem] text-[#b09eff] mb-3">{intern.company}</p>
                    {intern.desc && (
                      <p className="font-mono text-[0.73rem] text-[#6a6a6a] leading-[1.7]">{intern.desc}</p>
                    )}
                  </div>
                ))}
            </div>
          ) : (
            /* show all experience as internships if none tagged */
            <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-8 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#b09eff]/10 border border-[#b09eff]/15 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b09eff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <p className="font-mono text-[0.75rem] text-[#4a4a4a] mb-2">No internship roles detected</p>
              <p className="font-mono text-[0.65rem] text-[#2a2a2a]">Roles with "intern" in the title will appear here automatically</p>
            </div>
          )}
        </div>
      </section>

      {/* ── PROJECTS SECTION ── */}
      <section id="projects" className="py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="05" title="Projects" />
          {portfolio.projects?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {portfolio.projects.map((proj, i) => (
                <a key={i} href={proj.url} target="_blank" rel="noreferrer"
                  className="card-hover block bg-[#0f0f0f] border border-white/6 rounded-2xl overflow-hidden no-underline group">
                  {/* top color bar */}
                  <div className="h-1" style={{ background: `linear-gradient(90deg, ${i % 3 === 0 ? "#c8f135" : i % 3 === 1 ? "#b09eff" : "#ff5c3a"}, transparent)` }} />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-syne font-bold text-[0.88rem] text-[#e8e4de] group-hover:text-[#c8f135] transition-colors leading-tight">
                        {proj.name}
                      </h3>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5 group-hover:stroke-[#c8f135] transition-colors"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </div>
                    <p className="font-mono text-[0.7rem] text-[#5a5a5a] leading-[1.6] mb-4 line-clamp-2">{proj.desc}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {proj.language && (
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full" style={{ background: i % 3 === 0 ? "#c8f135" : i % 3 === 1 ? "#b09eff" : "#ff5c3a" }} />
                            <span className="font-mono text-[0.62rem]" style={{ color: i % 3 === 0 ? "#c8f135" : i % 3 === 1 ? "#b09eff" : "#ff5c3a" }}>{proj.language}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 font-mono text-[0.62rem] text-[#3a3a3a]">
                        <span>★ {proj.stars}</span>
                        <span>⑂ {proj.forks}</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <EmptyState text="No GitHub repositories found." />
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 border-t border-white/5 bg-[#050505]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-[3px] bg-[#c8f135]" />
            <span className="font-syne font-bold text-[0.85rem] text-[#e8e4de]">{portfolio.name}</span>
          </div>
          <p className="font-mono text-[0.65rem] text-[#2a2a2a] text-center">
            Built with Folio · {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-3">
            {portfolio.githubUrl && (
              <a href={portfolio.githubUrl} target="_blank" rel="noreferrer"
                className="font-mono text-[0.68rem] text-[#3a3a3a] hover:text-[#c8f135] transition-colors no-underline">GitHub</a>
            )}
            {portfolio.linkedinUrl && (
              <a href={portfolio.linkedinUrl} target="_blank" rel="noreferrer"
                className="font-mono text-[0.68rem] text-[#3a3a3a] hover:text-[#c8f135] transition-colors no-underline">LinkedIn</a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Helper components ────────────────────────────────────────────────────────

function SectionHeader({ label, title }) {
  return (
    <div className="mb-12">
      <span style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-[0.62rem] text-[#c8f135] tracking-[0.12em] uppercase mb-2 block">
        {label} —
      </span>
      <h2 style={{ fontFamily: "'Syne', sans-serif" }}
        className="font-extrabold text-[clamp(1.8rem,3vw,2.8rem)] tracking-[-0.04em] text-[#e8e4de] leading-tight">
        {title}
      </h2>
      <div className="section-divider mt-4" />
    </div>
  );
}

function InfoRow({ label, value, accent }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-3">
      <p style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-[0.58rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-1">{label}</p>
      <p style={{ fontFamily: "'DM Mono', monospace" }}
        className={`text-[0.75rem] truncate ${accent ? "text-[#c8f135]" : "text-[#7a7a7a]"}`}>{value}</p>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="bg-[#0a0a0a] border border-white/5 border-dashed rounded-2xl p-12 text-center">
      <p style={{ fontFamily: "'DM Mono', monospace" }} className="text-[0.75rem] text-[#3a3a3a]">{text}</p>
    </div>
  );
}