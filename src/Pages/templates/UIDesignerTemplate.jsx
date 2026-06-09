import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios"; 
import Navbar from "../../Components/Navbar";

export default function UIDesignerTemplate() {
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
      }
      catch (e) { 
        console.error("Portfolio fetch error:", e);
        setError("Failed to load portfolio. Please check the URL and try again.");
      } 
      finally { 
        setLoading(false); 
      }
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

        // Merge with existing portfolio content, preferring resume fields and falling back to GitHub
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

  if (loading) return <Loading />;

  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: "#fafaf9", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "2rem" }}>
        <Navbar/>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a1a1a", marginBottom: "0.5rem" }}>Oops!</h2>
          <p style={{ color: "#6a6a6a", marginBottom: "2rem" }}>{error}</p>
          <Link to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#1a1a1a", color: "#fff", textDecoration: "none", borderRadius: "8px", fontWeight: 500 }}>
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const p = portfolio || MOCK;

  const PALETTE = ["#f472b6","#fb923c","#a78bfa","#34d399","#fbbf24","#60a5fa"];

  return (
    <>
    <Navbar/>
    <div style={{ minHeight:"100vh", background:"#fafaf9", color:"#1a1a1a", fontFamily:"'Playfair Display',Georgia,serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500&display=swap');
        .uid-card { background:#fff; border-radius:20px; overflow:hidden; transition:all 0.3s; box-shadow:0 2px 12px rgba(0,0,0,0.04); }
        .uid-card:hover { transform:translateY(-4px); box-shadow:0 12px 40px rgba(0,0,0,0.10); }
        .uid-tag { font-family:'DM Sans',sans-serif; font-size:0.62rem; padding:0.25rem 0.75rem; border-radius:999px; font-weight:500; }
      `}</style>

      {/* Nav */}
      <nav style={{ padding:"1.25rem 3rem", display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom:"1px solid #f0ede8", background:"#fafaf9", position:"sticky", top:0, zIndex:50 }}>
        <span style={{ fontSize:"1.1rem", fontWeight:900, letterSpacing:"-0.03em" }}>{p.name?.split(" ")[0] || "Creative"}<span style={{ color:"#f472b6" }}>.</span></span>
        <div style={{ display:"flex", gap:"2rem", fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:"#9a9a9a" }}>
          {["Work","About","Skills","Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ textDecoration:"none", color:"#9a9a9a", transition:"color 0.2s" }}
            onMouseEnter={e=>e.target.style.color="#1a1a1a"} onMouseLeave={e=>e.target.style.color="#9a9a9a"}>{item}</a>
          ))}
        </div>
      </nav>

      {/* Hero — editorial */}
      <section style={{ padding:"4rem 3rem", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3rem", alignItems:"center", maxWidth:1100, margin:"0 auto" }}>
        <div>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"#f472b6", marginBottom:"1.25rem" }}>UI / UX Designer</p>
          <h1 style={{ fontSize:"clamp(3rem,6vw,5.5rem)", fontWeight:900, lineHeight:1, letterSpacing:"-0.04em", marginBottom:"1.5rem" }}>
            {(p.name || "Your Name").split(" ")[0]}<br />
            <span style={{ fontStyle:"italic", fontWeight:400, color:"#f472b6" }}>{(p.name || "Your Name").split(" ")[1] || "Designer"}</span>
          </h1>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:300, fontSize:"1rem", color:"#6a6a6a", lineHeight:1.8, maxWidth:380, marginBottom:"2rem" }}>
            {p.bio || "Crafting beautiful digital experiences that blend form and function."}
          </p>
          <div style={{ display:"flex", gap:"1rem" }}>
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:"0.82rem", background:"#1a1a1a", color:"#fff", padding:"0.75rem 1.75rem", borderRadius:999, textDecoration:"none" }}>View GitHub ↗</a>}
            {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:"0.82rem", background:"transparent", color:"#1a1a1a", padding:"0.75rem 1.75rem", borderRadius:999, textDecoration:"none", border:"1.5px solid #1a1a1a" }}>LinkedIn ↗</a>}
          </div>
        </div>

        {/* Color palette + avatar */}
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem", alignItems:"flex-end" }}>
          {p.avatarUrl ? (
            <img src={p.avatarUrl} alt={p.name} style={{ width:180, height:180, borderRadius:"24px", objectFit:"cover" }} />
          ) : (
            <div style={{ width:180, height:180, borderRadius:"24px", background:"linear-gradient(135deg,#f472b6,#a78bfa)" }} />
          )}
          <div style={{ display:"flex", gap:"0.5rem" }}>
            {PALETTE.map(c => <div key={c} style={{ width:28, height:28, borderRadius:"50%", background:c }} />)}
          </div>
        </div>
      </section>

      {/* Projects — big grid */}
      <section id="work" style={{ padding:"2rem 3rem 4rem", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"baseline", gap:"1rem", marginBottom:"2rem" }}>
          <h2 style={{ fontSize:"clamp(1.5rem,3vw,2.5rem)", fontWeight:900, letterSpacing:"-0.04em" }}>Selected Work</h2>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem", color:"#9a9a9a" }}>({(p.projects||[]).length} projects)</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1.25rem" }}>
          {(p.projects||[]).map((proj,i) => (
            <a key={i} href={proj.url} target="_blank" rel="noreferrer" className="uid-card" style={{ textDecoration:"none", color:"inherit" }}>
              <div style={{ height:160, background: PALETTE[i % PALETTE.length] + "20", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:60, height:60, borderRadius:"50%", background: PALETTE[i%PALETTE.length], opacity:0.6 }} />
              </div>
              <div style={{ padding:"1.25rem" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:6 }}>
                  <span style={{ fontWeight:700, fontSize:"0.92rem" }}>{proj.name}</span>
                  <span style={{ color: PALETTE[i%PALETTE.length], fontSize:"0.85rem" }}>↗</span>
                </div>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem", color:"#6a6a6a", lineHeight:1.6, marginBottom:10 }}>{proj.desc}</p>
                <div style={{ display:"flex", gap:6 }}>
                  {proj.language && <span className="uid-tag" style={{ background: PALETTE[i%PALETTE.length]+"18", color: PALETTE[i%PALETTE.length] }}>{proj.language}</span>}
                  <span className="uid-tag" style={{ background:"#f5f5f0", color:"#9a9a9a" }}>★ {proj.stars}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding:"3rem", background:"#f0ede8", margin:"0" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <h2 style={{ fontSize:"clamp(1.5rem,3vw,2.5rem)", fontWeight:900, letterSpacing:"-0.04em", marginBottom:"1.5rem" }}>Expertise</h2>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem" }}>
            {(p.skills||[]).map((skill,i) => (
              <span key={skill} className="uid-tag" style={{ background: PALETTE[i%PALETTE.length]+"18", color: PALETTE[i%PALETTE.length], border:`1px solid ${PALETTE[i%PALETTE.length]}30`, padding:"0.4rem 1rem" }}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      {p.experience?.length > 0 && (
        <section id="about" style={{ padding:"3rem", maxWidth:1100, margin:"0 auto" }}>
          <h2 style={{ fontSize:"clamp(1.5rem,3vw,2.5rem)", fontWeight:900, letterSpacing:"-0.04em", marginBottom:"1.5rem" }}>Experience</h2>
          {p.experience.map((exp,i) => (
            <div key={i} className="uid-card" style={{ marginBottom:"1rem", padding:"1.5rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:6 }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:"0.95rem" }}>{exp.role}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem", color: PALETTE[i%PALETTE.length] }}>{exp.company}</div>
                </div>
                {exp.period && <span className="uid-tag" style={{ background:"#f0ede8", color:"#9a9a9a" }}>{exp.period}</span>}
              </div>
              {exp.desc && <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.75rem", color:"#6a6a6a", lineHeight:1.7 }}>{exp.desc}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Contact */}
      <section id="contact" style={{ padding:"4rem 3rem", background:"#1a1a1a", textAlign:"center" }}>
        <h2 style={{ fontSize:"clamp(2rem,4vw,3.5rem)", fontWeight:900, letterSpacing:"-0.04em", color:"#fafaf9", marginBottom:"1rem" }}>
          Let's create something <span style={{ color:"#f472b6", fontStyle:"italic" }}>beautiful</span>
        </h2>
        {p.email && (
          <a href={`mailto:${p.email}`} style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:"0.9rem", background:"#f472b6", color:"#fff", padding:"0.9rem 2.5rem", borderRadius:999, textDecoration:"none", display:"inline-block", marginTop:"1.5rem" }}>
            ✉ {p.email}
          </a>
        )}
      </section>
    </div>
        </>
  );
}

function Loading() {
  return <div style={{ minHeight:"100vh", background:"#fafaf9", display:"flex", alignItems:"center", justifyContent:"center" }}><div style={{ width:32, height:32, border:"2px solid #f472b630", borderTop:"2px solid #f472b6", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} /><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div>;
}

const MOCK = { name:"Maya Patel", bio:"UI/UX designer creating intuitive digital experiences. 6 years in product design.", skills:["Figma","Sketch","Tailwind","React","Framer","Adobe XD","Prototyping","Design Systems"], experience:[{role:"Senior Product Designer",company:"Airbnb",period:"2022—Present",desc:"Led design for the host experience."}], projects:[{name:"redesign-project",desc:"Complete app redesign increasing engagement.",stars:234,forks:56,language:"Figma",url:"#"},{name:"design-system",desc:"Component library with 200+ elements.",stars:891,forks:203,language:"CSS",url:"#"}], githubUrl:"#", linkedinUrl:"#", email:"maya@example.com", location:"New York", avatarUrl:null };
