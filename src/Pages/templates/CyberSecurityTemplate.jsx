import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../api/axios"; 

export default function CyberSecurityTemplate() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [typed, setTyped] = useState("");
  const BOOT_TEXT = "> Initializing secure connection...\n> Loading profile data...\n> Decrypting credentials...\n> Access granted.";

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

  // typing animation
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(BOOT_TEXT.slice(0, i));
      i++;
      if (i > BOOT_TEXT.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: "#050d05", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#00ff88", marginBottom: "0.5rem" }}>Connection Error</h2>
          <p style={{ color: "rgba(0,255,136,0.6)", marginBottom: "2rem", fontFamily: "'Courier New',monospace" }}>{error}</p>
          <Link to="/templates" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#00ff88", color: "#050d05", textDecoration: "none", borderRadius: "4px", fontWeight: 500, fontFamily: "'Courier New',monospace" }}>
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const p = portfolio || MOCK;

  return (
    <div style={{ minHeight:"100vh", background:"#050d05", color:"#00ff88", fontFamily:"'Courier New',Courier,monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
        * { box-sizing:border-box; }
        .cs-card { background:rgba(0,255,136,0.03); border:1px solid rgba(0,255,136,0.12); border-radius:6px; padding:1.25rem; transition:all 0.2s; }
        .cs-card:hover { border-color:rgba(0,255,136,0.3); background:rgba(0,255,136,0.06); }
        .cs-tag { background:rgba(0,255,136,0.08); border:1px solid rgba(0,255,136,0.2); color:#00ff88; font-size:0.6rem; padding:0.2rem 0.6rem; border-radius:3px; letter-spacing:0.06em; }
        @keyframes glitch {
          0%,100%{text-shadow:none}
          20%{text-shadow:-2px 0 #f00,2px 0 #0ff}
          40%{text-shadow:2px 0 #f00,-2px 0 #0ff}
          60%{text-shadow:0 0 none}
        }
        @keyframes scanline {
          0%{top:-100%} 100%{top:100%}
        }
        .glitch:hover { animation:glitch 0.3s infinite; }
        .terminal-cursor { display:inline-block; width:8px; height:14px; background:#00ff88; vertical-align:middle; animation:blink 1s step-end infinite; }
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        ::-webkit-scrollbar { width:3px; } ::-webkit-scrollbar-thumb { background:rgba(0,255,136,0.3); }
      `}</style>

      {/* Scanline overlay */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:100, background:"repeating-linear-gradient(0deg,rgba(0,0,0,0.03) 0px,rgba(0,0,0,0.03) 1px,transparent 1px,transparent 2px)" }} />

      {/* Top bar */}
      <div style={{ borderBottom:"1px solid rgba(0,255,136,0.15)", padding:"0.75rem 2rem", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(5,13,5,0.95)", position:"sticky", top:0, zIndex:50, backdropFilter:"blur(8px)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:"0.65rem", color:"rgba(0,255,136,0.5)" }}>[SECURE]</span>
          <span style={{ fontSize:"0.82rem", fontWeight:700, letterSpacing:"0.08em" }}>
            {(p.name || "SEC_ENGINEER").toUpperCase().replace(/ /g,"_")}<span className="terminal-cursor" />
          </span>
        </div>
        <div style={{ display:"flex", gap:"1.5rem" }}>
          {["whoami","skills","projects","contact"].map(cmd => (
            <a key={cmd} href={`#${cmd}`} style={{ fontSize:"0.65rem", color:"rgba(0,255,136,0.5)", textDecoration:"none", letterSpacing:"0.06em", transition:"color 0.2s" }}
              onMouseEnter={e=>e.target.style.color="#00ff88"} onMouseLeave={e=>e.target.style.color="rgba(0,255,136,0.5)"}>
              ./{cmd}
            </a>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"2rem" }}>

        {/* Boot terminal */}
        <div style={{ background:"rgba(0,0,0,0.4)", border:"1px solid rgba(0,255,136,0.15)", borderRadius:6, padding:"1.25rem", marginBottom:"2.5rem", fontFamily:"'Share Tech Mono',monospace" }}>
          <div style={{ display:"flex", gap:6, marginBottom:"0.75rem" }}>
            {["#ff5c3a","#ffbe2e","#00ff88"].map(c=><div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c, opacity:0.7 }}/>)}
          </div>
          <pre style={{ fontSize:"0.72rem", lineHeight:1.8, color:"rgba(0,255,136,0.8)", margin:0, whiteSpace:"pre-wrap" }}>{typed}</pre>
        </div>

        {/* Hero */}
        <section id="whoami" style={{ marginBottom:"3rem" }}>
          <div style={{ fontSize:"0.62rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginBottom:"0.5rem" }}>$ cat profile.txt</div>
          <h1 className="glitch" style={{ fontSize:"clamp(2rem,5vw,4rem)", fontWeight:700, letterSpacing:"0.04em", lineHeight:1.1, marginBottom:"1rem", cursor:"default" }}>
            {p.name || "SEC_ENGINEER"}
          </h1>
          <div style={{ fontSize:"0.72rem", color:"rgba(0,255,136,0.6)", lineHeight:1.9, maxWidth:560, marginBottom:"1.5rem", whiteSpace:"pre-line" }}>
            {`// ROLE: Cyber Security Engineer\n// LOCATION: ${p.location || "Remote"}\n// STATUS: ${p.email ? `${p.email}` : "Available for opportunities"}\n\n${p.bio || "Specialising in penetration testing, threat analysis and secure systems architecture."}`}
          </div>
          <div style={{ display:"flex", gap:"0.75rem" }}>
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ fontSize:"0.72rem", color:"#00ff88", border:"1px solid rgba(0,255,136,0.3)", padding:"0.5rem 1.25rem", borderRadius:3, textDecoration:"none", letterSpacing:"0.06em" }}>./github ↗</a>}
            {p.linkedinUrl && <a href={p.linkedinUrl} target="_blank" rel="noreferrer" style={{ fontSize:"0.72rem", color:"rgba(0,255,136,0.6)", border:"1px solid rgba(0,255,136,0.12)", padding:"0.5rem 1.25rem", borderRadius:3, textDecoration:"none", letterSpacing:"0.06em" }}>./linkedin ↗</a>}
          </div>
        </section>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1rem", marginBottom:"2.5rem" }}>
          {[["SKILLS",p.skills?.length||0],["PROJECTS",p.projects?.length||0],["ROLES",p.experience?.length||0],["CERTS",p.education?.length||0]].map(([label,val])=>(
            <div key={label} className="cs-card" style={{ textAlign:"center" }}>
              <div style={{ fontSize:"1.8rem", fontWeight:700, letterSpacing:"-0.02em" }}>{val}</div>
              <div style={{ fontSize:"0.55rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginTop:4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <section id="skills" style={{ marginBottom:"2.5rem" }}>
          <div style={{ fontSize:"0.62rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginBottom:"0.75rem" }}>$ ls skills/</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem" }}>
            {(p.skills||[]).map(skill=><span key={skill} className="cs-tag">{skill}</span>)}
          </div>
        </section>

        {/* Experience */}
        {p.experience?.length > 0 && (
          <section style={{ marginBottom:"2.5rem" }}>
            <div style={{ fontSize:"0.62rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginBottom:"0.75rem" }}>$ cat experience.log</div>
            {p.experience.map((exp,i)=>(
              <div key={i} className="cs-card" style={{ marginBottom:"0.75rem" }}>
                <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:6 }}>
                  <div>
                    <div style={{ fontSize:"0.88rem", color:"#00ff88", fontWeight:700 }}>{exp.role}</div>
                    <div style={{ fontSize:"0.68rem", color:"rgba(0,255,136,0.5)" }}>{exp.company}</div>
                  </div>
                  {exp.period && <span className="cs-tag">{exp.period}</span>}
                </div>
                {exp.desc && <p style={{ fontSize:"0.7rem", color:"rgba(0,255,136,0.5)", lineHeight:1.7 }}>{exp.desc}</p>}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        <section id="projects" style={{ marginBottom:"2.5rem" }}>
          <div style={{ fontSize:"0.62rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginBottom:"0.75rem" }}>$ ls -la projects/</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1rem" }}>
            {(p.projects||[]).map((proj,i)=>(
              <a key={i} href={proj.url} target="_blank" rel="noreferrer" className="cs-card" style={{ display:"block", textDecoration:"none", color:"inherit" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontSize:"0.8rem", color:"#00ff88" }}>/{proj.name}</span>
                  <span style={{ fontSize:"0.65rem", color:"rgba(0,255,136,0.4)" }}>↗</span>
                </div>
                <p style={{ fontSize:"0.68rem", color:"rgba(0,255,136,0.5)", lineHeight:1.6, marginBottom:10 }}>{proj.desc}</p>
                <div style={{ display:"flex", gap:8 }}>
                  {proj.language && <span className="cs-tag">{proj.language}</span>}
                  <span style={{ fontSize:"0.58rem", color:"rgba(0,255,136,0.3)" }}>★ {proj.stars}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{ borderTop:"1px solid rgba(0,255,136,0.1)", paddingTop:"2rem" }}>
          <div style={{ fontSize:"0.62rem", letterSpacing:"0.1em", color:"rgba(0,255,136,0.4)", marginBottom:"0.75rem" }}>$ ping {p.email || "contact"}</div>
          {p.email && <a href={`mailto:${p.email}`} style={{ fontSize:"0.82rem", color:"#00ff88", border:"1px solid rgba(0,255,136,0.3)", padding:"0.65rem 1.75rem", borderRadius:3, textDecoration:"none", display:"inline-block" }}>INITIATE CONTACT →</a>}
        </section>
      </div>
    </div>
  );
}

function Loading() {
  return <div style={{ minHeight:"100vh", background:"#050d05", display:"flex", alignItems:"center", justifyContent:"center", color:"#00ff88", fontFamily:"monospace", fontSize:"0.75rem", letterSpacing:"0.1em" }}>LOADING...</div>;
}

const MOCK = { name:"Kai Nakamura", bio:"Penetration tester and security researcher. CEH, OSCP certified. Bug bounty hunter.", skills:["Penetration Testing","Metasploit","Wireshark","Python","Kali Linux","OWASP","Nmap","Burp Suite"], experience:[{role:"Security Engineer",company:"CrowdStrike",period:"2022—Present",desc:"Red team operations and vulnerability assessments."}], projects:[{name:"vuln-scanner",desc:"Automated vulnerability scanner.",stars:534,forks:121,language:"Python",url:"#"},{name:"ctf-solutions",desc:"CTF writeups and exploit code.",stars:289,forks:67,language:"Python",url:"#"}], githubUrl:"#", linkedinUrl:"#", email:"kai@example.com", location:"Remote", avatarUrl:null, education:[] };
