import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

// Later, when your logo is ready: put it in frontend/public/logo.png
// and change this to: const LOGO_SRC = "/logo.png";
const LOGO_SRC = null;

const navItems = [
  { name: "Home", path: "/" },
  { name: "Website", path: "/website" },
  { name: "Mobile App", path: "/mobile-app" },
  {
    name: "Maintenance",
    path: "/maintenance",
    dropdown: [
      { name: "Website Maintenance", path: "/website-maintenance" },
      { name: "Application Maintenance", path: "/application-maintenance" },
      { name: "Technical Support", path: "/technical-support" },
    ],
  },
  { name: "SEO", path: "/seo" },
  { name: "About Us", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
  { name: "Privacy Policy", path: "/privacy-policy" },
];

// Tiny twinkling dots in the header background
const sparkles = [
  { l: "6%", t: "28%", d: "0s" },
  { l: "17%", t: "72%", d: "1.2s" },
  { l: "29%", t: "20%", d: "2.1s" },
  { l: "44%", t: "80%", d: "0.6s" },
  { l: "58%", t: "16%", d: "1.8s" },
  { l: "71%", t: "68%", d: "2.6s" },
  { l: "83%", t: "30%", d: "0.9s" },
  { l: "93%", t: "74%", d: "1.5s" },
];

const LogoMark = () =>
  LOGO_SRC ? (
    <img
      src={LOGO_SRC}
      alt="Eliteinova logo"
      className="h-[53px] w-[53px] object-contain"
    />
  ) : (
    <svg
      width="53"
      height="53"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="eliteGradient" x1="5" y1="5" x2="55" y2="55">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="55%" stopColor="#477BFF" />
          <stop offset="100%" stopColor="#A044FF" />
        </linearGradient>
      </defs>
      <path
        d="M46 5H24C12 5 5 14 5 27V42C5 51 11 56 19 56H38L49 44H20C17 44 16 42 16 39V35H38L49 23H17C18 17 22 16 27 16H39L46 5Z"
        fill="url(#eliteGradient)"
      />
      <path d="M27 27H45L34 38H16L27 27Z" fill="#071B40" />
    </svg>
  );

const Chevron = ({ open, className = "" }) => (
  <svg
    className={`h-4 w-4 transition-transform duration-300 ${
      open ? "rotate-180" : ""
    } ${className}`}
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M5 7L10 12L15 7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Header = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [pillAnimate, setPillAnimate] = useState(false);

  const closeTimer = useRef(null);
  const dropdownRef = useRef(null);
  const itemRefs = useRef([]);
  const progressRef = useRef(null);

  // Parent "Maintenance" stays active on its child pages too
  const isItemActive = (item) =>
    item.dropdown
      ? pathname === item.path ||
        item.dropdown.some((s) => pathname === s.path)
      : pathname === item.path;

  const activeIdx = navItems.findIndex(isItemActive);
  const targetIdx = hoverIdx ?? activeIdx;

  // Close everything whenever the page changes
  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdown(false);
    setMobileDropdown(false);
    setHoverIdx(null);
  }, [pathname]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Shrink on scroll + scroll progress line
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${
          max > 0 ? Math.min(y / max, 1) : 0
        })`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Move the sliding pill to the hovered (or active) nav item
  const measure = () => {
    const el = itemRefs.current[targetIdx];
    if (!el) {
      setPill((p) => ({ ...p, ready: false }));
      return;
    }
    setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    requestAnimationFrame(() => setPillAnimate(true));
  };

  useLayoutEffect(measure, [targetIdx, pathname]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [targetIdx]);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setDesktopDropdown(true);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDesktopDropdown(false), 150);
  };

  return (
    <header
      className={`ei-header sticky top-0 z-50 w-full text-white transition-all duration-300 ${
        scrolled
          ? "bg-[#0c1e3f]/85 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "bg-[#0c1e3f]"
      }`}
    >
      {/* All keyframes live here so no Tailwind config change is needed */}
      <style>{`
        @keyframes ei-aurora-a { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(120px,18px) scale(1.25); } }
        @keyframes ei-aurora-b { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-140px,-14px) scale(1.2); } }
        @keyframes ei-border-flow { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes ei-streak { 0% { transform: translateX(-120%); } 100% { transform: translateX(1200%); } }
        @keyframes ei-twinkle { 0%,100% { opacity: .05; transform: scale(.6); } 50% { opacity: .9; transform: scale(1.4); } }
        @keyframes ei-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
        @keyframes ei-glow { 0%,100% { opacity: .25; transform: scale(.85); } 50% { opacity: .6; transform: scale(1.15); } }
        @keyframes ei-ring { 0% { box-shadow: 0 0 0 0 rgba(54,132,255,.5); } 100% { box-shadow: 0 0 0 16px rgba(54,132,255,0); } }
        @keyframes ei-shine { 0% { transform: translateX(-250%) skewX(-20deg); } 100% { transform: translateX(450%) skewX(-20deg); } }
        @keyframes ei-drop { 0% { opacity: 0; transform: translateY(-8px); } 100% { opacity: 1; transform: translateY(0); } }

        .ei-aurora-a { animation: ei-aurora-a 14s ease-in-out infinite; }
        .ei-aurora-b { animation: ei-aurora-b 17s ease-in-out infinite; }
        .ei-border-flow { background-size: 200% 100%; animation: ei-border-flow 6s linear infinite; }
        .ei-streak { animation: ei-streak 7s ease-in-out infinite; }
        .ei-twinkle { animation: ei-twinkle 3.6s ease-in-out infinite; }
        .ei-float { animation: ei-float 4s ease-in-out infinite; }
        .ei-glow { animation: ei-glow 3.4s ease-in-out infinite; }
        .ei-ring { animation: ei-ring 2.4s ease-out infinite; }
        .ei-drop { animation: ei-drop .3s ease-out both; }

        @media (prefers-reduced-motion: reduce) {
          .ei-header *, .ei-header *::before, .ei-header *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ===== BACKGROUND EFFECTS ===== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* drifting aurora glows */}
        <div className="ei-aurora-a absolute -top-24 left-1/4 h-48 w-96 rounded-full bg-blue-600/15 blur-[100px]" />
        <div className="ei-aurora-b absolute -bottom-20 right-1/4 h-40 w-80 rounded-full bg-purple-600/15 blur-[100px]" />
        <div className="ei-aurora-a absolute -bottom-24 left-0 h-36 w-72 rounded-full bg-cyan-500/10 blur-[90px]" />

        {/* faint tech grid, fades out at the edges */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        {/* twinkling dots */}
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="ei-twinkle absolute h-1 w-1 rounded-full bg-cyan-300"
            style={{ left: s.l, top: s.t, animationDelay: s.d }}
          />
        ))}

        {/* light streak travelling along the bottom edge */}
        <div className="absolute bottom-0 left-0 h-px w-full bg-cyan-400/10">
          <div className="ei-streak h-px w-24 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        </div>
      </div>

      {/* ===== MAIN BAR ===== */}
      <div
        className={`relative mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 transition-all duration-300 lg:px-8 xl:px-10 ${
          scrolled ? "min-h-[72px] py-2" : "min-h-[88px] py-3"
        }`}
      >
        {/* LEFT: LOGO + COMPANY NAME */}
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <div className="relative">
            <span className="ei-glow absolute inset-0 rounded-full bg-cyan-400/40 blur-xl" />
            <div
              className={`ei-float relative transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 ${
                scrolled ? "scale-90" : ""
              }`}
            >
              <LogoMark />
            </div>
          </div>
          <div className="leading-tight">
            <h1 className="text-[19px] font-bold tracking-tight text-white sm:text-[22px]">
              Eliteinova
            </h1>
            <span className="block h-[2px] w-0 rounded-full bg-gradient-to-r from-cyan-300 to-purple-400 transition-all duration-500 group-hover:w-full" />
            <p className="mt-1 text-[13px] font-medium text-slate-300 transition-colors duration-300 group-hover:text-cyan-200 sm:text-[15px]">
              Tech Pvt Ltd
            </p>
          </div>
        </Link>

        {/* CENTER: NAVIGATION */}
        <nav className="hidden xl:block">
          {/* animated flowing gradient border */}
          <div className="ei-border-flow rounded-full bg-[linear-gradient(90deg,rgba(34,211,238,0.5),rgba(59,130,246,0.15),rgba(168,85,247,0.5),rgba(59,130,246,0.15),rgba(34,211,238,0.5))] p-[1px]">
            <div className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#102b50] via-[#183b67] to-[#102b50] px-1 py-1 shadow-[inset_0_0_20px_rgba(30,150,255,0.1)]">
              <ul
                className="relative flex items-center"
                onMouseLeave={() => setHoverIdx(null)}
              >
                {/* sliding highlight pill */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 top-0 rounded-full border border-cyan-400/60 bg-gradient-to-b from-cyan-400/20 to-blue-500/10 shadow-[0_0_14px_rgba(34,211,238,0.35)] ${
                    pillAnimate
                      ? "transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                      : ""
                  } ${pill.ready ? "opacity-100" : "opacity-0"}`}
                  style={{ left: pill.left, width: pill.width }}
                >
                  <span className="absolute -bottom-px left-1/2 h-[2px] w-1/2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]" />
                </span>

                {navItems.map((item, i) => {
                  const highlighted = targetIdx === i;
                  return (
                    <li
                      key={item.name}
                      className="relative"
                      ref={(el) => {
                        itemRefs.current[i] = el;
                        if (item.dropdown) dropdownRef.current = el;
                      }}
                      onMouseEnter={() => {
                        setHoverIdx(i);
                        if (item.dropdown) openDropdown();
                      }}
                      onMouseLeave={item.dropdown ? closeDropdown : undefined}
                    >
                      <NavLink
                        to={item.path}
                        end
                        onFocus={() => setHoverIdx(i)}
                        onBlur={() => setHoverIdx(null)}
                        className={`relative z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-semibold transition-colors duration-300 2xl:px-3 2xl:text-[15px] ${
                          highlighted ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {item.name}
                        {item.dropdown && (
                          <Chevron
                            open={desktopDropdown}
                            className={highlighted ? "text-cyan-300" : ""}
                          />
                        )}
                      </NavLink>

                      {/* MAINTENANCE DROPDOWN */}
                      {item.dropdown && (
                        <div
                          className={`absolute left-0 top-full z-50 w-64 pt-3 transition-all duration-300 ${
                            desktopDropdown
                              ? "visible translate-y-0 opacity-100"
                              : "invisible translate-y-2 opacity-0"
                          }`}
                        >
                          <div className="relative rounded-2xl border border-cyan-400/25 bg-[#0b2041]/95 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.45),0_0_25px_rgba(34,211,238,0.08)] backdrop-blur-xl">
                            {/* little pointer notch */}
                            <span className="absolute -top-1.5 left-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/25 bg-[#0b2041]" />
                            {item.dropdown.map((sub, j) => (
                              <NavLink
                                key={sub.name}
                                to={sub.path}
                                style={{
                                  transitionDelay: desktopDropdown
                                    ? `${80 + j * 70}ms`
                                    : "0ms",
                                }}
                                className={({ isActive }) =>
                                  `group/sub relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm transition-all duration-300 hover:bg-cyan-400/10 hover:text-cyan-300 ${
                                    desktopDropdown
                                      ? "translate-x-0 opacity-100"
                                      : "-translate-x-3 opacity-0"
                                  } ${
                                    isActive
                                      ? "bg-cyan-400/10 text-cyan-300"
                                      : "text-slate-300"
                                  }`
                                }
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/40 transition-all duration-300 group-hover/sub:scale-150 group-hover/sub:bg-cyan-300 group-hover/sub:shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                                <span className="transition-transform duration-300 group-hover/sub:translate-x-1">
                                  {sub.name}
                                </span>
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>

        {/* RIGHT: CONNECT BUTTON */}
        <Link
          to="/contact"
          className="group relative hidden shrink-0 items-center gap-2 overflow-visible rounded-full bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] px-6 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(40,130,255,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(65,150,255,0.55)] active:translate-y-0 active:scale-95 sm:flex"
        >
          {/* pulsing ring */}
          <span className="ei-ring pointer-events-none absolute inset-0 rounded-full" />
          {/* shine sweep on hover */}
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[250%] bg-white/30 blur-[2px] group-hover:[animation:ei-shine_0.9s_ease]" />
          </span>
          <span className="relative">Connect With Us</span>
          <svg
            className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4 10H16M10 4L16 10L10 16"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        {/* MOBILE MENU BUTTON (hamburger morphs into an X) */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#12305a] text-white transition hover:bg-cyan-400/20 hover:shadow-[0_0_14px_rgba(34,211,238,0.3)] active:scale-95 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-[7px]"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "scale-x-0 opacity-0" : ""
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-[7px]"
            }`}
          />
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`relative overflow-hidden border-t border-cyan-400/10 bg-[#061a36]/95 backdrop-blur-xl transition-all duration-500 xl:hidden ${
          mobileOpen
            ? "max-h-[900px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 py-4">
          <ul className="flex flex-col gap-1">
            {navItems.map((item, i) => {
              const active = isItemActive(item);
              return (
                <li
                  key={item.name}
                  style={{ transitionDelay: mobileOpen ? `${i * 45}ms` : "0ms" }}
                  className={`transition-all duration-500 ${
                    mobileOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-6 opacity-0"
                  }`}
                >
                  <div className="flex items-center">
                    <NavLink
                      to={item.path}
                      end
                      className={`relative flex-1 overflow-hidden rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        active
                          ? "border-cyan-400/60 bg-gradient-to-r from-[#12305a] to-[#12305a]/40 text-white"
                          : "border-transparent text-slate-200 hover:bg-cyan-400/10 hover:text-cyan-300"
                      }`}
                    >
                      {active && (
                        <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                      )}
                      {item.name}
                    </NavLink>

                    {item.dropdown && (
                      <button
                        onClick={() => setMobileDropdown((o) => !o)}
                        className="px-4 py-3 text-cyan-300"
                        aria-label="Toggle maintenance submenu"
                        aria-expanded={mobileDropdown}
                      >
                        <Chevron open={mobileDropdown} />
                      </button>
                    )}
                  </div>

                  {item.dropdown && mobileDropdown && (
                    <div className="ei-drop ml-5 border-l border-cyan-400/30 pl-3">
                      {item.dropdown.map((sub) => (
                        <NavLink
                          key={sub.name}
                          to={sub.path}
                          className={({ isActive }) =>
                            `block rounded-lg px-4 py-3 text-sm transition hover:translate-x-1 hover:text-cyan-300 ${
                              isActive ? "text-cyan-300" : "text-slate-400"
                            }`
                          }
                        >
                          {sub.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            to="/contact"
            className="group relative mt-4 flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95 sm:hidden"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[250%] bg-white/30 blur-[2px] group-hover:[animation:ei-shine_0.9s_ease]" />
            <span className="relative">Connect With Us</span>
            <svg
              className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M4 10H16M10 4L16 10L10 16"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </nav>
      </div>

      {/* SCROLL PROGRESS LINE */}
      <div
        ref={progressRef}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_10px_rgba(54,132,255,0.8)]"
      />
    </header>
  );
};

export default Header;