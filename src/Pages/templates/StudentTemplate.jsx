import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios"; 

export default function StudentTemplate() {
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
      <div style={{ minHeight: "100vh", background: "#f8f7ff", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a1633", marginBottom: "0.5rem" }}>Oops!</h2>
          <p style={{ color: "#6a6490", marginBottom: "2rem" }}>{error}</p>
          <Link to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#a78bfa", color: "#f8f7ff", textDecoration: "none", borderRadius: "999px", fontWeight: 500 }}>
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const p = portfolio || MOCK;

  return (
    <div style={{ minHeight:"100vh", background:"#f8f7ff", color:"#1a1633", fontFamily:"'Plus Jakarta Sans',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        .st-card { background:#fff; border-radius:18px; padding:1.5rem; box-shadow:0 1px 4px rgba(100,90,200,0.06); transition:all 0.25s; border:1px solid rgba(167,139,250,0.1); }
        .st-card:hover { transform:translateY(-3px); box-shadow:0 8px 30px rgba(100,90,200,0.1); border-color:rgba(167,139,250,0.25); }
        .st-tag { font-size:0.62rem; font-weight:600; padding:0.25rem 0.7rem; border-radius:999px; letter-spacing:0.02em; }
        .st-pill { background:rgba(167,139,250,0.1); color:#7c3aed; border:1px solid rgba(167,139,250,0.2); }
      `}</style>

      {/* Nav */}
      <nav style={{ padding:"1.1rem 2.5rem", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(248,247,255,0.9)", backdropFilter:"blur(12px)", borderBottom:"1px solid rgba(167,139,250,0.1)", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:"linear-gradient(135deg,#a78bfa,#818cf8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.78rem", fontWeight:800, color:"#fff" }}>
            {p.name?.[0]?.toUpperCase() || "S"}
          </div>
          <span style={{ fontWeight:700, fontSize:"0.9rem", letterSpacing:"-0.02em" }}>{p.name || "Student"}</span>
        </div>
        <div style={{ display:"flex", gap:"1.75rem", fontSize:"0.78rem", color:"#9a90c8" }}>
          {["about","academics","projects","contact"].map(item=>(
            <a key={item} href={`#${item}`} style={{ textDecoration:"none", color:"#9a90c8", transition:"color 0.2s", textTransform:"capitalize" }}
              onMouseEnter={e=>e.target.style.color="#7c3aed"} onMouseLeave={e=>e.target.style.color="#9a90c8"}>{item}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section id="about" style={{ maxWidth:900, margin:"0 auto", padding:"4rem 2rem 3rem" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:"2rem", alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(167,139,250,0.1)", border:"1px solid rgba(167,139,250,0.2)", borderRadius:999, padding:"0.3rem 0.85rem", marginBottom:"1.5rem" }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#a78bfa", display:"inline-block" }} />
              <span style={{ fontSize:"0.65rem", color:"#7c3aed", fontWeight:600, letterSpacing:"0.04em" }}>Open to opportunities</span>
            </div>
            <h1 style={{ fontSize:"clamp(2.5rem,5vw,4rem)", fontWeight:800, lineHeight:1.05, letterSpacing:"-0.04em", marginBottom:"1rem", color:"#1a1633" }}>
              Hi, I'm <span style={{ color:"#7c3aed" }}>{p.name?.split(" ")[0] || "Student"}</span> 👋
            </h1>
            <p style={{ fontSize:"0.9rem", fontWeight:300, color:"#6a6490", lineHeight:1.8, maxWidth:460, marginBottom:"1.5rem" }}>
              {p.bio || "Computer Science student passionate about building impactful software and learning new technologies."}
            </p>
            <div style={{ display:"flex", gap:"0.75rem", flexWrap:"wrap", marginBottom:"1.5rem" }}>
              {p.location && <span style={{ fontSize:"0.72rem", color:"#9a90c8", display:"flex", alignItems:"center", gap:4 }}>📍 {p.location}</span>}
              {p.email && <span style={{ fontSize:"0.72rem", color:"#9a90c8", display:"flex", alignItems:"center", gap:4 }}>✉ {p.email}</span>}
            </div>
            <div style={{ display:"flex", gap:"0.75rem" }}>
              {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ fontWeight:700, fontSize:"0.8rem", background:"#1a1633", color:"#f8f7ff", padding:"0.65rem 1.5rem", borderRadius:999, textDecoration:"none" }}>GitHub ↗</a>}
              {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" style={{ fontWeight:700, fontSize:"0.8rem", background:"transparent", color:"#7c3aed", padding:"0.65rem 1.5rem", borderRadius:999, textDecoration:"none", border:"1.5px solid #a78bfa" }}>LinkedIn ↗</a>}
            </div>
          </div>

          {/* Avatar */}
          <div style={{ position:"relative" }}>
            {p.avatarUrl ? (
              <img src={p.avatarUrl} alt={p.name} style={{ width:150, height:150, borderRadius:"50%", objectFit:"cover", border:"3px solid #a78bfa40" }} />
            ) : (
              <div style={{ width:150, height:150, borderRadius:"50%", background:"linear-gradient(135deg,#a78bfa,#818cf8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"3rem" }}>
                🎓
              </div>
            )}
            <div style={{ position:"absolute", bottom:-8, right:-8, background:"#a78bfa", borderRadius:"50%", width:40, height:40, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", border:"3px solid #f8f7ff" }}>
              ✨
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 3rem" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1rem" }}>
          {[["Skills learned",p.skills?.length||0,"📚"],["Projects built",p.projects?.length||0,"🚀"],["Roles & internships",(p.experience?.length||0),"💼"]].map(([label,val,emoji])=>(
            <div key={label} className="st-card" style={{ textAlign:"center" }}>
              <div style={{ fontSize:"1.5rem", marginBottom:4 }}>{emoji}</div>
              <div style={{ fontSize:"2rem", fontWeight:800, color:"#7c3aed", letterSpacing:"-0.04em" }}>{val}</div>
              <div style={{ fontSize:"0.65rem", color:"#9a90c8", fontWeight:500, marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Academics */}
      <section id="academics" style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 3rem" }}>
        <h2 style={{ fontSize:"1.5rem", fontWeight:800, letterSpacing:"-0.03em", marginBottom:"1.25rem", color:"#1a1633" }}>🎓 Academics</h2>
        {p.education?.length > 0 ? (
          p.education.map((edu, i) => (
            <div key={i} className="st-card" style={{ marginBottom:"0.75rem", display:"flex", alignItems:"start", gap:"1rem" }}>
              <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#a78bfa20,#818cf220)", border:"1px solid rgba(167,139,250,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", shrink:0 }}>📖</div>
              <div>
                <div style={{ fontWeight:700, fontSize:"0.95rem", color:"#1a1633", marginBottom:2 }}>{edu.school || "University"}</div>
                <div style={{ fontSize:"0.75rem", color:"#7c3aed", marginBottom:2 }}>{edu.degree || "Degree"}</div>
                {edu.period && <div style={{ fontSize:"0.65rem", color:"#9a90c8" }}>{edu.period}</div>}
              </div>
            </div>
          ))
        ) : (
          <div className="st-card" style={{ textAlign:"center", padding:"2rem", color:"#9a90c8", fontSize:"0.78rem" }}>
            📖 Add your education to your resume to see it here
          </div>
        )}
      </section>

      {/* Skills */}
      <section style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 3rem" }}>
        <h2 style={{ fontSize:"1.5rem", fontWeight:800, letterSpacing:"-0.03em", marginBottom:"1.25rem", color:"#1a1633" }}>🛠 Skills</h2>
        <div className="st-card">
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.6rem" }}>
            {(p.skills||[]).map(skill=>(
              <span key={skill} className="st-tag st-pill">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience / Internships */}
      {p.experience?.length > 0 && (
        <section style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 3rem" }}>
          <h2 style={{ fontSize:"1.5rem", fontWeight:800, letterSpacing:"-0.03em", marginBottom:"1.25rem", color:"#1a1633" }}>💼 Experience</h2>
          {p.experience.map((exp,i)=>(
            <div key={i} className="st-card" style={{ marginBottom:"0.75rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:6 }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:"0.92rem", color:"#1a1633" }}>{exp.role}</div>
                  <div style={{ fontSize:"0.72rem", color:"#7c3aed" }}>{exp.company}</div>
                </div>
                {exp.period && <span className="st-tag st-pill">{exp.period}</span>}
              </div>
              {exp.desc && <p style={{ fontSize:"0.74rem", color:"#6a6490", lineHeight:1.7 }}>{exp.desc}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      <section id="projects" style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 3rem" }}>
        <h2 style={{ fontSize:"1.5rem", fontWeight:800, letterSpacing:"-0.03em", marginBottom:"1.25rem", color:"#1a1633" }}>🚀 Projects</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:"1rem" }}>
          {(p.projects||[]).map((proj,i)=>(
            <a key={i} href={proj.url} target="_blank" rel="noreferrer" className="st-card" style={{ display:"block", textDecoration:"none", color:"inherit" }}>
              <div style={{ fontSize:"1.5rem", marginBottom:8 }}>
                {["🌐","📊","🔧","🎮","📱","⚡"][i%6]}
              </div>
              <div style={{ fontWeight:700, fontSize:"0.88rem", color:"#1a1633", marginBottom:4 }}>{proj.name}</div>
              <p style={{ fontSize:"0.7rem", color:"#6a6490", lineHeight:1.6, marginBottom:10 }}>{proj.desc}</p>
              <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                {proj.language && <span className="st-tag st-pill">{proj.language}</span>}
                <span style={{ fontSize:"0.6rem", color:"#9a90c8" }}>★ {proj.stars}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ maxWidth:900, margin:"0 auto", padding:"0 2rem 5rem" }}>
        <div className="st-card" style={{ background:"linear-gradient(135deg,rgba(167,139,250,0.1),rgba(129,140,248,0.1))", textAlign:"center", padding:"3rem" }}>
          <div style={{ fontSize:"2rem", marginBottom:"1rem" }}>👋</div>
          <h2 style={{ fontSize:"1.5rem", fontWeight:800, letterSpacing:"-0.03em", marginBottom:"0.75rem", color:"#1a1633" }}>Let's connect!</h2>
          <p style={{ fontSize:"0.8rem", color:"#6a6490", marginBottom:"1.5rem" }}>I'm actively looking for internships and full-time opportunities.</p>
          {p.email && (
            <a href={`mailto:${p.email}`} style={{ fontWeight:700, fontSize:"0.85rem", background:"#7c3aed", color:"#fff", padding:"0.75rem 2rem", borderRadius:999, textDecoration:"none", display:"inline-block" }}>
              ✉ Say hello
            </a>
          )}
        </div>
      </section>
    </div>
  );
}

function Loading() {
  return <div style={{ minHeight:"100vh", background:"#f8f7ff", display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ width:32, height:32, border:"2px solid #a78bfa30", borderTop:"2px solid #a78bfa", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} /><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div>;
}

const MOCK = { name:"Priya Sharma", bio:"Final year CS student at IIT Delhi. Passionate about web development and AI.", skills:["Python","React","Java","C++","SQL","Git","Figma","Node.js"], experience:[{role:"Software Intern",company:"Microsoft",period:"Summer 2024",desc:"Built internal tooling for Azure DevOps."},{role:"Research Assistant",company:"IIT Delhi AI Lab",period:"2023",desc:"Worked on NLP research for code generation."}], projects:[{name:"college-portal",desc:"Student management portal used by 2000+ students.",stars:89,forks:23,language:"React",url:"#"},{name:"ai-chatbot",desc:"GPT-powered study assistant for exam prep.",stars:134,forks:41,language:"Python",url:"#"}], githubUrl:"#", linkedinUrl:"#", email:"priya@example.com", location:"New Delhi, India", avatarUrl:null, education:[{school:"IIT Delhi",degree:"B.Tech Computer Science",period:"2021 — 2025"}] };
