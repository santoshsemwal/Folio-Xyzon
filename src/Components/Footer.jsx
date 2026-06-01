const STACK = ["React", "Node.js", "Express", "MongoDB"];

const LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how" },
    { label: "Themes", href: "#themes" },
    { label: "Changelog", href: "/changelog" },
  ],
  Developers: [
    { label: "GitHub", href: "https://github.com" },
    { label: "API docs", href: "/docs" },
    { label: "Open source", href: "/oss" },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/8 bg-[#0a0a0a] mt-auto">

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 no-underline group w-fit">
              <span className="w-5 h-5 rounded-[4px] bg-[#c8f135] transition-transform duration-200 group-hover:rotate-12" />
              <span className="font-['Syne'] font-extrabold text-[1.1rem] tracking-tight text-[#f0ede8]">
                Folio
              </span>
            </a>

            <p className="font-['DM_Mono'] text-[0.76rem] text-[#6b6866] leading-[1.7] max-w-[200px]">
              Build stunning developer portfolios from your existing data. No design skills needed.
            </p>

            {/* Stack pills */}
            <div className="flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="
                    font-['DM_Mono'] text-[0.62rem] tracking-[0.04em]
                    text-[#6b6866] border border-white/10
                    bg-[#111111] px-2.5 py-1 rounded-[4px]
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-4">
              <p className="font-['DM_Mono'] text-[0.65rem] uppercase tracking-[0.1em] text-[#3a3836]">
                {group}
              </p>
              <ul className="flex flex-col gap-3 list-none m-0 p-0">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="
                        font-['DM_Mono'] text-[0.78rem] tracking-[0.01em]
                        text-[#6b6866] hover:text-[#f0ede8]
                        transition-colors duration-200 no-underline
                      "
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-['DM_Mono'] text-[0.68rem] text-[#3a3836] tracking-[0.03em]">
            © {year} Folio. Built with Love
          </p>

          {/* Status indicator */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8f135] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c8f135]" />
            </span>

          </div>

        </div>
      </div>

    </footer>
  );
}

function ArrowRight() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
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
