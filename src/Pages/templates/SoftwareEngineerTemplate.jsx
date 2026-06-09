import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios";

export default function SoftwareEngineerTemplate() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        if (!id) {
          setError("No portfolio ID provided");
          setLoading(false);
          return;
        }
        const { data } = await API.get(`/portfolio/${id}`);
        setPortfolio(data);
        setError(null);
      } catch (e) {
        console.error("Portfolio fetch error:", e);
        setError("Failed to load portfolio. Please check the URL and try again.");
      }
      finally { setLoading(false); }
    };
    if (id) {
      fetch();
    } else {
      setLoading(false);
      setError("No portfolio ID provided");
    }
  }, [id]);

  // Enhance portfolio with public GitHub data when available
  useEffect(() => {
    if (!portfolio) return;

    const extractGithubUsername = (url) => {
      if (!url) return null;
      try {
        const m = url.match(/github.com\/(?:@)?([^\/\s]+)/i);
        return m ? m[1] : null;
      } catch (e) { return null; }
    };

    const fetchGithub = async () => {
      const username = extractGithubUsername(portfolio.githubUrl || portfolio.github);
      if (!username) return;
      try {
        const userRes = await fetch(`https://api.github.com/users/${username}`);
        if (!userRes.ok) return;
        const userJson = await userRes.json();

        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=8&sort=stargazers`);
        const reposJson = reposRes.ok ? await reposRes.json() : [];

        const ghProjects = (Array.isArray(reposJson) ? reposJson : []).map(r => ({
          name: r.name,
          desc: r.description || r.name,
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          language: r.language || "",
          url: r.html_url
        }));

        setPortfolio(prev => ({
          ...prev,
          avatarUrl: prev.avatarUrl || userJson.avatar_url,
          githubUrl: prev.githubUrl || userJson.html_url,
          bio: prev.bio || userJson.bio,
          name: prev.name || userJson.name,
          projects: (prev.projects || []).concat(ghProjects).slice(0,8)
        }));
      } catch (e) {
        console.log('GitHub fetch error', e);
      }
    };

    fetchGithub();
  }, [portfolio]);

  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#e8e4de", marginBottom: "0.5rem" }}>Oops!</h2>
          <p style={{ color: "#5a5a5a", marginBottom: "2rem" }}>{error}</p>
          <Link to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#c8f135", color: "#0a0a0a", textDecoration: "none", borderRadius: "8px", fontWeight: 500 }}>
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const p = portfolio || MOCK;

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#e8e4de", fontFamily: "'DM Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        .se-card { background:#111; border:1px solid rgba(255,255,255,0.07); border-radius:14px; padding:1.5rem; transition:all 0.25s; }
        .se-card:hover { border-color:rgba(200,241,53,0.2); transform:translateY(-2px); }
        .se-tag { background:rgba(200,241,53,0.08); border:1px solid rgba(200,241,53,0.15); color:#c8f135; font-size:0.65rem; padding:0.25rem 0.65rem; border-radius:4px; letter-spacing:0.04em; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .blink { animation:blink 1s step-end infinite; }
        ::-webkit-scrollbar { width:3px; } ::-webkit-scrollbar-thumb { background:#1a1a1a; }
      `}</style>

      {/* Top bar */}
      <div style={{ borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"0 2rem", height:"52px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(10,10,10,0.9)", position:"sticky", top:0, zIndex:50, backdropFilter:"blur(12px)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"6px", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"0.9rem" }}>
          <span style={{ width:16, height:16, borderRadius:3, background:"#c8f135", display:"inline-block" }} />
          {p.name?.split(" ")[0] || "Dev"}.portfolio
        </div>
        <nav style={{ display:"flex", gap:"1.5rem" }}>
          {["about","skills","projects","contact"].map(s => (
            <a key={s} href={`#${s}`} style={{ color:"#4a4a4a", fontSize:"0.68rem", textDecoration:"none", letterSpacing:"0.06em", textTransform:"uppercase", transition:"color 0.2s" }}
              onMouseEnter={e=>e.target.style.color="#c8f135"} onMouseLeave={e=>e.target.style.color="#4a4a4a"}>{s}</a>
          ))}
        </nav>
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"3rem 2rem" }}>

        {/* Hero */}
        <section id="about" style={{ marginBottom:"4rem" }}>
          <div style={{ display:"flex", alignItems:"flex-start", gap:"2rem", flexWrap:"wrap" }}>
            <div style={{ flex:1, minWidth:280 }}>
              <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"1rem" }}>
                <span style={{ width:8, height:8, borderRadius:"50%", background:"#c8f135", display:"inline-block", animation:"blink 1.4s ease-in-out infinite" }} />
                <span style={{ fontSize:"0.65rem", color:"#c8f135", letterSpacing:"0.1em", textTransform:"uppercase" }}>available for work</span>
              </div>
              <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(2.5rem,5vw,4rem)", lineHeight:1, letterSpacing:"-0.04em", color:"#e8e4de", marginBottom:"0.75rem" }}>
                {p.name || "Your Name"}
              </h1>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"1.25rem" }}>
                <div style={{ height:1, width:40, background:"#c8f135" }} />
                <span style={{ fontSize:"0.82rem", color:"#c8f135" }}>// {p.bio?.split(".")[0] || "Full Stack Engineer"}</span>
              </div>
              <p style={{ fontSize:"0.78rem", color:"#5a5a5a", lineHeight:1.8, maxWidth:480, marginBottom:"1.5rem" }}>
                {p.bio || "Passionate developer building scalable applications and elegant solutions."}
              </p>
              <div style={{ display:"flex", gap:"0.75rem", flexWrap:"wrap" }}>
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#e8e4de", color:"#0a0a0a", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.78rem", padding:"0.6rem 1.25rem", borderRadius:6, textDecoration:"none" }}>GitHub ↗</a>}
                {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:6, background:"transparent", color:"#e8e4de", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.78rem", padding:"0.6rem 1.25rem", borderRadius:6, textDecoration:"none", border:"1px solid rgba(255,255,255,0.15)" }}>LinkedIn ↗</a>}
              </div>
            </div>
            {p.avatarUrl && (
              <div style={{ position:"relative" }}>
                <div style={{ width:140, height:140, borderRadius:"50%", background:"linear-gradient(135deg,#b09eff,#c8f135)", position:"absolute", inset:-4, opacity:0.3 }} />
                <img src={p.avatarUrl} alt={p.name} style={{ width:140, height:140, borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(255,255,255,0.1)", position:"relative" }} />
              </div>
            )}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" style={{ marginBottom:"4rem" }}>
          <SectionTitle label="02" title="Skills" accent="#c8f135" />
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem" }}>
            {(p.skills || []).map(skill => (
              <span key={skill} className="se-tag">{skill}</span>
            ))}
          </div>
        </section>

        {/* Experience */}
        {p.experience?.length > 0 && (
          <section style={{ marginBottom:"4rem" }}>
            <SectionTitle label="03" title="Experience" accent="#c8f135" />
            <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
              {p.experience.map((exp, i) => (
                <div key={i} className="se-card">
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:"1rem", flexWrap:"wrap", marginBottom:"0.5rem" }}>
                    <div>
                      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.95rem", color:"#e8e4de", marginBottom:2 }}>{exp.role}</div>
                      <div style={{ fontSize:"0.72rem", color:"#c8f135" }}>{exp.company}</div>
                    </div>
                    {exp.period && <span style={{ fontSize:"0.65rem", color:"#3a3a3a", background:"#1a1a1a", border:"1px solid rgba(255,255,255,0.06)", padding:"0.2rem 0.65rem", borderRadius:4 }}>{exp.period}</span>}
                  </div>
                  {exp.desc && <p style={{ fontSize:"0.74rem", color:"#5a5a5a", lineHeight:1.7, marginTop:"0.5rem" }}>{exp.desc}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        <section id="projects" style={{ marginBottom:"4rem" }}>
          <SectionTitle label="04" title="Projects" accent="#c8f135" />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1rem" }}>
            {(p.projects || []).map((proj, i) => (
              <a key={i} href={proj.url} target="_blank" rel="noreferrer"
                className="se-card" style={{ display:"block", textDecoration:"none", color:"inherit" }}>
                <div style={{ display:"flex", alignItems:"start", justifyContent:"space-between", gap:8, marginBottom:8 }}>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.85rem", color:"#e8e4de" }}>{proj.name}</span>
                  <span style={{ fontSize:"0.7rem", color:"#4a4a4a" }}>↗</span>
                </div>
                <p style={{ fontSize:"0.68rem", color:"#4a4a4a", lineHeight:1.6, marginBottom:12 }}>{proj.desc}</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  {proj.language && <span style={{ fontSize:"0.6rem", color:"#c8f135" }}>● {proj.language}</span>}
                  <span style={{ fontSize:"0.6rem", color:"#3a3a3a" }}>★ {proj.stars}</span>
                  <span style={{ fontSize:"0.6rem", color:"#3a3a3a" }}>⑂ {proj.forks}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{ borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:"3rem" }}>
          <SectionTitle label="05" title="Contact" accent="#c8f135" />
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
            {p.email && <a href={`mailto:${p.email}`} style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.82rem", color:"#0a0a0a", background:"#c8f135", padding:"0.75rem 1.5rem", borderRadius:7, textDecoration:"none" }}>✉ {p.email}</a>}
            {p.location && <span style={{ display:"flex", alignItems:"center", gap:6, fontSize:"0.75rem", color:"#4a4a4a" }}>📍 {p.location}</span>}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionTitle({ label, title, accent }) {
  return (
    <div style={{ marginBottom:"1.5rem" }}>
      <span style={{ fontFamily:"'DM Mono',monospace", fontSize:"0.62rem", color: accent, letterSpacing:"0.1em", marginBottom:4, display:"block" }}>{label} —</span>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(1.5rem,3vw,2rem)", letterSpacing:"-0.04em", color:"#e8e4de", margin:0 }}>{title}</h2>
    </div>
  );
}

function Loading({ accent, bg }) {
  return (
    <div style={{ minHeight:"100vh", background: bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:32, height:32, border:`2px solid ${accent}30`, borderTop:`2px solid ${accent}`, borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

const MOCK = { name:"Alex Chen", bio:"Full-stack engineer building scalable web apps. 4+ years shipping production code.", skills:["React","Node.js","TypeScript","MongoDB","Docker","AWS"], experience:[{role:"Software Engineer II",company:"Stripe",period:"2022—Present",desc:"Built payment APIs serving 10M+ transactions/day."}], projects:[{name:"ecommerce-platform",desc:"Full-featured store with Stripe payments.",stars:342,forks:87,language:"TypeScript",url:"#"},{name:"ml-dashboard",desc:"ML model metrics visualizer.",stars:198,forks:54,language:"Python",url:"#"}], githubUrl:"#", linkedinUrl:"#", avatarUrl:null };
