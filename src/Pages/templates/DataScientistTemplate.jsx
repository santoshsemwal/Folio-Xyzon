import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios"; 

export default function DataScientistTemplate() {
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
      <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>Oops!</h2>
          <p style={{ color: "#64748b", marginBottom: "2rem" }}>{error}</p>
          <Link to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#38bdf8", color: "#0f172a", textDecoration: "none", borderRadius: "8px", fontWeight: 500 }}>
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const p = portfolio || MOCK;

  const SKILL_COLORS = ["#38bdf8","#818cf8","#34d399","#fb923c","#f472b6","#a78bfa"];

  return (
    <div style={{ minHeight:"100vh", background:"#0f172a", color:"#e2e8f0", fontFamily:"'Inter',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        .ds-card { background:#1e293b; border:1px solid rgba(56,189,248,0.1); border-radius:16px; padding:1.5rem; transition:all 0.25s; }
        .ds-card:hover { border-color:rgba(56,189,248,0.25); }
        .ds-badge { background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.2); color:#38bdf8; font-size:0.62rem; padding:0.2rem 0.6rem; border-radius:999px; }
      `}</style>

      {/* Sidebar + main layout */}
      <div style={{ display:"grid", gridTemplateColumns:"260px 1fr", minHeight:"100vh" }}>

        {/* Sidebar */}
        <aside style={{ background:"#0a1628", borderRight:"1px solid rgba(56,189,248,0.08)", padding:"2rem 1.5rem", position:"sticky", top:0, height:"100vh", overflowY:"auto" }}>
          <div style={{ marginBottom:"2rem" }}>
            {p.avatarUrl ? (
              <img src={p.avatarUrl} alt={p.name} style={{ width:64, height:64, borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(56,189,248,0.3)", marginBottom:"1rem" }} />
            ) : (
              <div style={{ width:64, height:64, borderRadius:"50%", background:"linear-gradient(135deg,#38bdf8,#818cf8)", marginBottom:"1rem" }} />
            )}
            <h1 style={{ fontSize:"1.1rem", fontWeight:700, color:"#e2e8f0", marginBottom:4, letterSpacing:"-0.02em" }}>{p.name}</h1>
            <p style={{ fontSize:"0.7rem", color:"#38bdf8", marginBottom:"0.5rem" }}>Data Scientist</p>
            {p.location && <p style={{ fontSize:"0.68rem", color:"#475569" }}>📍 {p.location}</p>}
          </div>

          <div style={{ marginBottom:"1.5rem" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"0.75rem" }}>Navigation</p>
            {["Overview","Skills","Projects","Research","Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`}
                style={{ display:"block", fontSize:"0.75rem", color:"#94a3b8", textDecoration:"none", padding:"0.4rem 0", borderBottom:"1px solid rgba(255,255,255,0.04)", transition:"color 0.2s" }}
                onMouseEnter={e=>e.target.style.color="#38bdf8"} onMouseLeave={e=>e.target.style.color="#94a3b8"}>
                {item}
              </a>
            ))}
          </div>

          <div>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"0.75rem" }}>Connect</p>
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ display:"block", fontSize:"0.72rem", color:"#38bdf8", textDecoration:"none", marginBottom:"0.4rem" }}>GitHub ↗</a>}
            {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" style={{ display:"block", fontSize:"0.72rem", color:"#38bdf8", textDecoration:"none", marginBottom:"0.4rem" }}>LinkedIn ↗</a>}
            {p.email && <a href={`mailto:${p.email}`} style={{ display:"block", fontSize:"0.72rem", color:"#38bdf8", textDecoration:"none" }}>{p.email}</a>}
          </div>
        </aside>

        {/* Main */}
        <main style={{ padding:"2.5rem 2rem", overflowY:"auto" }}>

          {/* Stats row */}
          <div id="overview" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:"1rem", marginBottom:"2.5rem" }}>
            {[["Skills",p.skills?.length||0,"#38bdf8"],["Projects",p.projects?.length||0,"#818cf8"],["Roles",p.experience?.length||0,"#34d399"],["Degrees",p.education?.length||0,"#fb923c"]].map(([label,val,color])=>(
              <div key={label} className="ds-card" style={{ textAlign:"center" }}>
                <div style={{ fontSize:"2rem", fontWeight:700, color, lineHeight:1, marginBottom:4 }}>{val}</div>
                <div style={{ fontSize:"0.65rem", color:"#64748b", textTransform:"uppercase", letterSpacing:"0.06em" }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Bio */}
          <div className="ds-card" style={{ marginBottom:"2rem" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"0.75rem" }}>About</p>
            <p style={{ fontSize:"0.82rem", color:"#94a3b8", lineHeight:1.8 }}>{p.bio || "Data scientist specialising in machine learning and statistical analysis."}</p>
          </div>

          {/* Skills with progress bars */}
          <div id="skills" className="ds-card" style={{ marginBottom:"2rem" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"1rem" }}>Technical skills</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"0.75rem" }}>
              {(p.skills||[]).map((skill,i)=>(
                <div key={skill}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.7rem", marginBottom:4 }}>
                    <span style={{ color:"#e2e8f0" }}>{skill}</span>
                    <span style={{ color: SKILL_COLORS[i % SKILL_COLORS.length] }}>{75 + (i % 4) * 5}%</span>
                  </div>
                  <div style={{ height:4, background:"#1e293b", borderRadius:2, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${75+(i%4)*5}%`, background: SKILL_COLORS[i%SKILL_COLORS.length], borderRadius:2 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div id="projects" style={{ marginBottom:"2rem" }}>
            <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"1rem" }}>Projects</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:"1rem" }}>
              {(p.projects||[]).map((proj,i)=>(
                <a key={i} href={proj.url} target="_blank" rel="noreferrer" className="ds-card" style={{ display:"block", textDecoration:"none", color:"inherit" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <span style={{ fontSize:"0.82rem", fontWeight:600, color:"#e2e8f0" }}>{proj.name}</span>
                    <span style={{ fontSize:"0.65rem", color: SKILL_COLORS[i%SKILL_COLORS.length] }}>↗</span>
                  </div>
                  <p style={{ fontSize:"0.68rem", color:"#64748b", lineHeight:1.6, marginBottom:10 }}>{proj.desc}</p>
                  <div style={{ display:"flex", gap:8 }}>
                    {proj.language && <span className="ds-badge" style={{ background:`${SKILL_COLORS[i%SKILL_COLORS.length]}15`, borderColor:`${SKILL_COLORS[i%SKILL_COLORS.length]}30`, color:SKILL_COLORS[i%SKILL_COLORS.length] }}>{proj.language}</span>}
                    <span style={{ fontSize:"0.58rem", color:"#475569" }}>★ {proj.stars}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Experience */}
          {p.experience?.length > 0 && (
            <div id="research" style={{ marginBottom:"2rem" }}>
              <p style={{ fontSize:"0.6rem", textTransform:"uppercase", letterSpacing:"0.1em", color:"#334155", marginBottom:"1rem" }}>Experience</p>
              {p.experience.map((exp,i)=>(
                <div key={i} className="ds-card" style={{ marginBottom:"0.75rem" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:6 }}>
                    <div>
                      <div style={{ fontSize:"0.88rem", fontWeight:600, color:"#e2e8f0" }}>{exp.role}</div>
                      <div style={{ fontSize:"0.7rem", color:"#38bdf8" }}>{exp.company}</div>
                    </div>
                    {exp.period && <span className="ds-badge">{exp.period}</span>}
                  </div>
                  {exp.desc && <p style={{ fontSize:"0.72rem", color:"#64748b", lineHeight:1.65 }}>{exp.desc}</p>}
                </div>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

function Loading() {
  return <div style={{ minHeight:"100vh", background:"#0f172a", display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ width:32, height:32, border:"2px solid #38bdf830", borderTop:"2px solid #38bdf8", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} /><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div>;
}

const MOCK = { name:"Sarah Kim", bio:"Data scientist with 5 years experience in ML, NLP and statistical modelling. PhD in Computer Science.", skills:["Python","R","TensorFlow","PyTorch","SQL","Pandas","Scikit-learn","Spark"], experience:[{role:"Senior Data Scientist",company:"Google DeepMind",period:"2022—Present",desc:"Research on large language models and reinforcement learning."}], projects:[{name:"sentiment-analysis",desc:"BERT-based sentiment classifier.",stars:412,forks:98,language:"Python",url:"#"},{name:"data-pipeline",desc:"Distributed ETL pipeline.",stars:201,forks:45,language:"Python",url:"#"}], githubUrl:"#", linkedinUrl:"#", email:"sarah@example.com", location:"San Francisco", avatarUrl:null, education:[] };
