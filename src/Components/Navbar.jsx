import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Themes", href: "#themes" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const updateAuthState = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("storage", updateAuthState);
    window.addEventListener("authchange", updateAuthState);
    return () => {
      window.removeEventListener("storage", updateAuthState);
      window.removeEventListener("authchange", updateAuthState);
    };
  }, []);

  return (
    <>
      <nav
        className={`
          sticky top-0 z-50 w-full transition-all duration-300
          ${scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 shadow-[0_1px_0_0_rgba(255,255,255,0.05)]"
            : "bg-transparent border-b border-white/5"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 group no-underline"
            aria-label="Folio home"
          >
            <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
            <span className="font-['Syne'] font-extrabold text-[1.15rem] tracking-tight text-[#f0ede8] leading-none">
              Folio
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="
                    font-['DM_Mono'] text-[0.75rem] uppercase tracking-[0.06em]
                    text-[#6b6866] hover:text-[#f0ede8]
                    transition-colors duration-200 no-underline
                  "
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to={isLoggedIn ? "/Dashboard" : "/login"}
              className="
                font-['DM_Mono'] text-[0.78rem] tracking-[0.03em]
                text-[#6b6866] hover:text-[#f0ede8]
                transition-colors duration-200 no-underline
                px-3 py-2
              "
            >
              {isLoggedIn ? "Dashboard" : "Login"}
            </Link>
 
            <a
              href="/get-started"
              className="
                inline-flex items-center gap-2
                bg-[#c8f135] hover:bg-[#d4f54e] active:scale-95
                text-[#0a0a0a] font-['Syne'] font-bold
                text-[0.82rem] tracking-[-0.01em]
                px-4 py-2 rounded-[7px]
                transition-all duration-150 no-underline
              "
            >
              Get started
              <ArrowRight />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="
              md:hidden flex flex-col justify-center items-center
              w-9 h-9 gap-[5px] rounded-[6px]
              border border-white/10 hover:border-white/20
              bg-transparent transition-colors duration-150
              cursor-pointer
            "
          >
            <span
              className={`
                block h-[1.5px] bg-[#f0ede8] rounded-full
                transition-all duration-250 origin-center
                ${menuOpen ? "w-4 rotate-45 translate-y-[6.5px]" : "w-4"}
              `}
            />
            <span
              className={`
                block h-[1.5px] bg-[#f0ede8] rounded-full
                transition-all duration-250
                ${menuOpen ? "w-0 opacity-0" : "w-3"}
              `}
            />
            <span
              className={`
                block h-[1.5px] bg-[#f0ede8] rounded-full
                transition-all duration-250 origin-center
                ${menuOpen ? "w-4 -rotate-45 -translate-y-[6.5px]" : "w-4"}
              `}
            />
          </button>

        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`
            md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}
            bg-[#111111] border-t border-white/8
          `}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  font-['DM_Mono'] text-[0.8rem] uppercase tracking-[0.06em]
                  text-[#6b6866] hover:text-[#f0ede8]
                  py-3 border-b border-white/5 last:border-b-0
                  transition-colors duration-200 no-underline
                "
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/8">
              <Link
                to={isLoggedIn ? "/Dashboard" : "/login"}
                onClick={() => setMenuOpen(false)}
                className="
                  font-['DM_Mono'] text-[0.8rem] tracking-[0.03em]
                  text-[#6b6866] hover:text-[#f0ede8]
                  py-2.5 text-center rounded-[7px]
                  border border-white/10 hover:border-white/20
                  transition-all duration-150 no-underline
                "
              >
                {isLoggedIn ? "Dashboard" : "Login"}
              </Link>

              <a
                href="/get-started"
                onClick={() => setMenuOpen(false)}
                className="
                  inline-flex items-center justify-center gap-2
                  bg-[#c8f135] hover:bg-[#d4f54e] active:scale-95
                  text-[#0a0a0a] font-['Syne'] font-bold
                  text-[0.85rem] tracking-[-0.01em]
                  py-2.5 rounded-[7px]
                  transition-all duration-150 no-underline
                "
              >
                Get started
                <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

function ArrowRight() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 6.5h9M7.5 3l3.5 3.5L7.5 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
