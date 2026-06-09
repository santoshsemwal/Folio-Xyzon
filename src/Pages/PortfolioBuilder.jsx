import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import Navbar from "../Components/Navbar";
import { Link } from "react-router-dom";
import API from "../api/axios";

const STEPS = [
  { id: 1, key: "resume",   label: "Resume",   icon: <FileIcon /> },
  { id: 2, key: "github",   label: "GitHub",   icon: <GithubIcon /> },
  { id: 3, key: "linkedin", label: "LinkedIn", icon: <LinkedinIcon /> },
  // { id: 4, key: "template", label: "Template", icon: <TemplateIcon /> },
];

const TEMPLATES = [
  { id: "software-engineer", name: "Software Engineer", desc: "Dark terminal aesthetic", accent: "#c8f135" },
  { id: "data-scientist", name: "Data Scientist", desc: "Clean analytical layout", accent: "#38bdf8" },
  { id: "ui-designer", name: "UI Designer", desc: "Bold editorial design", accent: "#f472b6" },
  { id: "cyber-security", name: "Cyber Security", desc: "Matrix-style dark theme", accent: "#00ff88" },
  { id: "student", name: "Student Portfolio", desc: "Fresh minimal layout", accent: "#a78bfa" },
];

export default function PortfolioBuilder() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState(false);

  const [resumeFile, setResumeFile]   = useState(null);
  const [resumeDrag, setResumeDrag]   = useState(false);
  const [githubUser, setGithubUser]   = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [error, setError]             = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const normalizedGithubUrl = githubUser.trim()
    ? githubUser.trim().startsWith("http")
      ? githubUser.trim()
      : `https://github.com/${githubUser.trim()}`
    : "";

  const canNext = () => {
    if (step === 1) return !!resumeFile;
    if (step === 2) return githubUser.trim().length > 0;
    if (step === 3) return true; // linkedin is optional
    if (step === 4) return !!selectedTemplate;
    return true;
  };


  const handleGenerate = async () => {
    setGenerating(true);
    setError("");

    try {
      const username = githubUser.trim();
      let githubUrlValue = username;
      if (username && !username.startsWith("http")) {
        githubUrlValue = `https://github.com/${username}`;
      }

      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("githubUrl", githubUrlValue);
      formData.append("linkedinUrl", linkedinUrl);
      formData.append("template", selectedTemplate || "software-engineer");

      const { data } = await API.post("/portfolio/generate", formData);
        const portfolioId = data.portfolioId;

        if (!portfolioId) {
          setError("Portfolio could not be generated. Please try again.");
          return;
        }

        localStorage.setItem("portfolioId", portfolioId);

        navigate("/templates");
      // navigate(`/portfolio/${portfolioId}/${templateId}`);

    } catch (err) {
      console.error("Generate error:", err);
      setError(
        err.response?.data?.message || err.message || "Generate failed"
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0a0a0a] px-4 py-12 flex flex-col items-center">
      <Navbar/>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.35s ease both; }
      `}</style>

      {/* Heading */}
      <div className="text-center mb-10">
        <p className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.1em] text-[#c8f135] mb-2">
          // build your portfolio
        </p>
        <h1 className="font-['Syne'] font-extrabold text-[2rem] md:text-[2.6rem] tracking-[-0.04em] text-[#f0ede8] leading-tight">
          Let's get you{" "}
          <span className="font-['Instrument_Serif'] italic font-normal text-[#c8f135]">online</span>
        </h1>
        {selectedTemplate && (
          <p className="font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.08em] text-[#4a4a4a] mt-3">
            Template: <span className="text-[#c8f135] font-bold">{selectedTemplate}</span>
          </p>
        )}
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-0 mb-10 w-full max-w-[340px]">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <button
              onClick={() => step > s.id && setStep(s.id)}
              className={`flex flex-col items-center gap-1.5 flex-1 ${step > s.id ? "cursor-pointer" : "cursor-default"}`}
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                step === s.id
                  ? "bg-[#c8f135] border-[#c8f135] text-[#0a0a0a]"
                  : step > s.id
                  ? "bg-[#c8f135]/15 border-[#c8f135]/40 text-[#c8f135]"
                  : "bg-[#111] border-white/10 text-[#6b6866]"
              }`}>
                {step > s.id ? <CheckIcon /> : s.icon}
              </div>
              <span className={`font-['DM_Mono'] text-[0.62rem] uppercase tracking-[0.06em] transition-colors duration-200 ${
                step === s.id ? "text-[#c8f135]" : step > s.id ? "text-[#6b6866]" : "text-[#3a3836]"
              }`}>{s.label}</span>
            </button>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 mx-1 mb-5 transition-all duration-300 ${step > s.id ? "bg-[#c8f135]/30" : "bg-white/8"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-[560px] bg-[#111111] border border-white/10 rounded-2xl overflow-hidden">

        {/* Step 1 — Resume */}
        {step === 1 && (
          <div className="fade-up p-8">
            <StepHeader num="01" title="Upload your resume" desc="We'll extract your experience, education, and skills automatically from your PDF." />
            <DropZone
              file={resumeFile} dragging={resumeDrag} accept=".pdf"
              hint="Drag & drop your resume PDF here, or click to browse"
              icon={<FileIcon size={28} />}
              onDragOver={(e) => { e.preventDefault(); setResumeDrag(true); }}
              onDragLeave={() => setResumeDrag(false)}
              onDrop={(e) => { e.preventDefault(); setResumeDrag(false); const f = e.dataTransfer.files[0]; if (f && f.type === "application/pdf") setResumeFile(f); }}
              onChange={(e) => { const f = e.target.files[0]; if (f) setResumeFile(f); }}
            />
            {resumeFile && (
              <div className="mt-4 flex items-center gap-3 bg-[#c8f135]/8 border border-[#c8f135]/20 rounded-[8px] px-4 py-3">
                <FileIcon size={15} color="#c8f135" />
                <span className="font-['DM_Mono'] text-[0.75rem] text-[#c8f135] truncate">{resumeFile.name}</span>
                <span className="font-['DM_Mono'] text-[0.65rem] text-[#6b6866] ml-auto shrink-0">{(resumeFile.size / 1024).toFixed(0)} KB</span>
              </div>
            )}
          </div>
        )}

        {/* Step 2 — GitHub */}
        {step === 2 && (
          <div className="fade-up p-8">
            <StepHeader num="02" title="Connect GitHub" desc="Enter your GitHub username and we'll pull your pinned repos, languages, and contribution data." />
            <div className="flex flex-col gap-1.5 mb-4">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">GitHub username</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-['DM_Mono'] text-[0.82rem] text-[#3a3836]">@</span>
                <input
                  type="text" value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  placeholder="your-username"
                  className="w-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 focus:border-[#c8f135]/50 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] pl-8 pr-4 py-2.5 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150"
                />
              </div>
            </div>
            {githubUser && (
              <a href={normalizedGithubUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 font-['DM_Mono'] text-[0.72rem] text-[#6b6866] hover:text-[#c8f135] transition-colors no-underline">
                <ExternalIcon /> {normalizedGithubUrl.replace(/^https?:\/\//, "")}
              </a>
            )}
            <div className="mt-6 bg-[#0a0a0a] border border-white/8 rounded-[10px] p-4">
              <p className="font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.08em] text-[#3a3836] mb-3">what we'll fetch</p>
              <div className="flex flex-col gap-2">
                {["Pinned repositories", "Primary languages used", "Stars & forks count", "Contribution activity"].map(item => (
                  <div key={item} className="flex items-center gap-2 font-['DM_Mono'] text-[0.74rem] text-[#6b6866]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c8f135]/50 shrink-0" />{item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — LinkedIn */}
        {step === 3 && (
          <div className="fade-up p-8">
            <StepHeader
              num="03"
              title="Add LinkedIn profile"
              desc="Paste your LinkedIn profile URL. This step is optional but adds your profile link to the portfolio."
            />
            <div className="flex flex-col gap-1.5 mb-4">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">
                LinkedIn profile URL
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3a3836]">
                  <LinkedinIcon size={15} />
                </span>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/your-username"
                  className="w-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 focus:border-[#b09eff]/50 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] pl-10 pr-4 py-2.5 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150"
                />
              </div>
            </div>
            {linkedinUrl && (
              <a href={linkedinUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 font-['DM_Mono'] text-[0.72rem] text-[#6b6866] hover:text-[#b09eff] transition-colors no-underline">
                <ExternalIcon /> {linkedinUrl.replace("https://", "")}
              </a>
            )}
            <p className="font-['DM_Mono'] text-[0.68rem] text-[#3a3836] mt-6 text-center">
              No LinkedIn? No problem — you can skip this step.
            </p>
          </div>
        )}

        {/* Step 4 — Template Selection
        {step === 4 && (
          <div className="fade-up p-8">
            <StepHeader
              num="04"
              title="Choose your template"
              desc="Pick the design that best matches your style and profession."
            />
            <div className="grid grid-cols-1 gap-3">
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`p-4 rounded-[10px] border-2 transition-all text-left ${
                    selectedTemplate === template.id
                      ? `border-[${template.accent}] bg-[${template.accent}]/10`
                      : 'border-white/8 bg-[#0a0a0a] hover:border-white/15'
                  }`}
                  style={selectedTemplate === template.id ? {
                    borderColor: template.accent,
                    backgroundColor: `${template.accent}15`
                  } : {}}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-['Syne'] font-bold text-[0.9rem] text-[#e8e4de] mb-1">{template.name}</div>
                      <p className="font-['DM_Mono'] text-[0.7rem] text-[#6b6866]">{template.desc}</p>
                    </div>
                    <div
                      className="w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ml-3 mt-0.5"
                      style={{
                        borderColor: template.accent,
                        backgroundColor: selectedTemplate === template.id ? template.accent : 'transparent'
                      }}
                    >
                      {selectedTemplate === template.id && (
                        <div className="w-2 h-2 rounded-full bg-[#0a0a0a]" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )} */}

        {/* Footer actions */}
        <div className="flex flex-col gap-3 px-8 pb-8 pt-2">
          {error && (
            <div className="rounded-xl border border-[#ff5c3a]/20 bg-[#2d1310] px-4 py-3 text-[#ff8a7a] text-sm">
              {error}
            </div>
          )}
          <div className="flex items-center justify-between">
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)}
                className="font-['DM_Mono'] text-[0.78rem] text-[#6b6866] hover:text-[#f0ede8] transition-colors bg-transparent border-none cursor-pointer flex items-center gap-1.5">
                <ChevronLeftIcon /> Back
              </button>
            ) : <div />}

            <div className="flex items-center gap-3">
              {step === 3 && (
                <button onClick={handleGenerate} disabled={generating}
                  className="font-['DM_Mono'] text-[0.75rem] text-[#6b6866] hover:text-[#f0ede8] transition-colors bg-transparent border-none cursor-pointer disabled:opacity-40">
                  Skip & generate
                </button>
              )}
              {step < 3 ? (
                <button onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()}
                  className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] text-[#0a0a0a] font-['Syne'] font-bold text-[0.85rem] px-5 py-2.5 rounded-[8px] transition-all duration-150 border-none cursor-pointer">
                  Continue <ArrowRightIcon />
                </button>
              ) : (
                <button onClick={handleGenerate} disabled={generating}
                  className="inline-flex items-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] text-[#0a0a0a] font-['Syne'] font-bold text-[0.9rem] px-6 py-2.5 rounded-[8px] transition-all duration-150 border-none cursor-pointer">
                  {generating ? <><Spinner /> Generating...</> : <><SparkleIcon /> Generate</>}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="font-['DM_Mono'] text-[0.68rem] text-[#3a3836] mt-5 tracking-[0.04em]">Step {step} of {STEPS.length}</p>
    </div>
  );
}

function StepHeader({ num, title, desc }) {
  return (
    <div className="mb-6">
      <p className="font-['DM_Mono'] text-[0.68rem] text-[#c8f135] tracking-[0.08em] mb-2">{num} —</p>
      <h2 className="font-['Syne'] font-extrabold text-[1.4rem] tracking-[-0.03em] text-[#f0ede8] mb-1">{title}</h2>
      <p className="font-['DM_Mono'] text-[0.76rem] text-[#6b6866] leading-[1.65]">{desc}</p>
    </div>
  );
}

function DropZone({ file, dragging, accept, hint, icon, accentColor = "#c8f135", onDragOver, onDragLeave, onDrop, onChange }) {
  return (
    <div onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
      className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
        dragging ? "border-[#c8f135]/60 bg-[#c8f135]/5" : file ? "border-white/15 bg-[#0a0a0a]" : "border-white/12 hover:border-white/22 bg-[#0a0a0a]"
      }`}>
      <input type="file" accept={accept} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" onChange={onChange} />
      <div className="flex flex-col items-center gap-3 pointer-events-none">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${accentColor}15`, color: accentColor }}>{icon}</div>
        {file ? (
          <div className="flex flex-col items-center gap-1">
            <span className="font-['Syne'] font-bold text-[0.9rem] text-[#f0ede8]">File selected</span>
            <span className="font-['DM_Mono'] text-[0.72rem]" style={{ color: accentColor }}>{file.name}</span>
          </div>
        ) : (
          <>
            <p className="font-['DM_Mono'] text-[0.76rem] text-[#6b6866] leading-[1.6] max-w-[220px]">{hint}</p>
            <span className="font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.06em] text-[#3a3836]">{accept.replace(".", "").toUpperCase()} only</span>
          </>
        )}
      </div>
    </div>
  );
}

function FileIcon({ size = 18, color = "currentColor" }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>;
}
function GithubIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>;
}
function LinkedinIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
}
function CheckIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>;
}
function ArrowRightIcon() {
  return <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function ChevronLeftIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>;
}
function ExternalIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>;
}
function SparkleIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.3L12 16.5l-6.2 4.5 2.4-7.3L2 9.2h7.6z"/></svg>;
}
function Spinner() {
  return <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeOpacity="0.3"/><path d="M12 2v4"/></svg>;
}