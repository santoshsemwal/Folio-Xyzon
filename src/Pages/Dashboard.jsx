import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);
  const [user, setUser]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token) { navigate("/login"); return; }
    if (savedUser) setUser(JSON.parse(savedUser));

    const fetchData = async () => {
      try {
        // fetch user's portfolio
        const { data } = await API.get("/portfolio/me");
        setPortfolio(data.portfolio);
      } catch (err) {
        // no portfolio yet — that's fine
        if (err.response?.status !== 404) {
          setError("Failed to load portfolio data.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authchange"));
    navigate("/");
  };

  const TABS = [
    { id: "overview",   label: "Overview",   icon: <GridIcon /> },
    { id: "resume",     label: "Resume Data", icon: <FileIcon /> },
    { id: "github",     label: "GitHub",      icon: <GithubIcon /> },
    { id: "portfolio",  label: "Portfolio",   icon: <EyeIcon /> },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#c8f135]/20 border-t-[#c8f135] rounded-full animate-spin" />
          <p className="font-mono text-[0.72rem] text-[#3a3a3a] tracking-[0.08em] uppercase">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e8e4de]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono { font-family: 'DM Mono', monospace; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.4s ease both; }
        .delay-1 { animation-delay: 0.05s; }
        .delay-2 { animation-delay: 0.10s; }
        .delay-3 { animation-delay: 0.15s; }
        .delay-4 { animation-delay: 0.20s; }
        .card-hover { transition: all 0.25s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(200,241,53,0.1); }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; border-radius: 2px; }
      `}</style>

      {/* ── Sidebar ── */}
      <div className="fixed left-0 top-0 bottom-0 w-60 bg-[#080808] border-r border-white/5 flex flex-col z-40">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2 no-underline group">
            <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
            <span className="font-syne font-extrabold text-[1rem] tracking-tight text-[#e8e4de]">Folio</span>
          </Link>
        </div>

        {/* User info */}
        <div className="px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-syne font-bold text-[0.85rem] text-[#050505] shrink-0"
              style={{ background: "linear-gradient(135deg, #c8f135, #b09eff)" }}>
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="overflow-hidden">
              <p className="font-syne font-bold text-[0.82rem] text-[#e8e4de] truncate">{user?.name || "User"}</p>
              <p className="font-mono text-[0.62rem] text-[#3a3a3a] truncate">{user?.email || ""}</p>
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] transition-all duration-150 cursor-pointer border-none text-left ${
                activeTab === tab.id
                  ? "bg-[#c8f135]/10 text-[#c8f135]"
                  : "bg-transparent text-[#4a4a4a] hover:bg-white/4 hover:text-[#e8e4de]"
              }`}>
              <span className="shrink-0">{tab.icon}</span>
              <span className="font-mono text-[0.72rem] tracking-[0.04em]">{tab.label}</span>
              {activeTab === tab.id && (
                <span className="ml-auto w-1 h-1 rounded-full bg-[#c8f135]" />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="px-3 py-4 border-t border-white/5 flex flex-col gap-1">
          <Link to="/PortfolioBuilder"
            className="flex items-center gap-3 px-3 py-2.5 rounded-[8px] bg-[#c8f135]/10 hover:bg-[#c8f135]/20 text-[#c8f135] transition-all no-underline">
            <PlusIcon />
            <span className="font-mono text-[0.72rem] tracking-[0.04em]">New Portfolio</span>
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] bg-transparent hover:bg-[#ff5c3a]/10 text-[#4a4a4a] hover:text-[#ff5c3a] transition-all cursor-pointer border-none text-left">
            <LogoutIcon />
            <span className="font-mono text-[0.72rem] tracking-[0.04em]">Logout</span>
          </button>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="ml-60 min-h-screen">

        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-[#050505]/90 backdrop-blur-xl border-b border-white/5 px-8 h-14 flex items-center justify-between">
          <div>
            <h1 className="font-syne font-bold text-[0.95rem] text-[#e8e4de]">
              {TABS.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          {portfolio && (
            <Link to={`/portfolio/${portfolio._id}`}
              className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] text-[#050505] font-syne font-bold text-[0.75rem] px-4 py-1.5 rounded-[6px] transition-all no-underline active:scale-95">
              <EyeIcon size={12} /> View Portfolio
            </Link>
          )}
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-6 bg-[#ff5c3a]/10 border border-[#ff5c3a]/20 rounded-xl px-4 py-3 font-mono text-[0.72rem] text-[#ff5c3a]">
              {error}
            </div>
          )}

          {/* ── NO PORTFOLIO STATE ── */}
          {!portfolio && !loading && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center fade-up">
              <div className="w-16 h-16 rounded-2xl bg-[#c8f135]/10 border border-[#c8f135]/20 flex items-center justify-center mb-5">
                <FileIcon size={28} color="#c8f135" />
              </div>
              <h2 className="font-syne font-extrabold text-[1.5rem] tracking-tight text-[#e8e4de] mb-2">
                No portfolio yet
              </h2>
              <p className="font-mono text-[0.76rem] text-[#4a4a4a] max-w-[300px] leading-[1.7] mb-6">
                Upload your resume, connect GitHub and LinkedIn to generate your first portfolio.
              </p>
              <Link to="/PortfolioBuilder"
                className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] text-[#050505] font-syne font-bold text-[0.85rem] px-6 py-3 rounded-[8px] transition-all no-underline active:scale-95">
                <PlusIcon /> Build my portfolio
              </Link>
            </div>
          )}

          {portfolio && (
            <>
              {/* ══ OVERVIEW TAB ══ */}
              {activeTab === "overview" && (
                <div className="fade-up">
                  {/* Stats row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: "Skills",      value: portfolio.skills?.length      || 0, color: "#c8f135",  icon: <StarIcon /> },
                      { label: "Projects",    value: portfolio.projects?.length    || 0, color: "#b09eff",  icon: <GithubIcon /> },
                      { label: "Experience",  value: portfolio.experience?.length  || 0, color: "#ff5c3a",  icon: <BriefcaseIcon /> },
                      { label: "Education",   value: portfolio.education?.length   || 0, color: "#38f9d7",  icon: <AcademicIcon /> },
                    ].map((stat, i) => (
                      <div key={stat.label} className={`card-hover fade-up delay-${i + 1} bg-[#0f0f0f] border border-white/6 rounded-2xl p-5 relative overflow-hidden`}>
                        <div className="absolute top-0 left-0 w-full h-[2px]"
                          style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }} />
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: `${stat.color}15`, color: stat.color }}>
                            {stat.icon}
                          </div>
                        </div>
                        <div className="font-syne font-extrabold text-[2rem] tracking-tight leading-none mb-1"
                          style={{ color: stat.color }}>{stat.value}</div>
                        <div className="font-mono text-[0.65rem] text-[#3a3a3a] uppercase tracking-[0.08em]">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Profile + Sources row */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

                    {/* Profile summary */}
                    <div className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">Profile</p>
                      <div className="flex items-center gap-3 mb-4">
                        {portfolio.avatarUrl ? (
                          <img src={portfolio.avatarUrl} alt={portfolio.name}
                            className="w-12 h-12 rounded-full object-cover border border-white/10" />
                        ) : (
                          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center font-syne font-bold text-[#050505] text-[1rem]"
                            style={{ background: "linear-gradient(135deg, #c8f135, #b09eff)" }}>
                            {portfolio.name?.[0]?.toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="font-syne font-bold text-[0.9rem] text-[#e8e4de]">{portfolio.name || "—"}</p>
                          <p className="font-mono text-[0.65rem] text-[#c8f135]">{portfolio.bio?.slice(0, 40)}...</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        {[
                          { label: "Email",    value: portfolio.email    || "—" },
                          { label: "Phone",    value: portfolio.phone    || "—" },
                          { label: "Location", value: portfolio.location || "—" },
                        ].map(row => (
                          <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-white/4 last:border-0">
                            <span className="font-mono text-[0.62rem] text-[#3a3a3a] uppercase tracking-[0.06em]">{row.label}</span>
                            <span className="font-mono text-[0.7rem] text-[#7a7a7a] truncate max-w-[140px]">{row.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Data sources */}
                    <div className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">Data Sources</p>
                      <div className="flex flex-col gap-3">
                        {[
                          { label: "Resume", icon: <FileIcon size={14} />, value: "PDF parsed", color: "#c8f135", done: true },
                          { label: "GitHub", icon: <GithubIcon size={14} />, value: portfolio.githubUsername ? `@${portfolio.githubUsername}` : "—", color: "#b09eff", done: !!portfolio.githubUsername },
                          { label: "LinkedIn", icon: <LinkedinIcon size={14} />, value: portfolio.linkedinUrl ? "Connected" : "Not added", color: "#ff5c3a", done: !!portfolio.linkedinUrl },
                        ].map(source => (
                          <div key={source.label} className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0a0a] border border-white/4">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                              style={{ background: `${source.color}15`, color: source.color }}>
                              {source.icon}
                            </div>
                            <div className="flex-1">
                              <p className="font-mono text-[0.7rem] text-[#e8e4de]">{source.label}</p>
                              <p className="font-mono text-[0.62rem] text-[#4a4a4a]">{source.value}</p>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${source.done ? "bg-[#c8f135]" : "bg-[#2a2a2a]"}`} />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Portfolio card */}
                    <div className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-[2px]"
                        style={{ background: "linear-gradient(90deg, #c8f135, transparent)" }} />
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">Portfolio</p>
                      <div className="flex flex-col gap-3 mb-5">
                        {[
                          { label: "ID",      value: portfolio._id?.slice(-8) || "—" },
                          { label: "Status",  value: portfolio.isPublished ? "Published" : "Draft" },
                          { label: "Updated", value: new Date(portfolio.updatedAt).toLocaleDateString() },
                        ].map(row => (
                          <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-white/4 last:border-0">
                            <span className="font-mono text-[0.62rem] text-[#3a3a3a] uppercase tracking-[0.06em]">{row.label}</span>
                            <span className={`font-mono text-[0.7rem] ${row.label === "Status" && !portfolio.isPublished ? "text-[#ffbe2e]" : row.label === "Status" ? "text-[#c8f135]" : "text-[#7a7a7a]"}`}>
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col gap-2">
                        <Link to={`/portfolio/${portfolio._id}`}
                          className="flex items-center justify-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] text-[#050505] font-syne font-bold text-[0.75rem] py-2 rounded-[7px] transition-all no-underline active:scale-95">
                          <EyeIcon size={13} /> Preview
                        </Link>
                        <Link to="/builder"
                          className="flex items-center justify-center gap-2 bg-transparent border border-white/10 hover:border-white/20 text-[#6a6a6a] hover:text-[#e8e4de] font-mono text-[0.72rem] py-2 rounded-[7px] transition-all no-underline">
                          Regenerate
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Skills overview */}
                  {portfolio.skills?.length > 0 && (
                    <div className="card-hover bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">
                        Skills extracted from resume
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {portfolio.skills.map(skill => (
                          <span key={skill}
                            className="font-mono text-[0.65rem] text-[#c8f135] bg-[#c8f135]/8 border border-[#c8f135]/15 px-2.5 py-1 rounded-[5px]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ══ RESUME DATA TAB ══ */}
              {activeTab === "resume" && (
                <div className="fade-up space-y-6">
                  {/* Basic info */}
                  <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-5">Extracted Information</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { label: "Full Name", value: portfolio.name    || "Not extracted" },
                        { label: "Email",     value: portfolio.email   || "Not extracted" },
                        { label: "Phone",     value: portfolio.phone   || "Not extracted" },
                      ].map(field => (
                        <div key={field.label} className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
                          <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-1.5">{field.label}</p>
                          <p className="font-mono text-[0.78rem] text-[#e8e4de]">{field.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  {portfolio.skills?.length > 0 && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a]">Skills</p>
                        <span className="font-mono text-[0.62rem] text-[#c8f135] bg-[#c8f135]/10 px-2 py-0.5 rounded-[4px]">
                          {portfolio.skills.length} found
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {portfolio.skills.map(skill => (
                          <span key={skill}
                            className="font-mono text-[0.68rem] text-[#c8f135] bg-[#c8f135]/8 border border-[#c8f135]/15 px-3 py-1.5 rounded-[6px]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experience */}
                  {portfolio.experience?.length > 0 && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-5">Work Experience</p>
                      <div className="flex flex-col gap-4">
                        {portfolio.experience.map((exp, i) => (
                          <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
                            <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                              <div>
                                <p className="font-syne font-bold text-[0.88rem] text-[#e8e4de]">{exp.role || "—"}</p>
                                <p className="font-mono text-[0.7rem] text-[#c8f135]">{exp.company || "—"}</p>
                              </div>
                              {exp.period && (
                                <span className="font-mono text-[0.62rem] text-[#3a3a3a] bg-[#111] border border-white/5 px-2 py-0.5 rounded-[4px]">
                                  {exp.period}
                                </span>
                              )}
                            </div>
                            {exp.desc && <p className="font-mono text-[0.72rem] text-[#5a5a5a] leading-[1.65]">{exp.desc}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {portfolio.education?.length > 0 && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-5">Education</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {portfolio.education.map((edu, i) => (
                          <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
                            <p className="font-syne font-bold text-[0.88rem] text-[#e8e4de] mb-0.5">{edu.school || "—"}</p>
                            <p className="font-mono text-[0.7rem] text-[#c8f135] mb-1">{edu.degree || "—"}</p>
                            {edu.period && <p className="font-mono text-[0.62rem] text-[#3a3a3a]">{edu.period}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Raw resume text */}
                  {portfolio.rawInputs?.resumeText && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a]">Raw Resume Text</p>
                        <span className="font-mono text-[0.6rem] text-[#3a3a3a]">
                          {portfolio.rawInputs.resumeText.length} chars
                        </span>
                      </div>
                      <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4 max-h-48 overflow-y-auto">
                        <pre className="font-mono text-[0.65rem] text-[#4a4a4a] leading-[1.7] whitespace-pre-wrap">
                          {portfolio.rawInputs.resumeText.slice(0, 1000)}
                          {portfolio.rawInputs.resumeText.length > 1000 && "\n\n... (truncated)"}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ══ GITHUB TAB ══ */}
              {activeTab === "github" && (
                <div className="fade-up space-y-6">
                  {/* GitHub profile */}
                  <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-5">GitHub Profile</p>
                    <div className="flex items-center gap-4 mb-5">
                      {portfolio.avatarUrl && (
                        <img src={portfolio.avatarUrl} alt={portfolio.githubUsername}
                          className="w-14 h-14 rounded-full border border-white/10" />
                      )}
                      <div>
                        <p className="font-syne font-bold text-[1rem] text-[#e8e4de]">@{portfolio.githubUsername || "—"}</p>
                        <p className="font-mono text-[0.72rem] text-[#5a5a5a] mt-0.5">{portfolio.bio || "—"}</p>
                        {portfolio.location && (
                          <p className="font-mono text-[0.65rem] text-[#3a3a3a] mt-1">📍 {portfolio.location}</p>
                        )}
                      </div>
                      {portfolio.githubUrl && (
                        <a href={portfolio.githubUrl} target="_blank" rel="noreferrer"
                          className="ml-auto inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-[#b09eff] border border-[#b09eff]/20 bg-[#b09eff]/8 hover:bg-[#b09eff]/15 px-3 py-1.5 rounded-[6px] transition-all no-underline">
                          <ExternalIcon /> View GitHub
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Repos */}
                  {portfolio.projects?.length > 0 && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-5">
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a]">Repositories</p>
                        <span className="font-mono text-[0.62rem] text-[#b09eff] bg-[#b09eff]/10 px-2 py-0.5 rounded-[4px]">
                          {portfolio.projects.length} fetched
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {portfolio.projects.map((proj, i) => (
                          <a key={i} href={proj.url} target="_blank" rel="noreferrer"
                            className="card-hover block bg-[#0a0a0a] border border-white/5 hover:border-[#b09eff]/20 rounded-xl p-4 no-underline group">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <p className="font-mono text-[0.78rem] text-[#e8e4de] group-hover:text-[#b09eff] transition-colors">{proj.name}</p>
                              <ExternalIcon color="#3a3a3a" />
                            </div>
                            <p className="font-mono text-[0.65rem] text-[#4a4a4a] leading-[1.6] mb-3 line-clamp-2">{proj.desc || "No description"}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                {proj.language && (
                                  <>
                                    <div className="w-2 h-2 rounded-full bg-[#b09eff]" />
                                    <span className="font-mono text-[0.6rem] text-[#b09eff]">{proj.language}</span>
                                  </>
                                )}
                              </div>
                              <div className="flex items-center gap-3 font-mono text-[0.6rem] text-[#3a3a3a]">
                                <span>★ {proj.stars}</span>
                                <span>⑂ {proj.forks}</span>
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* LinkedIn */}
                  {portfolio.linkedinUrl && (
                    <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-6">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">LinkedIn</p>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#ff5c3a]/10 border border-[#ff5c3a]/20 flex items-center justify-center">
                          <LinkedinIcon size={14} color="#ff5c3a" />
                        </div>
                        <p className="font-mono text-[0.75rem] text-[#7a7a7a] flex-1 truncate">{portfolio.linkedinUrl}</p>
                        <a href={portfolio.linkedinUrl} target="_blank" rel="noreferrer"
                          className="font-mono text-[0.68rem] text-[#ff5c3a] border border-[#ff5c3a]/20 bg-[#ff5c3a]/8 hover:bg-[#ff5c3a]/15 px-3 py-1.5 rounded-[6px] transition-all no-underline">
                          Open
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ══ PORTFOLIO TAB ══ */}
              {activeTab === "portfolio" && (
                <div className="fade-up space-y-6">
                  {/* Portfolio preview card */}
                  <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-[2px]"
                      style={{ background: "linear-gradient(90deg, #c8f135, #b09eff, transparent)" }} />
                    <div className="p-6 flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-2">Generated Portfolio</p>
                        <h2 className="font-syne font-extrabold text-[1.3rem] tracking-tight text-[#e8e4de] mb-1">
                          {portfolio.name}
                        </h2>
                        <p className="font-mono text-[0.72rem] text-[#5a5a5a]">
                          ID: {portfolio._id}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-[0.65rem] px-2.5 py-1 rounded-[5px] border ${portfolio.isPublished ? "text-[#c8f135] bg-[#c8f135]/10 border-[#c8f135]/20" : "text-[#ffbe2e] bg-[#ffbe2e]/10 border-[#ffbe2e]/20"}`}>
                          {portfolio.isPublished ? "● Published" : "○ Draft"}
                        </span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/5">
                      {[
                        { label: "Skills",     value: portfolio.skills?.length     || 0 },
                        { label: "Projects",   value: portfolio.projects?.length   || 0 },
                        { label: "Experience", value: portfolio.experience?.length || 0 },
                        { label: "Education",  value: portfolio.education?.length  || 0 },
                      ].map((stat, i) => (
                        <div key={stat.label} className={`p-5 text-center ${i < 3 ? "border-r border-white/5" : ""}`}>
                          <div className="font-syne font-extrabold text-[1.5rem] text-[#c8f135] mb-1">{stat.value}</div>
                          <div className="font-mono text-[0.6rem] text-[#3a3a3a] uppercase tracking-[0.08em]">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="p-6 border-t border-white/5 flex items-center gap-3 flex-wrap">
                      <Link to={`/portfolio/${portfolio._id}`}
                        className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] text-[#050505] font-syne font-bold text-[0.8rem] px-5 py-2.5 rounded-[7px] transition-all no-underline active:scale-95">
                        <EyeIcon size={14} /> Preview Portfolio
                      </Link>
                      <Link to="/builder"
                        className="inline-flex items-center gap-2 bg-transparent border border-white/10 hover:border-white/20 text-[#6a6a6a] hover:text-[#e8e4de] font-mono text-[0.75rem] px-5 py-2.5 rounded-[7px] transition-all no-underline">
                        Regenerate
                      </Link>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/portfolio/${portfolio._id}`);
                        }}
                        className="inline-flex items-center gap-2 bg-transparent border border-white/10 hover:border-white/20 text-[#6a6a6a] hover:text-[#e8e4de] font-mono text-[0.75rem] px-5 py-2.5 rounded-[7px] transition-all cursor-pointer border-solid">
                        Copy link
                      </button>
                    </div>
                  </div>

                  {/* Last updated */}
                  <div className="bg-[#0f0f0f] border border-white/6 rounded-2xl p-5">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-4">Portfolio Info</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { label: "Created",     value: new Date(portfolio.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) },
                        { label: "Last updated", value: new Date(portfolio.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) },
                        { label: "GitHub",      value: `@${portfolio.githubUsername}` || "—" },
                      ].map(row => (
                        <div key={row.label} className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
                          <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#3a3a3a] mb-1.5">{row.label}</p>
                          <p className="font-mono text-[0.75rem] text-[#7a7a7a]">{row.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Icons ───────────────────────────────────────────────────────────────────

function GridIcon()                   { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>; }
function FileIcon({ size=15, color="currentColor" }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>; }
function GithubIcon({ size=15 })      { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>; }
function EyeIcon({ size=15 })         { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>; }
function PlusIcon()                   { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>; }
function LogoutIcon()                 { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>; }
function StarIcon()                   { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>; }
function BriefcaseIcon()              { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>; }
function AcademicIcon()               { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>; }
function LinkedinIcon({ size=15, color="currentColor" }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>; }
function ExternalIcon({ color="currentColor" }) { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>; }
