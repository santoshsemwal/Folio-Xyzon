import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);

  const passwordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: "", color: "" };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    const levels = [
      { label: "Too short", color: "#ff5c3a" },
      { label: "Weak", color: "#ff5c3a" },
      { label: "Fair", color: "#ffbe2e" },
      { label: "Good", color: "#c8f135" },
      { label: "Strong", color: "#c8f135" },
    ];
    return { score, ...levels[score] };
  };

  const strength = passwordStrength(form.password);

  const handleChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.password || !form.confirm) {
    setError("Please fill in all fields.");
    return;
  }

  if (form.password !== form.confirm) {
    setError("Passwords do not match.");
    return;
  }

  if (form.password.length < 8) {
    setError("Password must be at least 8 characters.");
    return;
  }

  if (!agreed) {
    setError("Please agree to the terms to continue.");
    return;
  }

  try {
    setLoading(true);
    setError("");

    const res = await API.post("/users/register", {
      name: form.name,
      email: form.email,
      password: form.password,
    });
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    window.dispatchEvent(new Event("authchange"));

    navigate("/Login");
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Registration failed"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16 relative overflow-hidden  bg-[#0a0a0a]">
      {/* bg glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[420px]"
        style={{ background: "radial-gradient(ellipse, rgba(200,241,53,0.06) 0%, transparent 70%)" }}
      />

      <div className="w-full max-w-[440px] z-10">

        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 no-underline mb-6 group">
            <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
            <span className="font-['Syne'] font-extrabold text-[1.1rem] tracking-tight text-[#f0ede8]">Folio</span>
          </Link>
          <h1 className="font-['Syne'] font-extrabold text-[1.9rem] tracking-[-0.04em] text-[#f0ede8] mb-2">
            Create your account
          </h1>
          <p className="font-['DM_Mono'] text-[0.78rem] text-[#6b6866]">
            Build your portfolio in under 2 minutes
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-8">

          {/* OAuth buttons */}
          <div className="flex flex-col gap-3 mb-6">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-transparent border border-white/12 hover:border-white/22 hover:bg-white/5 text-[#f0ede8] font-['DM_Mono'] text-[0.8rem] py-2.5 rounded-[8px] transition-all duration-150 cursor-pointer"
            >
              <GithubIcon />
              Sign up with GitHub
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-transparent border border-white/12 hover:border-white/22 hover:bg-white/5 text-[#f0ede8] font-['DM_Mono'] text-[0.8rem] py-2.5 rounded-[8px] transition-all duration-150 cursor-pointer"
            >
              <GoogleIcon />
              Sign up with Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/8" />
            <span className="font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.08em] text-[#3a3836]">or</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>

            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Chen"
                autoComplete="name"
                className="w-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 focus:border-[#c8f135]/50 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] px-4 py-2.5 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 focus:border-[#c8f135]/50 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] px-4 py-2.5 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  className="w-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 focus:border-[#c8f135]/50 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] px-4 py-2.5 pr-11 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6866] hover:text-[#f0ede8] transition-colors bg-transparent border-none cursor-pointer p-0.5"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>

              {/* Strength meter */}
              {form.password && (
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex gap-1 flex-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{
                          background: i <= strength.score ? strength.color : "rgba(255,255,255,0.08)",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="font-['DM_Mono'] text-[0.62rem] tracking-[0.04em] min-w-[44px] text-right transition-colors duration-300"
                    style={{ color: strength.color }}
                  >
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="font-['DM_Mono'] text-[0.7rem] uppercase tracking-[0.07em] text-[#6b6866]">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  className={`w-full bg-[#0a0a0a] border hover:border-white/20 focus:outline-none text-[#f0ede8] font-['DM_Mono'] text-[0.82rem] px-4 py-2.5 pr-11 rounded-[8px] placeholder-[#3a3836] transition-colors duration-150 ${
                    form.confirm && form.password !== form.confirm
                      ? "border-[#ff5c3a]/50 focus:border-[#ff5c3a]/70"
                      : form.confirm && form.password === form.confirm
                      ? "border-[#c8f135]/40 focus:border-[#c8f135]/60"
                      : "border-white/10 focus:border-[#c8f135]/50"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6866] hover:text-[#f0ede8] transition-colors bg-transparent border-none cursor-pointer p-0.5"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
                </button>
                {form.confirm && form.password === form.confirm && (
                  <span className="absolute right-9 top-1/2 -translate-y-1/2 text-[#c8f135]">
                    <CheckIcon />
                  </span>
                )}
              </div>
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-3 cursor-pointer group mt-1">
              <div
                onClick={() => setAgreed((v) => !v)}
                className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-all duration-150 ${
                  agreed
                    ? "bg-[#c8f135] border-[#c8f135]"
                    : "bg-transparent border-white/20 group-hover:border-white/40"
                }`}
              >
                {agreed && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className="font-['DM_Mono'] text-[0.73rem] text-[#6b6866] leading-[1.5]">
                I agree to the{" "}
                <Link to="/terms" className="text-[#f0ede8] hover:text-[#c8f135] transition-colors no-underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-[#f0ede8] hover:text-[#c8f135] transition-colors no-underline">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-[#ff5c3a]/10 border border-[#ff5c3a]/20 text-[#ff5c3a] font-['DM_Mono'] text-[0.72rem] px-3 py-2.5 rounded-[7px]">
                <ErrorIcon />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#c8f135] hover:bg-[#d4f54e] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] text-[#0a0a0a] font-['Syne'] font-bold text-[0.88rem] py-3 rounded-[8px] transition-all duration-150 mt-1 cursor-pointer border-none"
            >
              {loading ? <Spinner /> : "Create account"}
            </button>

          </form>
        </div>

        {/* Login link */}
        <p className="text-center font-['DM_Mono'] text-[0.76rem] text-[#6b6866] mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-[#c8f135] hover:text-[#d4f54e] transition-colors no-underline">
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
}

// ─── ICONS ───────────────────────────────────────────────────────────────────

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeOpacity="0.3"/>
      <path d="M12 2v4"/>
    </svg>
  );
}