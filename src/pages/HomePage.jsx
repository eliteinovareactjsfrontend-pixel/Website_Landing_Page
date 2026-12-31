import React, { useRef, useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
// Image file lives at: src/assets/hbanner.png
import HERO_IMAGE from "../assets/hbanner.png";
// Image file lives at: src/assets/matrimony.png
import MATRI_IMG from "../assets/matrimony.png";
// Image file lives at: src/assets/property.png
import PROP_IMG from "../assets/property.png";
// Image file lives at: src/assets/company.png
import COMPANY_IMG from "../assets/company.png";
// Image file lives at: src/assets/about.png
import ABOUT_IMG from "../assets/habout.png";

// Brand Universe card images
// Image file lives at: src/assets/btechnology.png
import BU_TECH_IMG from "../assets/btechnology.png";
// Image file lives at: src/assets/bmatrimony.png
import BU_MATRI_IMG from "../assets/bmatrimony.png";
// Image file lives at: src/assets/bproperties.png
import BU_PROP_IMG from "../assets/bproperties.png";

// ===== ECOSYSTEM CARD LOGOS / IMAGES (put these files in src/assets/ecosystem/) =====
// TODO: uncomment these when the images are ready, then set logo/image in `brands` below
import TECH_LOGO from "../assets/tech-logo.png";
import MATRI_LOGO from "../assets/matrimony-logo.png";
import PROP_LOGO from "../assets/properties-logo.png";

// Product Categories images (src/assets/products/)
import PC_WEB_IMG from "../assets/web-design.png";
import PC_MAINT_IMG from "../assets/maintenance.png";
import PC_MOBILE_IMG from "../assets/mobile-app.png";
import PC_SEO_IMG from "../assets/seo.png";

// NOTE: the page background (glows, grid, shapes, particles, 3D effects)
// now lives in components/common/Background.jsx and is added once in App.jsx.

// Small lights that twinkle on the city (position in % of the image)
const twinkles = [
  { l: "52%", t: "14%", d: "0s" },
  { l: "63%", t: "9%", d: "1.1s" },
  { l: "40%", t: "38%", d: "2.2s" },
  { l: "74%", t: "38%", d: "0.6s" },
  { l: "86%", t: "50%", d: "1.7s" },
  { l: "30%", t: "52%", d: "2.8s" },
];

// Warm window lights flickering on the buildings
const windows = [
  { l: "34%", t: "46%", d: "0s" },
  { l: "37%", t: "55%", d: "1.4s" },
  { l: "45%", t: "42%", d: "0.7s" },
  { l: "48%", t: "58%", d: "2.1s" },
  { l: "58%", t: "34%", d: "1.9s" },
  { l: "66%", t: "48%", d: "0.3s" },
  { l: "70%", t: "60%", d: "2.6s" },
  { l: "79%", t: "45%", d: "1.1s" },
  { l: "83%", t: "58%", d: "2.4s" },
  { l: "55%", t: "62%", d: "0.9s" },
];

// Shimmering ripples on the water
const ripples = [
  { l: "28%", t: "85%", w: "30%", d: "0s" },
  { l: "46%", t: "88%", w: "38%", d: "1.3s" },
  { l: "34%", t: "91%", w: "26%", d: "2.4s" },
  { l: "58%", t: "93%", w: "30%", d: "0.7s" },
];

// Floating glass chips shown in front of the city (3D depth)
const chips = [
  { label: "Websites", pos: "left-[4%] top-[14%]", z: 70, d: "0s" },
  { label: "Matrimony", pos: "right-[4%] top-[8%]", z: 90, d: "1.2s" },
  { label: "Real Estate", pos: "right-[10%] bottom-[22%]", z: 60, d: "2.1s" },
];

// Tiny sparkles floating inside each brand card (position in % of the card)
const cardSparks = [
  { l: "58%", s: 3, dur: "7s", d: "0s" },
  { l: "68%", s: 4, dur: "9s", d: "2s" },
  { l: "78%", s: 3, dur: "8s", d: "4s" },
  { l: "88%", s: 4, dur: "10s", d: "1s" },
  { l: "94%", s: 3, dur: "7.5s", d: "5s" },
  { l: "50%", s: 3, dur: "11s", d: "3s" },
];

// ===== the three brand cards =====
// Edit text / links / colours here only.
//  fullBleed : picture covers the whole card, text sits on a soft fade
//  fade      : colour of that fade (only used when fullBleed is true)
//  fadeW     : width of that fade (only used when fullBleed is true)
//  fancyBtn  : pill button with shine + rotating arrow circle
//  arrowCls  : colours of that arrow circle (only used when fancyBtn is true)
//  accent    : glow colour used by the animated border, sparkles and bottom line
const brands = [
  {
    key: "tech",
    logo: TECH_LOGO, 
    image: COMPANY_IMG,
    imgPos: "100% 40%",
    title: "Eliteinova",
    sub: "Tech Pvt Ltd",
    text: "Smart Technology for a Better Tomorrow.",
    button: "Explore Technology",
    href: "https://www.eliteinovatechpvtltd.in/",
    fullBleed: true,
    fade: "from-[#06152f] via-[#06152f]/90 to-transparent",
    fadeW: "w-[64%]",
    fancyBtn: true,
    arrowCls:
      "bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] text-white shadow-[0_0_10px_rgba(54,132,255,0.7)]",
    accent: "#22d3ee",

    // card look
    card: "border-cyan-400/25 bg-gradient-to-br from-[#06152f] via-[#0a2350] to-[#0b2d66] hover:border-cyan-300/60 hover:shadow-[0_18px_50px_rgba(34,211,238,0.22)]",
    titleCls: "text-white",
    subCls: "text-slate-200",
    textCls: "text-slate-100 font-semibold",
    btnCls:
      "border border-white/40 bg-[#0a1a38]/80 text-white shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:border-cyan-300 hover:brightness-125",
  },
  {
    key: "matrimony",
    logo: MATRI_LOGO,
    image: MATRI_IMG,
    imgPos: "75% 8%",
    title: "Eliteinova",
    sub: "Matrimony",
    text: "Find Your Life Partner with Trust & Care.",
    button: "Explore Matrimony",
    href: "https://eliteinovamatrimony.in/",
    fullBleed: true,
    fade: "from-[#f6dfa6]/95 via-[#f6dfa6]/55 to-transparent",
    fancyBtn: true,
    arrowCls:
      "bg-gradient-to-br from-[#ffe9a8] to-[#e8b74a] text-[#6b0f2e] shadow-[0_0_10px_rgba(255,223,140,0.7)]",
    accent: "#f5b942",

    card: "border-amber-200/40 bg-[#f3d58f] hover:border-amber-200 hover:shadow-[0_18px_50px_rgba(245,185,66,0.4)]",
    titleCls: "text-[#3b0d1a]",
    subCls: "text-[#8f1240] font-bold",
    textCls: "text-[#3b0d1a] font-semibold",
    btnCls:
      "border border-[#f3d58f]/80 bg-gradient-to-r from-[#6b0f2e] to-[#a3194a] text-[#ffe9b0] shadow-[0_8px_20px_rgba(107,15,46,0.55)] hover:shadow-[0_10px_26px_rgba(163,25,74,0.65)] hover:brightness-110",
  },
  {
    key: "properties",
    logo: PROP_LOGO,
    image: PROP_IMG,
    // shows the house on the right side clearly
    imgPos: "85% 50%",
    title: "Eliteinova",
    sub: "Properties Hub",
    text: "Discover Premium Homes & Better Living.",
    button: "Explore Properties",
    href: "https://eliteinovapropertieshub.in/",
    fullBleed: true,
    // solid light backing on the left, fades out to the right
    fade: "from-[#eaf5ff] via-[#eaf5ff]/90 to-transparent",
    fadeW: "w-[63%]",
    fancyBtn: true,
    arrowCls:
      "bg-gradient-to-br from-[#e6f7ff] to-[#7cc8f5] text-[#14532d] shadow-[0_0_10px_rgba(125,200,245,0.8)]",
    accent: "#38bdf8",

    card: "border-sky-300/40 bg-[#d3e9fb] hover:border-sky-200 hover:shadow-[0_18px_50px_rgba(56,189,248,0.35)]",
    titleCls: "text-[#0f3d22]",
    subCls: "text-[#14532d] font-bold",
    textCls: "text-[#0a2e1a] font-bold [text-shadow:0_1px_6px_rgba(255,255,255,0.9)]",
    btnCls:
      "border border-white/70 bg-gradient-to-r from-[#14532d] to-[#1f7a43] text-white shadow-[0_8px_20px_rgba(20,83,45,0.5)] hover:shadow-[0_10px_26px_rgba(31,122,67,0.6)] hover:brightness-110",
  },
];

// ===== ABOUT / WHY helpers =====
const useReveal = (threshold = 0.2) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
};

const CountUp = ({ to, suffix = "", run }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return undefined;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}{suffix}</>;
};

const Tilt = ({ className = "", style, maxX = 12, maxY = 16, children }) => {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * maxY).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * maxX).toFixed(2)}deg`);
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--glare", "1");
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    ["--ry", "--rx"].forEach((k) => el.style.setProperty(k, "0deg"));
    ["--px", "--py", "--glare"].forEach((k) => el.style.setProperty(k, "0"));
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`ab-tilt ${className}`} style={style}>
      {children}
    </div>
  );
};



const pills = [
  {
    t: "Technology",
    c: "#22d3ee",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    ),
  },
  {
    t: "Matrimony",
    c: "#f5b942",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
    ),
  },
  {
    t: "Properties",
    c: "#34d399",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />
      </svg>
    ),
  },
];

const whyCards = [
  {
    title: "Innovation Driven.",
    text: "Turning ideas into impactful solutions.",
    color: "#3b9cff",
    cls: "border-blue-400/40 from-[#0a2a63]/85 to-[#071a3f]/85",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
      </svg>
    ),
  },
  {
    title: "Customer Focused.",
    text: "Always putting our users first.",
    color: "#5aa9ff",
    cls: "border-sky-400/40 from-[#0b2a5c]/85 to-[#08193a]/85",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M16.5 14.2c2.6.3 4.5 2.3 4.5 4.8" />
      </svg>
    ),
  },
  {
    title: "Trust & Reliability.",
    text: "Building a lasting relationship.",
    color: "#f5b942",
    cls: "border-amber-400/50 from-[#3a2a10]/75 to-[#1a1a2e]/85",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3Z" />
        <path d="M8.5 12l2.5 2.5L15.5 10" />
      </svg>
    ),
  },
  {
    title: "Growth Together.",
    text: "Growing with our community.",
    color: "#34d399",
    cls: "border-emerald-400/40 from-[#0c3a3a]/75 to-[#08203a]/85",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20V14M10 20V10M16 20V13M3 20h18" />
        <path d="M4 9l5-4 4 3 7-5M16 3h4v4" />
      </svg>
    ),
  },
];

const stats = [
  {
    num: 3, suffix: "+", small: "Business Verticals", color: "#f59e0b",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" />
      </svg>
    ),
  },
  {
    num: 3, suffix: "+", small: "Digital Platforms", color: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </svg>
    ),
  },
  {
    text: "1 Vision", small: "A Better Tomorrow", color: "#fb923c",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 19c0-4 2-7 6-10l5-4 3 3-4 5c-3 4-6 6-10 6Z" />
        <circle cx="15" cy="9" r="1.3" />
        <path d="M4 20l3-1" />
      </svg>
    ),
  },
  {
    text: "Together", small: "Stronger", color: "#34d399",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12l5-4 4 2 4-2 5 4-5 6a2 2 0 0 1-3 0l-2-2-2 2a2 2 0 0 1-3 0L2 12Z" />
      </svg>
    ),
  },
];

const whySparks = [
  { l: "20%", s: 3, dur: "7s", d: "0s" },
  { l: "45%", s: 4, dur: "9s", d: "2s" },
  { l: "70%", s: 3, dur: "8s", d: "4s" },
  { l: "88%", s: 4, dur: "10s", d: "1s" },
];

const WhyCard = ({ c, i, shown }) => (
  <div
    className={`ab-flip ${shown ? "ab-flip-in" : ""}`}
    style={{ animationDelay: `${i * 0.14}s`, perspective: "1000px" }}
  >
    <Tilt maxX={14} maxY={18} style={{ "--acc": c.color }} className="group h-full">
      <div className={`ab-face relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border bg-gradient-to-br p-5 backdrop-blur ${c.cls}`}>
        <span
          className="pointer-events-none absolute -right-1 -top-3 select-none text-[64px] font-extrabold leading-none opacity-[0.07]"
          style={{ color: c.color }}
        >
          0{i + 1}
        </span>

        {whySparks.map((s, k) => (
          <span
            key={k}
            className="ab-spark pointer-events-none absolute bottom-0 rounded-full"
            style={{
              left: s.l, width: s.s, height: s.s, background: c.color,
              boxShadow: `0 0 8px 2px ${c.color}`,
              animationDuration: s.dur, animationDelay: s.d,
            }}
          />
        ))}

        <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="ab-glare pointer-events-none absolute inset-0" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
          <span
            className="ab-bar absolute inset-y-0 left-0 w-1/3"
            style={{ background: `linear-gradient(90deg, transparent, ${c.color}, transparent)` }}
          />
        </div>

        <div className="ab-layer relative h-14 w-14 shrink-0">
          <span className="ab-pulse absolute inset-0 rounded-full border" style={{ borderColor: c.color }} />
          <span className="ab-spin absolute inset-[-5px] rounded-full border border-dashed opacity-60" style={{ borderColor: c.color }} />
          <div
            className="relative flex h-14 w-14 items-center justify-center rounded-full border bg-white/5"
            style={{ color: c.color, borderColor: `${c.color}66`, filter: `drop-shadow(0 0 8px ${c.color})` }}
          >
            <div className="ab-bob h-7 w-7">{c.icon}</div>
          </div>
        </div>

        <div className="ab-layer relative">
          <div className="text-[15px] font-bold text-white">{c.title}</div>
          <div className="mt-1 text-[13px] leading-snug text-slate-300">{c.text}</div>
        </div>
      </div>

      <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <span className="ab-border-spin absolute -inset-[60%]" />
      </div>
    </Tilt>
  </div>
);

// ===== one 3D brand card =====
// Layers (back to front): picture -> fade -> sparkles -> glare -> animated border -> text/tags (pushed forward in 3D)
const BrandCard = ({ b, index }) => {
  const tiltRef = useRef(null);
  const wrapRef = useRef(null);
  const [shown, setShown] = useState(false);
  

  // reveal the card once when it scrolls into view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // mouse -> 3D tilt, image parallax and moving glare
  const handleMove = (e) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height; // 0..1
    el.style.setProperty("--ry", `${((x - 0.5) * 16).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * 12).toFixed(2)}deg`);
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--glare", "1");
  };

  const handleLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
    el.style.setProperty("--glare", "0");
  };

  return (
    <div
      ref={wrapRef}
      className={`hp-card-reveal ${shown ? "hp-card-in" : ""}`}
      style={{ animationDelay: `${index * 0.15}s`, perspective: "1100px" }}
    >
      <article
        ref={tiltRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ "--acc": b.accent }}
        role="link"
        tabIndex={0}
        aria-label={b.button}
        onClick={() => window.open(b.href, "_blank", "noopener,noreferrer")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
             e.preventDefault();
              e.stopPropagation();
              window.open(b.href, "_blank", "noopener,noreferrer");
          }
        }}
        className="hp-card3d group relative flex min-h-[230px] max-md:min-h-[185px] cursor-pointer rounded-2xl"
      >
        {/* ---------- FACE: everything that must be clipped to the rounded card ---------- */}
        <div
          className={`hp-card-face absolute inset-0 overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-300 ${b.card}`}
        >
          {/* picture (parallax: moves against the mouse) */}
          {b.image && (
            <div className="pointer-events-none absolute inset-0">
              <img
                src={b.image}
                alt=""
                draggable="false"
                style={{ objectPosition: b.imgPos || "center" }}
                className="hp-card-img h-full w-full object-cover"
              />
            </div>
          )}

          {/* soft fade so the text stays readable over the photo */}
          {b.fullBleed && (
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 ${b.fadeW || "w-[52%]"} bg-gradient-to-r ${b.fade}`}
            />
          )}

          {/* rising sparkles */}
          {cardSparks.map((s, i) => (
            <span
              key={i}
              className="hp-card-spark pointer-events-none absolute bottom-0 rounded-full"
              style={{
                left: s.l,
                width: s.s,
                height: s.s,
                background: b.accent,
                boxShadow: `0 0 8px 2px ${b.accent}`,
                animationDuration: s.dur,
                animationDelay: s.d,
              }}
            />
          ))}

         

          {/* glowing line sliding along the bottom edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
            <span
              className="hp-card-bar absolute inset-y-0 left-0 w-1/3"
              style={{
                background: `linear-gradient(90deg, transparent, ${b.accent}, transparent)`,
              }}
            />
          </div>
        </div>

        {/* ---------- animated gradient border (shows on hover) ---------- */}
        <div className="hp-card-border pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <span className="hp-card-border-spin absolute -inset-[60%]" />
        </div>

        {/* ---------- TEXT SIDE (pushed forward in 3D) ---------- */}
        <div className="hp-card-layer relative z-10 flex w-[62%] max-md:w-[58%] flex-col justify-between p-4 max-md:p-3 sm:w-[54%] sm:p-5 xl:w-[60%] 2xl:w-[54%]">
          {/* logo + heading */}
          <div className="flex items-center gap-3">
            <div className="hp-logo-wrap relative h-11 w-11 shrink-0">
              {b.logo ? (
                <img
                  src={b.logo}
                  alt={`${b.title} ${b.sub} logo`}
                  draggable="false"
                  className="hp-logo-float relative h-11 w-11 rounded-full bg-white object-cover p-[2px] shadow-[0_0_12px_rgba(255,255,255,0.35)] ring-2 ring-white/70"
                />
              ) : (
                /* temporary logo placeholder until the real logo is added */
                <span className="hp-logo-float relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] text-lg font-extrabold text-white shadow-[0_0_14px_rgba(54,132,255,0.5)]">
                  E
                </span>
              )}
            </div>
            <div className="leading-tight">
              <div className={`text-lg max-md:text-base font-bold ${b.titleCls}`}>{b.title}</div>
              <div className={`text-sm max-md:text-xs font-semibold ${b.subCls}`}>{b.sub}</div>
            </div>
          </div>

          {/* bottom text */}
          <p className={`mt-4 max-md:mt-2 max-w-[210px] text-[14px] max-md:text-[11.5px] font-medium leading-snug ${b.textCls}`}>
            {b.text}
          </p>

          {/* button */}
          <NavLink
            to="#"
            onClick={(e) => {
              e.preventDefault();
              window.open(b.href, "_blank", "noopener,noreferrer");
            }}
            className={`hp-card-btn relative mt-4 max-md:mt-2 inline-flex w-fit items-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-[12px] font-semibold transition-all duration-300 active:scale-95 max-md:!text-[10px] sm:text-[13px] ${
              b.fancyBtn ? "py-1 pl-4 pr-1 sm:pl-5 max-md:!py-0.5 max-md:!pl-3 max-md:!pr-0.5" : "px-5 py-2"
            } ${b.btnCls}`}
          >
            {/* shine sweeping across (fancy button only) */}
            {b.fancyBtn && (
              <span className="hp-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            )}

            <span className="relative">{b.button}</span>

            {b.fancyBtn ? (
              <span
                className={`relative flex h-7 w-7 max-md:h-5 max-md:w-5 items-center justify-center rounded-full transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110 ${b.arrowCls}`}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10H16M10 4L16 10L10 16"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            ) : (
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10H16M10 4L16 10L10 16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </NavLink>
        </div>
      </article>
    </div>
  );
};

// ===== OUR BRAND UNIVERSE (larger version + 3D extras) =====
//

const uIcon = {
  check: (<><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 9.5" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  home: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />,
  chart: <path d="M4 20V14M10 20V10M16 20V13M3 20h18M4 9l5-4 4 3 7-5" />,
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3Z" /><path d="M8.5 12l2.5 2.5L15.5 10" /></>),
  monitor: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>),
  star: <path d="M12 3l2.4 5.6L20 9.5l-4.2 3.8L17 19l-5-3-5 3 1.2-5.7L4 9.5l5.6-.9L12 3Z" />,
   globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 4 5.6 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.6-4-9s1.4-6.4 4-9Z" />
    </>
  ),
};

// UIcon now accepts an optional `style` prop
const UIcon = ({ n, className = "h-4 w-4", style }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    {uIcon[n]}
  </svg>
);

const universeBrands = [
  {
    key: "tech",
    badge: "Technology",
    badgeIcon: "globe",
    badgeStyle: {
  frame: "linear-gradient(145deg,#e6fbff,#7fd8ff 50%,#3a8dff)",
  tile: "linear-gradient(145deg,#38c6ff 0%,#1f6fe5 55%,#0f3fa8 100%)",
  side: "#0b2f7a",
  glow: "#22d3ee",
  icon: "#ffffff",
},
    decor: "globe",
    title: "Eliteinova Tech Pvt Ltd",
    text: "Innovating today. Enriching tomorrow. Eliteinova Tech Pvt Ltd brings advanced technology and smart solutions to empower businesses and communities.",
    points: [{ t: "Smart Technology", ic: "check" }, { t: "Digital Innovation", ic: "check" }, { t: "Future-Ready Solutions", ic: "check" }],
    list: "row",
    button: "Explore Technology",
    href: "https://www.eliteinovatechpvtltd.in/",
    image: BU_TECH_IMG, 
    imgPos: "50% 50%",
    side: "left",
    acc: "#22d3ee",
    acc2: "#3b82f6",
    panel: "bg-gradient-to-br from-[#0b2c63]/80 via-[#0a2150]/85 to-[#07163a]/90",
  },
  {
    key: "matrimony",
    badge: "Matrimony",
    badgeIcon: "heart",
    decor: "heart",
    badgeStyle: {
  frame: "linear-gradient(145deg,#fff0ff,#d9b3ff 50%,#9b5cf6)",
  tile: "linear-gradient(145deg,#a855f7 0%,#6d28d9 55%,#2e1065 100%)",
  side: "#3b0f7a",
  glow: "#c084fc",
  icon: "#ffffff",
},
    title: "Eliteinova Matrimony",
    text: "Find your life partner with trust & care. Eliteinova Matrimony helps you discover meaningful connections for a happier life.",
    points: [{ t: "Trusted Matches", ic: "heart" }, { t: "Verified Profiles", ic: "heart" }, { t: "Lifetime Support", ic: "heart" }],
    list: "row",
    button: "Explore Matrimony",
    href: "https://eliteinovamatrimony.in/",
    image: BU_MATRI_IMG,
    imgPos: "85% 20%",
    side: "right",
    acc: "#c084fc",
    acc2: "#ec4899",
    panel: "bg-gradient-to-br from-[#2b1660]/80 via-[#1c1b5e]/80 to-[#0f1a48]/90",
  },
  {
    key: "properties",
    badge: "Properties",
    badgeIcon: "home",
  badgeStyle: {
  frame: "linear-gradient(145deg,#d9fff0,#5eead4 50%,#10b981)",
  tile: "linear-gradient(145deg,#10b981 0%,#065f46 45%,#03211a 100%)",
  side: "#02302a",
  glow: "#34d399",
  icon: "#b8ffe0",
},
    decor: "house",
    title: "Eliteinova Properties Hub",
    text: "Discover premium homes and better living. Eliteinova Properties Hub offers the finest residential and commercial properties for your dream life.",
    points: [{ t: "Premium Homes", ic: "home" }, { t: "Smart Investments", ic: "chart" }, { t: "Better Living", ic: "shield" }],
    list: "row",
    button: "Explore Properties",
    href: "https://eliteinovapropertieshub.in/",
    image: BU_PROP_IMG,
    imgPos: "80% 50%",
    side: "left",
    acc: "#34d399",
    acc2: "#06b6d4",
    panel: "bg-gradient-to-br from-[#0b3d3f]/70 via-[#0b2b4c]/85 to-[#071a3a]/90",
  },
];

const UniverseRow = ({ b, index }) => {
  const [ref, shown] = useReveal(0.15);
  const right = b.side === "right";

  return (
    <div
      ref={ref}
      className={`bu-reveal ${shown ? "bu-in" : ""}`}
      style={{ animationDelay: `${index * 0.1}s`, perspective: "1400px" }}
    >
      <Tilt maxX={3} maxY={4} style={{ "--acc": b.acc }} className="group relative">
        {/* ---------- slanted glass panel ---------- */}
        <div
          className={`bu-panel pointer-events-none absolute inset-0 overflow-hidden rounded-[34px] border ${
            right ? "skew-x-[3deg]" : "-skew-x-[3deg]"
          } ${b.panel}`}
          style={{ borderColor: `${b.acc}66` }}
        >
          <span
            className="bu-glow absolute -top-12 h-56 w-56 rounded-full blur-[80px]"
            style={{ background: `${b.acc}33`, [right ? "right" : "left"]: "-3rem" }}
          />
          <span
            className="bu-glow absolute -bottom-14 h-56 w-56 rounded-full blur-[80px]"
            style={{ background: `${b.acc2}2e`, [right ? "left" : "right"]: "-2rem", animationDelay: "2s" }}
          />
          {whySparks.map((s, k) => (
            <span
              key={k}
              className="ab-spark absolute bottom-0 rounded-full"
              style={{
                left: s.l, width: s.s, height: s.s, background: b.acc,
                boxShadow: `0 0 8px 2px ${b.acc}`,
                animationDuration: s.dur, animationDelay: s.d,
              }}
            />
          ))}
          <span className="bu-sheen absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
            <span
              className="bu-line absolute inset-y-0 left-0 w-1/3"
              style={{ background: `linear-gradient(90deg, transparent, ${b.acc}, transparent)` }}
            />
          </div>
          <div className="ab-glare absolute inset-0" />
        </div>

        {/* ---------- 3D decoration (globe / heart / house) ---------- */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-[34px] lg:block">
          {b.decor === "globe" && (
            <div className="bu-float absolute right-6 top-4 h-24 w-24 opacity-80" style={{ perspective: "600px" }}>
              <span className="bu-ring absolute inset-0 rounded-full border" style={{ borderColor: b.acc }} />
              <span
                className="bu-ring absolute inset-2 rounded-full border border-dashed"
                style={{ borderColor: b.acc2, animationDirection: "reverse", animationDuration: "12s" }}
              />
              <UIcon
                n="globe"
                className="bu-spin-y absolute inset-7 h-10 w-10"
                style={{ color: b.acc, filter: `drop-shadow(0 0 8px ${b.acc})` }}
              />
            </div>
          )}

          {b.decor === "heart" && (
            <div className="bu-float absolute bottom-5 left-4 h-20 w-20">
             
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke={b.acc}
                strokeWidth="1.2"
                className="bu-heartbeat relative h-20 w-20 -rotate-12 opacity-70"
                style={{ filter: `drop-shadow(0 0 12px ${b.acc})` }}
              >
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
              </svg>
            </div>
          )}

          {b.decor === "house" && (
            <div className="bu-cube absolute right-6 top-4 h-20 w-20 opacity-80">
              <span className="bu-ring absolute inset-[-6px] rounded-full border" style={{ borderColor: b.acc }} />
              <UIcon
                n="home"
                className="absolute inset-4 h-12 w-12"
                style={{ color: b.acc, filter: `drop-shadow(0 0 10px ${b.acc})` }}
              />
            </div>
          )}
        </div>

        {/* ---------- content ---------- */}
        <div
          className={`relative z-10 grid items-center gap-5 p-4 max-md:!gap-1.5 max-md:!p-2.5 sm:p-5 lg:gap-8 lg:px-8 lg:py-6 ${
            right ? "max-md:grid-cols-1 lg:grid-cols-[1fr_1.08fr]" : "max-md:grid-cols-1 lg:grid-cols-[1.08fr_1fr]"
          }`}
        >
               {/* IMAGE CELL */}
          <div className={`relative order-1 min-w-0 ${right ? "lg:order-2" : ""}`}>
            {/* masked picture layer (merges into the card) */}
            <div
              className={`relative -my-8 px-6 py-8 max-md:px-1 max-md:![mask-image:none] max-md:![-webkit-mask-image:none]
                [-webkit-mask-image:linear-gradient(to_bottom,#000_0,#000_75%,transparent_100%)]
                [mask-image:linear-gradient(to_bottom,#000_0,#000_75%,transparent_100%)]
                ${
                  right
                    ? "lg:[-webkit-mask-image:linear-gradient(to_left,#000_0,#000_55%,transparent_100%)] lg:[mask-image:linear-gradient(to_left,#000_0,#000_55%,transparent_100%)]"
                    : "lg:[-webkit-mask-image:linear-gradient(to_right,#000_0,#000_55%,transparent_100%)] lg:[mask-image:linear-gradient(to_right,#000_0,#000_55%,transparent_100%)]"
                }`}
            >
              {/* soft glow behind the frame */}
              <div
                className={`absolute inset-x-5 inset-y-7 rounded-[30px] blur-xl ${right ? "-skew-x-[6deg]" : "skew-x-[6deg]"}`}
                style={{ background: `${b.acc}33` }}
              />

              {/* stacked outline layers */}
              <span
                className={`pointer-events-none max-md:hidden absolute inset-x-6 inset-y-8 rounded-[30px] border ${
                  right ? "-skew-x-[6deg] translate-x-5" : "skew-x-[6deg] -translate-x-5"
                } translate-y-3 opacity-40`}
                style={{ borderColor: b.acc }}
              />
              <span
                className={`pointer-events-none max-md:hidden absolute inset-x-6 inset-y-8 rounded-[30px] border-2 ${
                  right ? "-skew-x-[6deg] translate-x-2.5" : "skew-x-[6deg] -translate-x-2.5"
                } translate-y-1.5 opacity-70`}
                style={{ borderColor: b.acc, boxShadow: `0 0 18px ${b.acc}55` }}
              />

              {/* main slanted frame */}
              <div
                className={`relative h-[170px] max-md:!h-auto max-md:aspect-[16/10] max-md:!skew-x-0 overflow-hidden rounded-[30px] max-md:!rounded-2xl border-2 sm:h-[210px] lg:h-[250px] 2xl:h-[290px] ${
                  right ? "-skew-x-[6deg]" : "skew-x-[6deg]"
                }`}
                style={{
                  borderColor: b.acc,
                  boxShadow: `0 0 0 4px ${b.acc}14, 0 0 34px ${b.acc}66, 14px 22px 44px rgba(0,0,0,.5)`,
                }}
              >
                <div className={`absolute inset-y-0 -inset-x-[3%] max-md:!inset-x-0 max-md:!skew-x-0 ${right ? "skew-x-[6deg]" : "-skew-x-[6deg]"}`}>
                  <img
                    src={b.image}
                    alt={b.title}
                    draggable="false"
                    style={{ objectPosition: b.imgPos }}
                    className="bu-img h-full w-full object-cover max-md:!object-center max-md:![transform:none]"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06152f]/40 via-transparent to-transparent" />
                <span className="bu-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                {/* holographic scan line */}
                <span
                  className="bu-scan pointer-events-none absolute inset-x-0 h-10"
                  style={{ background: `linear-gradient(to bottom, transparent, ${b.acc}55, transparent)` }}
                />
                {/* corner brackets */}
                {[
                  "left-3 top-3 border-l-2 border-t-2",
                  "right-3 top-3 border-r-2 border-t-2",
                  "left-3 bottom-3 border-b-2 border-l-2",
                  "right-3 bottom-3 border-b-2 border-r-2",
                ].map((c) => (
                  <span
                    key={c}
                    className={`pointer-events-none absolute h-4 w-4 ${c}`}
                    style={{ borderColor: b.acc, filter: `drop-shadow(0 0 4px ${b.acc})` }}
                  />
                ))}

                <span
                  className="pointer-events-none absolute inset-x-6 bottom-0 h-[3px] rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${b.acc}, transparent)`,
                    boxShadow: `0 0 14px 3px ${b.acc}`,
                  }}
                />
              </div>
            </div>

    {/* floating 3D glow badge (rotating) */}
<div
  className={`bu-badge-float absolute -top-6 max-md:-top-2 max-md:[scale:0.6] z-20 ${right ? "right-2" : "left-2"}`}
  style={{ perspective: "700px" }}
>
  <div className="bu-badge-rot relative h-14 w-14" style={{ transformStyle: "preserve-3d" }}>
    {/* glow under the badge */}
    <span
      className="pointer-events-none absolute inset-0 rounded-[20px] blur-xl"
      style={{ background: `${b.badgeStyle.glow}99`, transform: "translateZ(-24px) scale(1.2)" }}
    />
    {/* pulse ring */}
    <span
      className="ab-pulse pointer-events-none absolute inset-0 rounded-[20px] border"
      style={{ borderColor: b.badgeStyle.glow }}
    />
    {/* thickness layers */}
    <span
      className="absolute inset-0 rounded-[20px]"
      style={{ background: b.badgeStyle.side, transform: "translateZ(-14px)" }}
    />
    <span
      className="absolute inset-0 rounded-[20px]"
      style={{ background: b.badgeStyle.side, filter: "brightness(1.5)", transform: "translateZ(-7px)" }}
    />

    {/* light glass frame */}
    <div
      className="relative h-full w-full rounded-[20px] p-[5px]"
      style={{
        background: b.badgeStyle.frame,
        boxShadow: `0 0 26px ${b.badgeStyle.glow}bb, inset 0 2px 3px rgba(255,255,255,.8), inset 0 -3px 5px rgba(0,0,0,.2)`,
        transform: "translateZ(4px)",
      }}
    >
      {/* glowing colour tile */}
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[15px]"
        style={{
          background: b.badgeStyle.tile,
          boxShadow: `inset 0 0 14px ${b.badgeStyle.glow}aa, inset 0 2px 4px rgba(255,255,255,.4), inset 0 -3px 6px rgba(0,0,0,.35)`,
        }}
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
        <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        {/* neon icon */}
        <span
          className="relative"
          style={{
            color: b.badgeStyle.icon,
            filter: `drop-shadow(0 0 3px ${b.badgeStyle.icon}) drop-shadow(0 0 10px ${b.badgeStyle.glow}) drop-shadow(0 0 18px ${b.badgeStyle.glow})`,
          }}
        >
          <UIcon n={b.badgeIcon} className="h-8 w-8" />
        </span>
      </div>
    </div>
  </div>
</div>
          </div>
          
          {/* TEXT */}
          <div className={`ab-layer relative order-2 min-w-0 px-1 lg:px-3 ${right ? "lg:order-1" : ""}`}>
            <span
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs max-md:px-2 max-md:py-0.5 max-md:text-[9px] font-bold text-white"
              style={{
                borderColor: `${b.acc}88`,
                background: `linear-gradient(90deg, ${b.acc}33, ${b.acc2}33)`,
                boxShadow: `0 0 14px ${b.acc}33`,
              }}
            >
              <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: b.acc, boxShadow: `0 0 8px ${b.acc}` }} />
              {b.badge}
            </span>

            <h3 className="mt-2.5 text-xl font-extrabold leading-tight text-white max-md:!mt-1.5 max-md:!text-lg sm:text-2xl lg:text-[28px]">{b.title}</h3>

            <p className="mt-2.5 max-w-xl text-[13px] leading-5 text-slate-200/90 max-md:!mt-1 max-md:!text-[12.5px] max-md:!leading-[1.5] sm:text-sm sm:leading-6">{b.text}</p>

            {/* feature points: 3D flip-in with hover lift */}
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 max-md:mt-1.5 max-md:gap-y-1.5" style={{ perspective: "700px" }}>
              {b.points.map((p, i) => (
                <li
                  key={p.t}
                  className={`bu-point flex items-center gap-2 text-[13px] font-semibold text-slate-100 max-md:!text-[12px] sm:text-sm ${shown ? "bu-point-in" : ""}`}
                  style={{ animationDelay: `${0.5 + i * 0.15}s` }}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full border"
                    style={{ color: b.acc, borderColor: `${b.acc}66`, background: `${b.acc}14`, filter: `drop-shadow(0 0 4px ${b.acc}aa)` }}
                  >
                    <UIcon n={p.ic} className="h-3 w-3" />
                  </span>
                  {p.t}
                </li>
              ))}
            </ul>

            <a
  href={b.href}
  target="_blank"
  rel="noopener noreferrer"
  className="group/btn relative mt-4 max-md:mt-2 inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
  style={{ boxShadow: `0 0 18px ${b.acc}33` }}
>
  {/* spinning gradient border */}
  <span
    className="absolute -inset-[150%] animate-[spin_4s_linear_infinite]"
    style={{
      background: `conic-gradient(from 0deg, transparent 0%, ${b.acc} 20%, ${b.acc2} 38%, transparent 60%, transparent 100%)`,
    }}
  />
  {/* dark pill */}
  <span className="relative flex items-center gap-3 overflow-hidden rounded-full bg-[#0a1a38] py-1 pl-6 pr-1 text-[13px] font-semibold text-white max-md:gap-1.5 max-md:py-0.5 max-md:pl-2.5 max-md:pr-0.5 max-md:text-[9.5px]">
    <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    <span className="relative">{b.button}</span>
    <span
      className="relative flex h-8 w-8 max-md:h-5 max-md:w-5 items-center justify-center rounded-full text-[#06152f] transition-transform duration-500 group-hover/btn:-rotate-45 group-hover/btn:scale-110"
      style={{
        background: `linear-gradient(135deg, ${b.acc}, ${b.acc2})`,
        boxShadow: `0 0 12px ${b.acc}99`,
      }}
    >
      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
        <path d="M4 10H16M10 4L16 10L10 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  </span>
</a>
          </div>
        </div>
      </Tilt>
    </div>
  );
};

const BrandUniverse = () => {
  const [headRef, headShown] = useReveal(0.3);
  const [barRef, barShown] = useReveal(0.3);

  return (
    <section id="our-brands" className="relative isolate pt-2 pb-12 max-md:!pb-2 sm:pt-3 sm:pb-16">
      {/* background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bu-glow absolute -left-32 top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[90px]" />
        <div className="bu-glow absolute right-[-100px] top-[35%] h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" style={{ animationDelay: "2s" }} />
        <div className="bu-glow absolute bottom-0 left-[35%] h-56 w-56 rounded-full bg-emerald-500/10 blur-[90px]" style={{ animationDelay: "3s" }} />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(125,211,252,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.4) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {/* 3D rings, drifting cubes and rising dots */}
        <div className="bu-ring-wrap absolute left-[6%] top-[18%] h-40 w-40" style={{ perspective: "800px" }}>
          <div className="bu-ring absolute inset-0 rounded-full border border-cyan-300/30" />
        </div>
        <div className="bu-ring-wrap absolute right-[5%] bottom-[14%] h-52 w-52" style={{ perspective: "800px" }}>
          <div className="bu-ring absolute inset-0 rounded-full border border-purple-300/30" style={{ animationDirection: "reverse" }} />
        </div>
        <span className="bu-drift absolute right-[14%] top-[10%] h-6 w-6 rotate-12 rounded-md border border-cyan-300/40 bg-cyan-400/5" />
        <span className="bu-drift absolute left-[10%] bottom-[22%] h-5 w-5 -rotate-12 rounded-md border border-emerald-300/40 bg-emerald-400/5" style={{ animationDelay: "2s" }} />
        {[12, 28, 46, 63, 81, 92].map((l, i) => (
          <span
            key={l}
            className="ab-spark absolute bottom-0 h-1 w-1 rounded-full bg-cyan-200"
            style={{ left: `${l}%`, boxShadow: "0 0 8px 2px #67e8f9", animationDuration: `${9 + i}s`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="hp-eco-wrap relative mx-auto max-w-[1600px] px-5 lg:px-10">
        {/* HEADING */}
        <div ref={headRef} className={`relative mb-8 text-center bu-reveal ${headShown ? "bu-in" : ""}`}>
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/70 sm:w-20" />
            <span className="flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[.22em] text-white shadow-[0_0_16px_rgba(52,211,153,.25)] backdrop-blur-xl">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_8px_#34d399]" />
              Our Brands
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/70 sm:w-20" />
          </div>

          <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            Three Powerful Brands. One <span className="ab-grad">Eliteinova.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Innovative solutions. Lasting value. A better tomorrow.
          </p>
          <div className="mx-auto mt-4 h-px w-48 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        </div>

        {/* THREE ROWS + animated connectors */}
        <div className="space-y-0 max-md:space-y-4">
          {universeBrands.map((b, i) => (
            <React.Fragment key={b.key}>
              <UniverseRow b={b} index={i} />
              {i < universeBrands.length - 1 && (
                <div
                  className="relative mx-auto my-1 hidden h-8 w-px lg:block"
                  style={{
                    background: `linear-gradient(to bottom, ${b.acc}, ${universeBrands[i + 1].acc})`,
                    opacity: 0.5,
                  }}
                >
                  <span
                    className="bu-conn absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
                    style={{ background: b.acc, boxShadow: `0 0 10px 3px ${b.acc}` }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      {/* BOTTOM BAR */}
<div ref={barRef} className={`mt-8 bu-reveal ${barShown ? "bu-in" : ""}`} style={{ perspective: "1400px" }}>
  <Tilt maxX={3} maxY={4} style={{ "--acc": "#22d3ee" }} className="group relative">
    <div
      className="relative flex flex-col items-center gap-3 overflow-hidden rounded-[26px] border border-cyan-300/50 px-6 py-3 max-md:!flex-row max-md:flex-wrap max-md:justify-between backdrop-blur-xl lg:flex-row lg:justify-between lg:px-8"
      style={{
        background: "linear-gradient(100deg, rgba(4,20,64,.92) 0%, rgba(8,40,110,.78) 50%, rgba(4,20,64,.92) 100%)",
        boxShadow: "0 0 36px rgba(34,211,238,.25), inset 0 0 28px rgba(54,132,255,.25), inset 0 1px 0 rgba(255,255,255,.25)",
      }}
    >
      {/* top glowing line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden">
        <span className="bu-line absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
      </div>
      <span className="bu-sheen pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="ab-glare pointer-events-none absolute inset-0" />

      {/* LEFT: sparkle badge + text */}
      <div className="ab-layer relative flex items-center gap-4 max-md:w-full">
        <div className="relative h-11 w-11 shrink-0">
          <span className="ab-pulse max-md:hidden absolute inset-0 rounded-2xl border border-cyan-300" />
          <div
            className="relative h-full w-full rounded-2xl p-[4px]"
            style={{
              background: "linear-gradient(145deg,#e6fbff,#7fd8ff 50%,#3a8dff)",
              boxShadow: "0 0 24px rgba(34,211,238,.8), inset 0 2px 3px rgba(255,255,255,.8)",
            }}
          >
            <div
              className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[12px]"
              style={{
                background: "linear-gradient(145deg,#38c6ff 0%,#1f6fe5 55%,#0f3fa8 100%)",
                boxShadow: "inset 0 0 12px rgba(34,211,238,.8), inset 0 -3px 6px rgba(0,0,0,.3)",
              }}
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ab-bob relative h-5 w-5 text-white"
                style={{ filter: "drop-shadow(0 0 4px #fff) drop-shadow(0 0 10px #22d3ee)" }}
              >
                <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="text-base font-bold leading-snug text-white sm:text-lg">
          Building a Smarter, Kinder<span className="max-md:hidden"> and</span>
          <span className="block max-md:!hidden bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
            More Connected World
          </span>
        </div>
      </div>

      {/* divider */}
      <div className="hidden h-10 w-px bg-gradient-to-b from-transparent via-cyan-300/60 to-transparent lg:block" />

      {/* MIDDLE: three glowing icons */}
      <div className="ab-layer relative flex items-center gap-6 max-md:!gap-1.5 sm:gap-10">
        {[
          { t: "Technology", ic: "monitor", c: "#38bdf8", g: "linear-gradient(145deg,#1b4fd8,#0a2a6b)" },
          { t: "Matrimony", ic: "heart", c: "#c084fc", g: "linear-gradient(145deg,#6d28d9,#2e1065)" },
          { t: "Properties", ic: "home", c: "#34d399", g: "linear-gradient(145deg,#0f766e,#03211a)" },
        ].map((x) => (
          <div key={x.t} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
            <span
              className="relative flex h-9 w-9 items-center justify-center rounded-full border"
              style={{
                background: x.g,
                borderColor: `${x.c}aa`,
                color: x.c,
                boxShadow: `0 0 18px ${x.c}88, inset 0 0 10px ${x.c}55`,
              }}
            >
              <span className="ab-pulse max-md:hidden pointer-events-none absolute inset-0 rounded-full border" style={{ borderColor: x.c }} />
              <span style={{ filter: `drop-shadow(0 0 4px ${x.c}) drop-shadow(0 0 9px ${x.c})` }}>
                <UIcon n={x.ic} className="h-4 w-4" />
              </span>
            </span>
            <span className="text-xs font-semibold text-slate-100 sm:text-sm max-md:hidden">{x.t}</span>
          </div>
        ))}
      </div>

      {/* RIGHT: gradient button */}
            <a
        href="https://www.eliteinovatechpvtltd.in/html/contact.html"
        target="_blank"
        rel="noopener noreferrer"
        className="ab-layer group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/40 bg-gradient-to-r from-[#22d36b] via-[#2f9bff] to-[#8b3cf0] py-2 pl-6 pr-5 text-[13px] max-md:!gap-1.5 max-md:!py-1.5 max-md:!px-3 max-md:!text-[11px] max-md:whitespace-nowrap font-bold text-white shadow-[0_0_22px_rgba(80,140,255,.6)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(139,60,240,.7)] active:scale-95"
      >
        <span className="bu-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <span className="relative">Connect With Us</span>
        <svg className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" viewBox="0 0 20 20" fill="none">
          <path d="M4 10H16M10 4L16 10L10 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>

    {/* animated border on hover */}
    <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]">
      <span className="ab-border-spin absolute -inset-[60%]" />
    </div>
  </Tilt>
</div>
      </div>
    </section>
  );
};

// ===== TECHNOLOGIES WE WORK WITH =====
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const LOBE = "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons";

const techLogos = [
  { name: "ReactJS", src: `${DEV}/react/react-original.svg` },
  { name: "Tailwind CSS", src: `${DEV}/tailwindcss/tailwindcss-original.svg` },
  { name: "Python", src: `${DEV}/python/python-original.svg` },
  { name: "PHP", src: `${DEV}/php/php-original.svg` },
  { name: "MySQL", src: `${DEV}/mysql/mysql-original.svg` },
  { name: "PostgreSQL", src: `${DEV}/postgresql/postgresql-original.svg` },
  { name: "FastAPI", src: `${DEV}/fastapi/fastapi-original.svg` },
  { name: "Java", src: `${DEV}/java/java-original.svg` },
  { name: "JavaScript", src: `${DEV}/javascript/javascript-original.svg` },
  { name: "Firebase", src: "https://cdn.simpleicons.org/firebase/FFCA28" },
  { name: "Figma", src: `${DEV}/figma/figma-original.svg` },
  { name: "Git", src: `${DEV}/git/git-original.svg` },
  { name: "GitHub", src: `${DEV}/github/github-original.svg`, invert: true },
  { name: "Vercel", src: `${DEV}/vercel/vercel-original.svg`, invert: true },
  { name: "GCP", src: `${DEV}/googlecloud/googlecloud-original.svg` },
  { name: "Flutter", src: `${DEV}/flutter/flutter-original.svg` },
  { name: "Claude", src: `${LOBE}/claude-color.svg` },
  { name: "DeepSeek", src: `${LOBE}/deepseek-color.svg` },
  { name: "ChatGPT", src: `${LOBE}/openai.svg`, invert: true },
];

// === FOOTER DATA (same links as Header.jsx) ===
const SITE = "https://www.eliteinovatechpvtltd.in";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "Website", href: `${SITE}/html/website.html` },
  { name: "SEO", href: `${SITE}/html/seo.html` },
  { name: "About Us", href: `${SITE}/html/about.html` },
  { name: "Blog", href: `${SITE}/html/blog.html` },
  { name: "Contact Us", href: `${SITE}/html/contact.html` },
  { name: "Privacy Policy", href: `${SITE}/html/privacy.html` },
];

const footerBrands = [
  { name: "Eliteinova Tech Pvt Ltd", href: `${SITE}/`, logo: TECH_LOGO, c: "#22d3ee" },
  { name: "Eliteinova Matrimony", href: "https://eliteinovamatrimony.in/", logo: MATRI_LOGO, c: "#f5b942" },
  { name: "Eliteinova Properties Hub", href: "https://eliteinovapropertieshub.in/", logo: PROP_LOGO, c: "#34d399" },
];

const footerServices = [
  { name: "Website Development", href: `${SITE}/html/website.html` },
  { name: "SEO Services", href: `${SITE}/html/seo.html` },
  { name: "Real Estate Solutions", href: "https://eliteinovapropertieshub.in/" },
  { name: "Matrimony Platforms", href: "https://eliteinovamatrimony.in/" },
];

// TODO: put your real phone, hours and social URLs here
const footerContact = {
  email: "info@eliteinovatechpvtltd.in",
  phone: "+91 73972 60093",
  address: "Plot 13, 1st Street, Kumaran Colony, Vadaplani, Chennai, Tamil Nadu, India.",
  hours: "10:00 AM – 6:00 PM",
};

const footerSocials = [
  { name: "LinkedIn", href: "#", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.82-2.06 3.75-2.06 4 0 4.74 2.63 4.74 6.05V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4V9.75Z" },
  { name: "YouTube", href: "#", path: "M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" },
  { name: "X", href: "#", path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.16h1.7L7.4 4.74H5.57l11.1 14.42Z" },
  { name: "Instagram", href: "#", path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" },
];

// opens the "Let's Connect" popup from Header.jsx
const openConnectModal = () => window.dispatchEvent(new Event("open-connect-modal"));
const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const FooterHeading = ({ children }) => (
  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
    <span className="h-3.5 w-[3px] rounded-full bg-gradient-to-b from-[#22d3ee] to-[#9145f5]" />
    {children}
  </div>
);

const FIcon = ({ children }) => (
  <svg className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);


// ===== CONTACT / GET IN TOUCH SECTION =====
const ContactSection = () => {
  const [ref, shown] = useReveal(0.15);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const [mapReady, setMapReady] = useState(false);

useEffect(() => {
  if (!shown) return undefined;
  const t = setTimeout(() => setMapReady(true), 1200);
  return () => clearTimeout(t);
}, [shown]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // TODO: replace with your backend API call. For now it opens the mail app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    window.location.href = `mailto:${footerContact.email}?subject=${encodeURIComponent(
      "Website enquiry from " + form.name
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  const rows = [
    {
      c: "#22d3ee",
      label: "Address",
      value: footerContact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footerContact.address)}`,
      icon: <><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
    },
    {
      c: "#3b9cff",
      label: "Email",
      value: footerContact.email,
      href: `mailto:${footerContact.email}`,
      icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    },
    {
      c: "#34d399",
      label: "Call us",
      value: footerContact.phone,
      href: `tel:${footerContact.phone.replace(/\s/g, "")}`,
      icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
    },
    {
      c: "#f5b942",
      label: "Working hours",
      value: footerContact.hours,
      icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    },
  ];

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur transition focus:border-cyan-300/70 focus:bg-white/10 focus:shadow-[0_0_16px_rgba(34,211,238,0.15)]";

  return (
    <section id="contact" className="relative px-5 pb-16 max-md:px-4 max-md:pb-8 lg:px-0">
      <div className="hp-eco-wrap mx-auto max-w-[1600px]" style={{ perspective: "1200px" }}>
        <div ref={ref} className={`ab-flip ${shown ? "ab-flip-in" : ""} max-md:!opacity-100 max-md:![animation:none]`}>
          <Tilt maxX={0} maxY={0} style={{ "--acc": "#3684ff" }} className="group max-md:![transform:none] max-md:![transform-style:flat] max-md:![will-change:auto]">
            <div className="cta-glass relative overflow-hidden rounded-3xl border border-white/20 px-5 py-6 max-md:px-3 max-md:py-4 sm:px-8 lg:py-6">
              {/* glow effects */}
              <span className="ab-orb pointer-events-none absolute -left-10 top-4 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
              <span className="ab-orb pointer-events-none absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl" style={{ animationDelay: "2s" }} />
           
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden">
                <span className="ab-bar absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
              </div>

              <div className="relative grid items-stretch gap-6 max-md:grid-cols-1 max-md:gap-4 lg:grid-cols-2 lg:gap-10">
                {/* ---------- LEFT: details + map ---------- */}
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
                    Contact
                  </div>
                  <h3 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                    Get in <span className="ab-grad">Touch</span>
                  </h3>
                  <p className="mt-2 max-md:mt-1 text-lg max-md:text-sm font-semibold text-cyan-200">Eliteinova Tech Pvt Ltd</p>

                  <ul className="mt-4 grid gap-x-4 gap-y-3 max-md:mt-3 max-md:grid-cols-2 max-md:gap-x-2 max-md:gap-y-2.5 sm:grid-cols-2">
                    {rows.map((r) => {
                      const inner = (
                        <>
                          <span
                            className="flex h-10 w-10 max-md:h-8 max-md:w-8 shrink-0 items-center justify-center rounded-full border bg-white/5"
                            style={{ color: r.c, borderColor: `${r.c}66`, filter: `drop-shadow(0 0 6px ${r.c}88)` }}
                          >
                            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              {r.icon}
                            </svg>
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">{r.label}</span>
                            <span className="block break-words text-sm max-md:text-[12px] leading-relaxed text-slate-100">{r.value}</span>
                          </span>
                        </>
                      );
                      return (
                        <li key={r.label} className={r.label === "Address" ? "col-span-2" : r.label === "Email" ? "max-md:col-span-2" : ""}>
                          {r.href ? (
                            <a
                              href={r.href}
                              target={r.href.startsWith("http") ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="flex items-start gap-3 max-md:gap-2 transition hover:text-cyan-300"
                            >
                              {inner}
                            </a>
                          ) : (
                            <div className="flex items-start gap-3 max-md:gap-2">{inner}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {/* map */}
                    <div className="max-md:hidden relative mt-4 h-[150px] w-full overflow-hidden rounded-2xl border border-cyan-300/30 shadow-[0_0_24px_rgba(34,211,238,0.15)] max-md:mt-3 max-md:h-[160px]">
                      {mapReady && (
                        <iframe
                          title="Eliteinova Tech Pvt Ltd location"
                          src={`https://www.google.com/maps?q=${encodeURIComponent(footerContact.address)}&output=embed`}
                          referrerPolicy="no-referrer-when-downgrade"
                          className="absolute inset-0 h-full w-full border-0 [filter:invert(90%)_hue-rotate(180deg)] hover:[filter:none] max-md:[filter:none]"
                        />
                      )}
                    </div>
{/* mobile-only: small map + directions */}
<div className="mt-3 flex items-center gap-3 rounded-2xl border border-cyan-300/30 bg-[#0a1d4a]/80 p-2 shadow-[0_0_18px_rgba(34,211,238,0.15)] md:hidden">
  {/* small live map (tap to open) */}
  <div className="relative h-[90px] w-[150px] shrink-0 overflow-hidden rounded-xl bg-[#06152f]">
    <iframe
      title="Eliteinova small location map"
      src={`https://www.google.com/maps?q=${encodeURIComponent(footerContact.address)}&output=embed`}
      tabIndex={-1}
      style={{ width: "300px", height: "180px", maxWidth: "none", border: 0, display: "block" }}
      referrerPolicy="no-referrer-when-downgrade"
    />
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footerContact.address)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open location in Google Maps"
      className="absolute inset-0 z-10"
    />
  </div>

  {/* text + button */}
  <div className="min-w-0 flex-1">
    <span className="block text-[13px] font-semibold text-white">Find us on map</span>
    <span className="block text-[11px] text-slate-300">Vadapalani, Chennai</span>
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footerContact.address)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2 inline-block rounded-full bg-gradient-to-r from-[#00b9ed] to-[#9145f5] px-3 py-1.5 text-[11px] font-bold text-white active:scale-95"
    >
      Directions
    </a>
  </div>
</div>
                </div>

                               {/* ---------- RIGHT: form ---------- */}
                <div className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-5 max-md:p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur sm:p-6">
                  <h4 className="text-xl font-bold text-white sm:text-2xl">Send us a message</h4>
                  <p className="mb-5 mt-1 text-sm text-slate-300">
                    Tell us about your project and our team will get back to you shortly.
                  </p>

                  <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input name="name" required value={form.name} onChange={onChange} placeholder="Your Name" className={inputCls} />
                      <input name="email" type="email" required value={form.email} onChange={onChange} placeholder="Your Email" className={inputCls} />
                    </div>
                    <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="Your Phone Number" className={inputCls} />
                    <textarea
                      name="message"
                      required
                      rows={3}
                      value={form.message}
                      onChange={onChange}
                      placeholder="Your Message"
                      className={`${inputCls} min-h-[84px] flex-1 resize-none`}
                    />

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] py-3 pl-7 pr-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(54,132,255,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(54,132,255,0.55)] active:scale-95"
                      >
                        <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        <span className="relative">Send Message</span>
                        <svg className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" viewBox="0 0 20 20" fill="none">
                          <path d="M4 10H16M10 4L16 10L10 16" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>

                      {sent && (
                        <span className="text-sm text-emerald-300" role="status">
                          Thank you! Your message is ready to send in your mail app.
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* animated gradient border */}
            <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <span className="ab-border-spin absolute -inset-[60%]" />
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

// ===== WEB DESIGN & MOBILE APP FEATURES =====
const featureIconPaths = {
  cms: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M7 9h6M7 12h10" /></>,
  static: <path d="M3 5h18v4H3zM3 11h8v4H3zM13 11h8v4h-8zM3 17h18v2H3z" />,
  mobile: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  ssl: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2" /></>,
  seo: <path d="M4 20V14M10 20V10M16 20V13M3 20h18M4 9l5-4 4 3 7-5" />,
  fast: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
};

const featureCards = [
  { k: "cms", c: "#22d3ee", c2: "#3b82f6", title: "Dynamic CMS Website", text: "We provide only Dynamic CMS Websites with premium design for all our Customers." },
  { k: "static", c: "#fb923c", c2: "#f59e0b", title: "Static Website", text: "A static website is a collection of fixed web pages built with React.js and Tailwind CSS, delivered to the user's browser exactly as stored." },
  { k: "mobile", c: "#c084fc", c2: "#ec4899", title: "Mobile Responsive", text: "Our mobile-friendly website is one that is designed to work the exact same way across devices." },
  { k: "ssl", c: "#34d399", c2: "#06b6d4", title: "SSL Certificate", text: "SSL Certificate provides your website with a Trust indicator known as “Padlock”." },
  { k: "seo", c: "#3b9cff", c2: "#8b5cf6", title: "SEO Friendly", text: "Let's start your online journey towards success with our SEO services." },
  { k: "fast", c: "#fb7185", c2: "#f59e0b", title: "Fast Loading Website", text: "We use a high-end, lightweight server with cloud hosting & 99.9% uptime." },
];

// small animated decoration, different for every card
const FeatureDeco = ({ k, c }) => {
  const wrap = "pointer-events-none absolute right-5 top-5 h-12 w-12";
  const glow = { background: c, boxShadow: `0 0 8px ${c}` };
  if (k === "cms")
    return (
      <div className={`${wrap} flex flex-col justify-center gap-1.5`}>
        {[100, 70, 85].map((w, n) => (
          <span key={n} className="fx-bar block h-1.5 rounded-full" style={{ ...glow, width: `${w}%`, animationDelay: `${n * 0.4}s` }} />
        ))}
      </div>
    );
  if (k === "static")
    return (
      <div className={`${wrap} grid grid-cols-3 content-center gap-1`}>
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="fx-blink h-3 rounded-sm border" style={{ borderColor: c, background: `${c}22`, animationDelay: `${n * 0.25}s` }} />
        ))}
      </div>
    );
  if (k === "mobile")
    return (
      <div className={`${wrap} flex justify-end`}>
        <div className="fx-float relative h-12 w-7 rounded-lg border-2" style={{ borderColor: c, boxShadow: `0 0 12px ${c}88` }}>
          <span className="ab-pulse absolute inset-1 rounded-md border" style={{ borderColor: c }} />
          <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full" style={glow} />
        </div>
      </div>
    );
  if (k === "ssl")
    return (
      <div className={wrap}>
        <span className="ab-pulse absolute inset-0 rounded-full border" style={{ borderColor: c }} />
        <span className="ab-spin absolute inset-1 rounded-full border border-dashed" style={{ borderColor: c }} />
        <span className="absolute inset-4 rounded-full" style={glow} />
      </div>
    );
  if (k === "seo")
    return (
      <div className={`${wrap} flex items-end gap-1`}>
        {[40, 60, 80, 100].map((h, n) => (
          <span key={n} className="fx-grow w-2.5 origin-bottom rounded-sm" style={{ ...glow, height: `${h}%`, animationDelay: `${n * 0.2}s` }} />
        ))}
      </div>
    );
  return (
    <div className={`${wrap} flex flex-col justify-center gap-2 overflow-hidden`}>
      {[100, 60, 80].map((w, n) => (
        <span key={n} className="fx-streak h-[3px] rounded-full" style={{ ...glow, width: `${w}%`, animationDelay: `${n * 0.3}s` }} />
      ))}
    </div>
  );
};

const FeatureCard = ({ f, i, shown }) => (
  <div
    className={`ab-flip ${shown ? "ab-flip-in" : ""}`}
    style={{ animationDelay: `${i * 0.12}s`, perspective: "1000px" }}
  >
    <Tilt maxX={14} maxY={18} style={{ "--acc": f.c }} className="fx-lift group h-full">
      {/* floor shadow + back layers */}
      <span className="pointer-events-none absolute inset-x-6 -bottom-4 h-6 rounded-full bg-black/60 blur-xl max-md:hidden" style={{ transform: "translateZ(-50px)" }} />
      <span
        className="pointer-events-none absolute inset-0 rounded-[26px] border opacity-30 max-md:hidden"
        style={{ borderColor: f.c, transform: "translateZ(-24px) translate(9px, 9px)" }}
      />
      <span
        className="pointer-events-none absolute inset-0 rounded-[26px] border opacity-50 max-md:hidden"
        style={{ borderColor: f.c, transform: "translateZ(-12px) translate(4px, 4px)", boxShadow: `0 0 16px ${f.c}33` }}
      />

      {/* FACE */}
      <div
        className="ab-face absolute inset-0 overflow-hidden rounded-[26px] border bg-gradient-to-br from-[#0b2358]/90 via-[#0a1d4a]/90 to-[#06122e]/95 backdrop-blur max-md:rounded-2xl"
        style={{ borderColor: `${f.c}44` }}
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ backgroundImage: `radial-gradient(${f.c}33 1px, transparent 1px)`, backgroundSize: "16px 16px" }}
        />
        <span className="ab-glow pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full blur-3xl" style={{ background: `${f.c}33` }} />
        <span className="ab-glow pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full blur-3xl" style={{ background: `${f.c2}2e`, animationDelay: "2s" }} />

        {whySparks.map((s, k) => (
          <span
            key={k}
            className="ab-spark pointer-events-none absolute bottom-0 rounded-full max-md:hidden"
            style={{ left: s.l, width: s.s, height: s.s, background: f.c, boxShadow: `0 0 8px 2px ${f.c}`, animationDuration: s.dur, animationDelay: s.d }}
          />
        ))}

        {[
          "left-3 top-3 border-l-2 border-t-2",
          "right-3 top-3 border-r-2 border-t-2",
          "left-3 bottom-3 border-b-2 border-l-2",
          "right-3 bottom-3 border-b-2 border-r-2",
        ].map((c) => (
          <span
            key={c}
            className={`pointer-events-none absolute h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:hidden ${c}`}
            style={{ borderColor: f.c, filter: `drop-shadow(0 0 4px ${f.c})` }}
          />
        ))}

        <div className="ab-glare pointer-events-none absolute inset-0" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
          <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${f.c}, transparent)` }} />
        </div>
      </div>

      {/* decoration (hidden on mobile) */}
      <div className="pointer-events-none absolute inset-0 max-md:hidden" style={{ transform: "translateZ(70px)" }}>
        <FeatureDeco k={f.k} c={f.c} />
      </div>

      {/* CONTENT */}
      <div
        className="relative min-h-[150px] p-5 max-md:grid max-md:min-h-0 max-md:grid-cols-[auto_1fr] max-md:content-start max-md:gap-x-3 max-md:p-3.5"
        style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
      >
        {/* icon badge */}
        <div
          className="relative h-14 w-14 transition-transform duration-500 group-hover:scale-110 max-md:row-span-3 max-md:self-start max-md:[zoom:0.8]"
          style={{ perspective: "700px", transform: "translateZ(30px)" }}
        >
          <div className="bu-badge-rot relative h-14 w-14" style={{ transformStyle: "preserve-3d", animationDelay: `${i * 0.5}s` }}>
            <span className="pointer-events-none absolute inset-0 rounded-[18px] blur-xl" style={{ background: `${f.c}44`, transform: "translateZ(-12px) scale(1.1)" }} />
            <span className="ab-pulse pointer-events-none absolute inset-0 rounded-[18px] border max-md:hidden" style={{ borderColor: f.c }} />
            <span className="absolute inset-0 rounded-[18px]" style={{ background: f.c2, filter: "brightness(.35)", transform: "translateZ(-6px)" }} />
            <span className="absolute inset-0 rounded-[18px]" style={{ background: f.c2, filter: "brightness(.5)", transform: "translateZ(-3px)" }} />
            <div
              className="relative h-full w-full rounded-[18px] p-[4px]"
              style={{
                background: `linear-gradient(145deg, ${f.c}88, ${f.c}55 55%, ${f.c2}55)`,
                boxShadow: `0 0 10px ${f.c}44, inset 0 1px 2px rgba(255,255,255,.35), inset 0 -2px 4px rgba(0,0,0,.25)`,
                transform: "translateZ(4px)",
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[14px]"
                style={{
                  background: `linear-gradient(145deg, ${f.c}66, ${f.c2}55 60%, #06122e)`,
                  boxShadow: `inset 0 0 8px ${f.c}55, inset 0 -3px 6px rgba(0,0,0,.35)`,
                }}
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
                <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ab-bob relative h-7 w-7"
                  style={{ filter: `drop-shadow(0 0 4px ${f.c}88)` }}
                >
                  {featureIconPaths[f.k]}
                </svg>
              </div>
            </div>
          </div>
        </div>

        <h4 className="mt-3 text-lg font-bold text-white max-md:mt-0 max-md:text-[15px]">{f.title}</h4>
        <span className="mt-1.5 block h-[2px] w-10 rounded-full transition-all duration-500 group-hover:w-24 max-md:mt-1" style={{ background: `linear-gradient(90deg, ${f.c}, ${f.c2})` }} />
        <p className="mt-2 text-[13px] leading-snug text-slate-300 max-md:mt-1.5 max-md:text-[12px]">{f.text}</p>
      </div>

      {/* animated border on hover */}
      <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-[26px] max-md:rounded-2xl">
        <span className="ab-border-spin absolute -inset-[60%]" />
      </div>
    </Tilt>
  </div>
);

const FeaturesSection = () => {
  const [headRef, headShown] = useReveal(0.3);
  const [gridRef, gridShown] = useReveal(0.05);

  return (
    <section id="features" className="relative isolate px-5 pb-14 pt-6 max-md:px-4 max-md:pb-8 max-md:pt-5 lg:px-0">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="ab-orb absolute left-[-5%] top-[10%] h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />
        <span className="ab-orb absolute right-[-4%] bottom-[8%] h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" style={{ animationDelay: "3s" }} />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(125,211,252,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="bu-ring-wrap absolute left-[3%] top-[12%] h-36 w-36 max-md:hidden" style={{ perspective: "800px" }}>
          <div className="bu-ring absolute inset-0 rounded-full border border-cyan-300/30" />
        </div>
        <div className="bu-ring-wrap absolute bottom-[6%] right-[4%] h-48 w-48 max-md:hidden" style={{ perspective: "800px" }}>
          <div className="bu-ring absolute inset-0 rounded-full border border-purple-300/30" style={{ animationDirection: "reverse" }} />
        </div>

        <div className="ab-cube-scene absolute right-[7%] top-[6%] hidden lg:block">
          <div className="ab-cube">
            {["f", "b", "l", "r", "t", "u"].map((s) => (
              <span key={s} className={`ab-cube-face ab-cube-${s}`} />
            ))}
          </div>
        </div>
        <div className="ab-cube-scene absolute bottom-[10%] left-[5%] hidden lg:block" style={{ transform: "scale(.7)" }}>
          <div className="ab-cube" style={{ animationDirection: "reverse" }}>
            {["f", "b", "l", "r", "t", "u"].map((s) => (
              <span key={s} className={`ab-cube-face ab-cube-${s}`} />
            ))}
          </div>
        </div>

        <span className="bu-drift absolute right-[22%] top-[14%] h-5 w-5 rotate-12 rounded-md border border-cyan-300/40 bg-cyan-400/5 max-md:hidden" />
        <span className="bu-drift absolute bottom-[20%] left-[18%] h-4 w-4 -rotate-12 rounded-md border border-emerald-300/40 bg-emerald-400/5 max-md:hidden" style={{ animationDelay: "2s" }} />
        {[10, 30, 52, 70, 90].map((l, i) => (
          <span
            key={l}
            className="ab-spark absolute bottom-0 h-1 w-1 rounded-full bg-cyan-200"
            style={{ left: `${l}%`, boxShadow: "0 0 8px 2px #67e8f9", animationDuration: `${9 + i}s`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="hp-eco-wrap mx-auto max-w-[1600px]">
        {/* heading */}
        <div ref={headRef} className={`bu-reveal mb-10 text-center max-md:mb-5 ${headShown ? "bu-in" : ""}`}>
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/70 sm:w-20" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">What You Get</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/70 sm:w-20" />
          </div>
          <h3 className="text-2xl font-extrabold leading-tight text-white max-md:text-xl sm:text-3xl lg:text-4xl">
            Web Design &amp; Mobile App <span className="ab-grad">Features</span>
          </h3>
        </div>

        {/* cards */}
        <div ref={gridRef} className="grid gap-6 max-md:gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {featureCards.map((f, i) => (
            <FeatureCard key={f.k} f={f} i={i} shown={gridShown} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== PRODUCT CATEGORIES =====
// Edit text / images / links / colours here only.
const categories = [
  {
    key: "web",
    title: "Web Application Design & Development",
    text: "The process of creating, designing, and building functional and visually appealing websites.",
    image: PC_WEB_IMG,
    imgPos: "50% 40%",
    href: `${SITE}/html/website.html`,
    c: "#22d3ee",
    c2: "#3b82f6",
    back: "from-[#0b2c63] via-[#0a2150] to-[#07163a]",
    icon: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M7 9h6M7 12h10" /></>),
  },
   {
    key: "mobile",
    title: "Mobile App Design & Development",
    text: "Creating user-friendly mobile apps with intuitive design and robust functionality for iOS and Android.",
    image: PC_MOBILE_IMG,
    imgPos: "50% 40%",
    href: `${SITE}/html/website.html`,
    c: "#c084fc",
    c2: "#ec4899",
    back: "from-[#2b1660] via-[#1c1b5e] to-[#0f1a48]",
    icon: (<><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>),
  },
    {
    key: "maintenance",
    title: "Maintenance Services",
    text: "Keep your websites and mobile apps secure, updated and performing smoothly with our reliable maintenance services.",
    image: PC_MAINT_IMG,
    imgPos: "50% 40%",
    href: "/maintenance",
    c: "#fb923c",
    c2: "#f59e0b",
    back: "from-[#3a1d0b] via-[#2a1a2e] to-[#0b1a3a]",
    icon: (<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-3-3 2.6-2.6Z" />),
  },
  {
    key: "seo",
    title: "SEO Services",
    text: "Optimizing websites to improve visibility and rankings on search engines, driving more organic traffic.",
    image: PC_SEO_IMG,
    imgPos: "50% 45%",
    href: `${SITE}/html/seo.html`,
    c: "#34d399",
    c2: "#06b6d4",
    back: "from-[#0b3d3f] via-[#0b2b4c] to-[#071a3a]",
    icon: (<><path d="M4 20V14M10 20V10M16 20V13M3 20h18" /><path d="M4 9l5-4 4 3 7-5M16 3h4v4" /></>),
  },
];

const CategoryCard = ({ item, index, shown }) => {
  const tiltRef = useRef(null);
  const [flipped, setFlipped] = useState(false); // touch / keyboard

  const move = (e) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * 8).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className={`ab-flip ${shown ? "ab-flip-in" : ""}`}
      style={{ animationDelay: `${index * 0.14}s`, perspective: "1200px" }}
    >
      <div
        ref={tiltRef}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ "--acc": item.c }}
        className="pc-tilt group relative aspect-[5/4] max-md:!aspect-[16/10] sm:aspect-[4/3]"
      >
        <span className="pointer-events-none absolute inset-x-6 -bottom-4 h-6 rounded-full bg-black/60 blur-xl" style={{ transform: "translateZ(-40px)" }} />

        <div
          className={`pc-flip ${flipped ? "pc-flipped" : ""}`}
          role="button"
          tabIndex={0}
          aria-label={`${item.title}. Press to flip card`}
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          {/* ===== FRONT: full picture + heading at the bottom ===== */}
          <div
            className="pc-face absolute inset-0 overflow-hidden rounded-[22px] border bg-[#06152f]"
            style={{ borderColor: `${item.c}55`, boxShadow: `0 14px 40px rgba(0,0,0,.35), 0 0 0 1px ${item.c}14` }}
          >
            <img
              src={item.image}
              alt={item.title}
              draggable="false"
              style={{ objectPosition: item.imgPos }}
              className="pc-img h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#041028]/95 via-[#041028]/60 to-transparent" />

            <div
              className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border bg-[#06152f]/70 backdrop-blur"
              style={{ borderColor: `${item.c}88`, color: item.c, boxShadow: `0 0 14px ${item.c}55` }}
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 5px ${item.c})` }}>
                {item.icon}
              </svg>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <h4 className="text-[16px] max-md:text-[14px] font-bold leading-snug text-white [text-shadow:0_2px_10px_rgba(0,0,0,.7)] 2xl:text-[19px]">{item.title}</h4>
              <span className="mt-1.5 block h-[3px] w-10 rounded-full" style={{ background: `linear-gradient(90deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}` }} />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
              <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${item.c}, transparent)` }} />
            </div>
          </div>

          {/* ===== BACK: badge + heading on top, text + button at the bottom ===== */}
          <div
            className={`pc-face pc-back absolute inset-0 overflow-hidden rounded-[22px] border bg-gradient-to-br ${item.back}`}
            style={{ borderColor: `${item.c}99`, boxShadow: `0 18px 50px ${item.c}33` }}
          >
            <span className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: `radial-gradient(${item.c}33 1px, transparent 1px)`, backgroundSize: "16px 16px" }} />
            <span className="ab-glow pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full blur-3xl" style={{ background: `${item.c}40` }} />
            <span className="ab-glow pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full blur-3xl" style={{ background: `${item.c2}35`, animationDelay: "2s" }} />

            {whySparks.map((s, k) => (
              <span
                key={k}
                className="ab-spark pointer-events-none absolute bottom-0 rounded-full"
                style={{ left: s.l, width: s.s, height: s.s, background: item.c, boxShadow: `0 0 8px 2px ${item.c}`, animationDuration: s.dur, animationDelay: s.d }}
              />
            ))}

            <div className="absolute inset-0 flex flex-col justify-between p-3.5">
              {/* top: small rotating 3D badge + heading */}
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0" style={{ perspective: "500px" }}>
                  <div className="bu-badge-rot relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
                    <span className="pointer-events-none absolute inset-0 rounded-[14px] blur-lg" style={{ background: `${item.c}66`, transform: "translateZ(-10px) scale(1.15)" }} />
                    <span className="ab-pulse pointer-events-none absolute inset-0 rounded-[14px] border" style={{ borderColor: item.c }} />
                    <span className="absolute inset-0 rounded-[14px]" style={{ background: item.c2, filter: "brightness(.35)", transform: "translateZ(-6px)" }} />
                    <span className="absolute inset-0 rounded-[14px]" style={{ background: item.c2, filter: "brightness(.55)", transform: "translateZ(-3px)" }} />
                    <div
                      className="relative h-full w-full rounded-[14px] p-[3px]"
                      style={{
                        background: `linear-gradient(145deg, ${item.c}cc, ${item.c}66 55%, ${item.c2}88)`,
                        boxShadow: `0 0 16px ${item.c}77, inset 0 2px 3px rgba(255,255,255,.5)`,
                        transform: "translateZ(4px)",
                      }}
                    >
                      <div
                        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[11px]"
                        style={{ background: `linear-gradient(145deg, ${item.c}99, ${item.c2}77 60%, #06122e)` }}
                      >
                        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
                        <svg className="ab-bob relative h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 5px ${item.c})` }}>
                          {item.icon}
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-[16px] font-bold leading-snug text-white max-md:text-[13.5px] 2xl:text-[18px]">{item.title}</h4>
              </div>

              {/* bottom: text + button */}
              <div>
                <span className="mb-2 block h-[3px] w-10 rounded-full" style={{ background: `linear-gradient(90deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}` }} />
                <p
                  className="text-[16px] max-md:text-[15px] leading-snug text-slate-200 2xl:text-[17px]"
                  style={{ display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}
                >
                  {item.text}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group/btn relative mt-2 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full border border-white/30 bg-[#0a1a38]/80 py-0.5 pl-4 pr-0.5 text-[13px] font-semibold text-white transition duration-300 hover:border-white/70 active:scale-95"
                >
                  <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="relative">Learn more</span>
                  <span
                    className="relative flex h-5 w-5 items-center justify-center rounded-full text-[#06152f] transition-transform duration-500 group-hover/btn:-rotate-45"
                    style={{ background: `linear-gradient(135deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}99` }}
                  >
                    <svg className="h-3 w-3" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10H16M10 4L16 10L10 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
              <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${item.c}, transparent)` }} />
            </div>
          </div>
        </div>

        <div className="pc-glare pointer-events-none absolute inset-0 rounded-[22px]" />
      </div>
    </div>
  );
};

const ProductCategories = () => {
  const [headRef, headShown] = useReveal(0.3);
  const [gridRef, gridShown] = useReveal(0.1);

  return (
    <section id="product-categories" className="relative isolate px-5 pb-16 pt-6 max-md:px-4 max-md:pb-8 max-md:pt-2 lg:px-0">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="ab-orb absolute left-[-5%] top-[12%] h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />
        <span className="ab-orb absolute bottom-[8%] right-[-4%] h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" style={{ animationDelay: "3s" }} />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(125,211,252,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {[10, 32, 55, 74, 92].map((l, i) => (
          <span
            key={l}
            className="ab-spark absolute bottom-0 h-1 w-1 rounded-full bg-cyan-200"
            style={{ left: `${l}%`, boxShadow: "0 0 8px 2px #67e8f9", animationDuration: `${9 + i}s`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="hp-eco-wrap mx-auto max-w-[1600px]">
        <div ref={headRef} className={`bu-reveal mb-10 max-md:mb-5 text-center ${headShown ? "bu-in" : ""}`}>
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/70 sm:w-20" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">What We Offer</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/70 sm:w-20" />
          </div>
          <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            Product <span className="ab-grad">Categories</span>
          </h3>
        </div>

        <div ref={gridRef} className="grid gap-4 max-md:!grid-cols-1 max-md:gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((c, i) => (
            <CategoryCard key={c.key} item={c} index={i} shown={gridShown} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== WEB APPLICATION DEVELOPMENT (23 type cards) =====
// Edit text / colours here only.
const webApps = [
  { title: "Business Website", text: "A professional website showcasing your company profile, services, business information, achievements and enquiry forms to build trust and attract potential customers.", c: "#22d3ee", c2: "#3b82f6",
    icon: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" /></>) },
  { title: "E-commerce Web Application", text: "An online shopping platform featuring product listings, shopping carts, secure payment gateways, order tracking and customer account management.", c: "#fb923c", c2: "#f59e0b",
    icon: (<><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /></>) },
  { title: "Portfolio Website", text: "A creative online portfolio displaying projects, professional skills, work experience and achievements to showcase expertise and attract potential clients.", c: "#c084fc", c2: "#ec4899",
    icon: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-8 9" /></>) },
  { title: "Blog or News Web Application", text: "A content publishing platform featuring articles, categories, author profiles, comments and SEO tools to share information and engage readers.", c: "#34d399", c2: "#06b6d4",
    icon: (<><path d="M5 4h11a1 1 0 0 1 1 1v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z" /><path d="M17 8h3v11a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h5" /></>) },
  { title: "Landing Page", text: "A focused, conversion-driven webpage designed to promote products, services or campaigns and generate customer enquiries, registrations and sales.", c: "#fb7185", c2: "#f59e0b",
    icon: (<><path d="M5 19c0-4 2-7 6-10l5-4 3 3-4 5c-3 4-6 6-10 6Z" /><circle cx="15" cy="9" r="1.3" /><path d="M4 20l3-1" /></>) },
  { title: "Educational Web Application", text: "An online learning platform offering courses, video lessons, quizzes, student dashboards, progress tracking and digital certificates.", c: "#3b9cff", c2: "#8b5cf6",
    icon: (<><path d="M2 9l10-5 10 5-10 5L2 9Z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" /></>) },
  { title: "Membership Web Application", text: "A subscription-based platform providing member registration, secure logins, payment management, membership plans and exclusive content access.", c: "#f5b942", c2: "#fb923c",
    icon: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4M15 10h3M15 14h3" /></>) },
  { title: "Forum or Community Web Application", text: "An interactive community platform where users can create discussions, share knowledge, ask questions and connect through user profiles.", c: "#38bdf8", c2: "#22d3ee",
    icon: (<><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9h8M8 12h5" /></>) },
  { title: "Event Website", text: "An event management platform featuring event schedules, online registrations, ticket bookings, speaker information and attendee management.", c: "#e879f9", c2: "#8b5cf6",
    icon: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>) },
  { title: "Non-profit / NGO Web Application", text: "A digital platform supporting charitable organisations with online donations, volunteer registrations, fundraising campaigns and social impact updates.", c: "#f87171", c2: "#ec4899",
    icon: (<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />) },
  { title: "Online Directory & Listing Web Application", text: "A searchable online directory that helps users discover businesses, professional services and organisations through categories, location filters, detailed profiles and contact information.", c: "#2dd4bf", c2: "#34d399",
    icon: (<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />) },
  { title: "Booking & Appointment Web Application", text: "A convenient booking platform allowing customers to schedule appointments, select available time slots, receive confirmations and manage bookings online.", c: "#22d3ee", c2: "#3b82f6",
    icon: (<path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />) },
  { title: "Healthcare Web Application", text: "A healthcare management platform supporting doctor appointments, patient registrations, medical records, prescriptions and hospital administration.", c: "#fb7185", c2: "#f59e0b",
    icon: (<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />) },
  { title: "Restaurant & Food Ordering Web Application", text: "An online food ordering platform featuring digital menus, table reservations, food customisation, online payments and order tracking.", c: "#fb923c", c2: "#f59e0b",
    icon: (<path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M18 3c-3 2-3 8 0 10v8" />) },
  { title: "Job Portal & Recruitment Web Application", text: "A recruitment platform connecting employers and job seekers through job listings, resume uploads, applications and candidate management.", c: "#3b9cff", c2: "#8b5cf6",
    icon: (<path d="M3 7h18v13H3zM9 7V4h6v3M3 13h18" />) },
  { title: "Multi-Vendor Marketplace Web Application", text: "A marketplace connecting multiple sellers and buyers with product management, seller dashboards, secure payments, commissions and order tracking.", c: "#c084fc", c2: "#ec4899",
    icon: (<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6" />) },
  { title: "Travel & Hotel Booking Web Application", text: "A travel reservation platform offering destination discovery, hotel bookings, travel packages, availability checks and online payment facilities.", c: "#38bdf8", c2: "#22d3ee",
    icon: (<path d="M21 3L3 11l7 3 3 7zM10 14l11-11" />) },
  { title: "CRM Web Application", text: "A customer relationship management platform that organises customer information, tracks sales leads, manages follow-ups and improves business relationships.", c: "#34d399", c2: "#06b6d4",
    icon: (<path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-8 14-8 14 0M17 8h5M19.500 5.500v5" />) },
  { title: "Project Management Web Application", text: "A collaborative workspace for managing projects, assigning tasks, monitoring deadlines, tracking progress and coordinating team activities.", c: "#f5b942", c2: "#fb923c",
    icon: (<path d="M4 4h16v16H4zM9 4v16M15 4v16" />) },
  { title: "SaaS Web Application", text: "A cloud-based software platform providing subscription services, user accounts, automated workflows, data management and scalable online tools.", c: "#e879f9", c2: "#8b5cf6",
    icon: (<path d="M7 18a5 5 0 0 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8z" />) },
  { title: "Inventory & Stock Management Web Application", text: "A business inventory platform for managing stock levels, product records, supplier details, purchase orders and inventory reports.", c: "#f87171", c2: "#ec4899",
    icon: (<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" />) },
  { title: "Logistics & Delivery Management Web Application", text: "A logistics platform for managing shipments, delivery schedules, vehicle information, order tracking and delivery status updates.", c: "#2dd4bf", c2: "#34d399",
    icon: (<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8M6 20h.01M18 20h.01" />) },
  { title: "Finance & Billing Web Application", text: "A financial management platform for generating invoices, recording transactions, tracking expenses, managing payments and creating financial reports.", c: "#22d3ee", c2: "#3b82f6",
    icon: (<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />) },
];

const WebAppCard = ({ w, i, shown }) => (
  <div
    className={`ab-flip h-full ${shown ? "ab-flip-in" : ""}`}
    style={{ animationDelay: `${(i % 4) * 0.12}s`, perspective: "1000px" }}
  >
    <Tilt maxX={12} maxY={16} style={{ "--acc": w.c }} className="fx-lift group h-full">
      {/* floor shadow + back layers for depth */}
      <span className="pointer-events-none absolute inset-x-6 -bottom-4 h-6 rounded-full bg-black/60 blur-xl" style={{ transform: "translateZ(-50px)" }} />
      <span className="pointer-events-none absolute inset-0 rounded-[24px] border opacity-30" style={{ borderColor: w.c, transform: "translateZ(-20px) translate(8px, 8px)" }} />

      {/* FACE */}
      <div
        className="ab-face absolute inset-0 overflow-hidden rounded-[24px] border bg-gradient-to-br from-[#0b2358]/90 via-[#0a1d4a]/90 to-[#06122e]/95 backdrop-blur"
        style={{ borderColor: `${w.c}44` }}
      >
        <span className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: `radial-gradient(${w.c}33 1px, transparent 1px)`, backgroundSize: "16px 16px" }} />
        <span className="ab-glow pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full blur-3xl" style={{ background: `${w.c}33` }} />
        <span className="ab-glow pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full blur-3xl" style={{ background: `${w.c2}2e`, animationDelay: "2s" }} />

        {/* big faded icon in the corner */}
        <svg
          className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 opacity-[0.08]"
          viewBox="0 0 24 24" fill="none" stroke={w.c} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
        >
          {w.icon}
        </svg>

        {whySparks.map((s, k) => (
          <span
            key={k}
            className="ab-spark pointer-events-none absolute bottom-0 rounded-full"
            style={{ left: s.l, width: s.s, height: s.s, background: w.c, boxShadow: `0 0 8px 2px ${w.c}`, animationDuration: s.dur, animationDelay: s.d }}
          />
        ))}

        {/* corner brackets (appear on hover) */}
        {[
          "left-3 top-3 border-l-2 border-t-2",
          "right-3 top-3 border-r-2 border-t-2",
          "left-3 bottom-3 border-b-2 border-l-2",
          "right-3 bottom-3 border-b-2 border-r-2",
        ].map((c) => (
          <span
            key={c}
            className={`pointer-events-none absolute h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${c}`}
            style={{ borderColor: w.c, filter: `drop-shadow(0 0 4px ${w.c})` }}
          />
        ))}

        <div className="ab-glare pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
          <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${w.c}, transparent)` }} />
        </div>
      </div>

      {/* CONTENT (pushed forward in 3D) */}
      <div className="relative flex min-h-[200px] flex-col p-5 max-sm:min-h-[180px] max-sm:p-4" style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}>
        {/* rotating 3D glass badge */}
        <div className="relative h-14 w-14 transition-transform duration-500 group-hover:scale-110" style={{ perspective: "700px", transform: "translateZ(30px)" }}>
          <div className="bu-badge-rot relative h-14 w-14" style={{ transformStyle: "preserve-3d", animationDelay: `${i * 0.4}s` }}>
            <span className="pointer-events-none absolute inset-0 rounded-[18px] blur-xl" style={{ background: `${w.c}55`, transform: "translateZ(-12px) scale(1.1)" }} />
            <span className="ab-pulse pointer-events-none absolute inset-0 rounded-[18px] border" style={{ borderColor: w.c }} />
            <span className="absolute inset-0 rounded-[18px]" style={{ background: w.c2, filter: "brightness(.35)", transform: "translateZ(-6px)" }} />
            <span className="absolute inset-0 rounded-[18px]" style={{ background: w.c2, filter: "brightness(.5)", transform: "translateZ(-3px)" }} />
            <div
              className="relative h-full w-full rounded-[18px] p-[4px]"
              style={{
                background: `linear-gradient(145deg, ${w.c}aa, ${w.c}66 55%, ${w.c2}77)`,
                boxShadow: `0 0 14px ${w.c}66, inset 0 1px 2px rgba(255,255,255,.4), inset 0 -2px 4px rgba(0,0,0,.25)`,
                transform: "translateZ(4px)",
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[14px]"
                style={{ background: `linear-gradient(145deg, ${w.c}88, ${w.c2}66 60%, #06122e)`, boxShadow: `inset 0 0 8px ${w.c}66, inset 0 -3px 6px rgba(0,0,0,.35)` }}
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="ab-bob relative h-7 w-7" style={{ filter: `drop-shadow(0 0 5px ${w.c})` }}>
                  {w.icon}
                </svg>
              </div>
            </div>
          </div>
        </div>

        <h4 className="mt-4 text-[17px] font-bold leading-snug text-white">{w.title}</h4>
        <span className="mt-2 block h-[3px] w-10 rounded-full transition-all duration-500 group-hover:w-24" style={{ background: `linear-gradient(90deg, ${w.c}, ${w.c2})`, boxShadow: `0 0 10px ${w.c}` }} />
        <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">{w.text}</p>
      </div>

      {/* animated gradient border on hover */}
      <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]">
        <span className="ab-border-spin absolute -inset-[60%]" />
      </div>
    </Tilt>
  </div>
);

// ===== WEB APPLICATION DEVELOPMENT  =====
const SLIDE_GAP = 20; // px gap between cards
const SLIDE_SPEED = 45; // px per second (smaller = slower, bigger = faster)

const WebApplications = () => {
  const [headRef, headShown] = useReveal(0.3);
  const [gridRef, gridShown] = useReveal(0.08);
  const [pv, setPv] = useState(4); // cards visible at once
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const jumpRef = useRef(0);
  const hoverRef = useRef(false);
  const speedRef = useRef(1); // 1 = running, 0 = stopped (eases between them)
  const tapStopRef = useRef(false); // mobile: tap to stop or start
  const touchX = useRef(null);

  // cards per screen: 4 desktop, 2 tablet, 1 mobile
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setPv(w >= 2200 ? 6 : w >= 1700 ? 5 : w >= 1280 ? 4 : w >= 900 ? 3 : w >= 640 ? 2 : 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const getStep = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const cardW = (track.clientWidth - (pv - 1) * SLIDE_GAP) / pv;
    return cardW + SLIDE_GAP;
  };

  // non-stop slow movement (never pauses, loops from last card to first card)
  useEffect(() => {
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const track = trackRef.current;
      if (track) {
        const step = getStep();
        const loop = step * webApps.length; // width of one full set of cards
        let o = offsetRef.current;
        // ease to a stop while hovering, ease back to full speed when the cursor leaves
        const target = hoverRef.current || tapStopRef.current ? 0 : 1;
        speedRef.current += (target - speedRef.current) * Math.min(1, dt * 4);
        if (!reduce && pv > 1) o += SLIDE_SPEED * dt * speedRef.current;

        // smooth nudge when an arrow is clicked
        const d = jumpRef.current * Math.min(1, dt * 5);
        jumpRef.current -= d;
        o += d;

        o = ((o % loop) + loop) % loop;
        offsetRef.current = o;
        track.style.transform = `translate3d(${-o}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pv]);

  // mobile: move one full card every 3 seconds
useEffect(() => {
  if (pv !== 1) return undefined;
  offsetRef.current = 0;
  jumpRef.current = 0;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
  const id = setInterval(() => {
  if (!tapStopRef.current) jumpRef.current += getStep();
}, 4000);
  return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [pv]);

  const next = () => { jumpRef.current += getStep(); };
  const prev = () => { jumpRef.current -= getStep(); };

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  const arrowCls =
    "group/arr absolute top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cyan-300/50 bg-[#0a1a38]/80 text-white shadow-[0_0_18px_rgba(34,211,238,0.25)] backdrop-blur transition duration-300 hover:border-cyan-200 hover:shadow-[0_0_26px_rgba(34,211,238,0.55)] active:scale-90 sm:h-11 sm:w-11";

  // two copies of the list = endless loop with no gap
  const loopCards = [...webApps, ...webApps];

  return (
    <section id="web-applications" className="relative isolate px-3 pb-16 pt-6 max-md:pb-8 max-md:pt-2 lg:px-4">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="ab-orb absolute right-[-5%] top-[10%] h-60 w-60 rounded-full bg-purple-500/10 blur-3xl" />
        <span className="ab-orb absolute bottom-[6%] left-[-4%] h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" style={{ animationDelay: "3s" }} />
        <div className="bu-ring-wrap absolute right-[4%] top-[8%] h-40 w-40" style={{ perspective: "800px" }}>
          <div className="bu-ring absolute inset-0 rounded-full border border-cyan-300/30" />
        </div>
        <div className="ab-cube-scene absolute bottom-[8%] right-[6%] hidden lg:block">
          <div className="ab-cube">
            {["f", "b", "l", "r", "t", "u"].map((s) => (
              <span key={s} className={`ab-cube-face ab-cube-${s}`} />
            ))}
          </div>
        </div>
        {[8, 28, 50, 72, 90].map((l, i) => (
          <span
            key={l}
            className="ab-spark absolute bottom-0 h-1 w-1 rounded-full bg-cyan-200"
            style={{ left: `${l}%`, boxShadow: "0 0 8px 2px #67e8f9", animationDuration: `${9 + i}s`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="hp-eco-wrap mx-auto max-w-[1600px]">
        <div ref={headRef} className={`bu-reveal mb-10 text-center ${headShown ? "bu-in" : ""}`}>
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/70 sm:w-20" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">Web Solutions</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/70 sm:w-20" />
          </div>
          <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            Web Application <span className="ab-grad">Design &amp; Development</span>
          </h3>
        </div>

               {/* ---------- non-stop sliding row ---------- */}
        <div
          ref={gridRef}
          className="relative"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") hoverRef.current = true; }}
          onPointerLeave={() => { hoverRef.current = false; }}
        >
          <button type="button" onClick={prev} aria-label="Previous cards" className={`${arrowCls} left-1 sm:left-3`}>
            <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <svg className="relative h-4 w-4 transition-transform duration-300 group-hover/arr:-translate-x-0.5" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 4L6.5 10L12.5 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            className="-my-8 overflow-hidden px-12 py-8 max-sm:!mx-10 max-sm:!px-0 sm:px-14"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onClick={() => {
              if (window.innerWidth >= 768) return; // mobile only
              tapStopRef.current = !tapStopRef.current;

              if (tapStopRef.current) {
                const step = getStep();
                offsetRef.current = Math.round((offsetRef.current + jumpRef.current) / step) * step;
                jumpRef.current = 0;
                speedRef.current = 0;
              }
            }}
          >
            <div
              ref={trackRef}
              className="flex will-change-transform"
              style={{ gap: `${SLIDE_GAP}px` }}
            >
              {loopCards.map((w, i) => (
                <div
                  key={`${w.title}-${i}`}
                  className="shrink-0"
                  style={{ flexBasis: `calc((100% - ${(pv - 1) * SLIDE_GAP}px) / ${pv})` }}
                >
                  <WebAppCard w={w} i={i % webApps.length} shown={gridShown} />
                </div>
              ))}
            </div>
          </div>

          <button type="button" onClick={next} aria-label="Next cards" className={`${arrowCls} right-1 sm:right-3`}>
            <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <svg className="relative h-4 w-4 transition-transform duration-300 group-hover/arr:translate-x-0.5" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 4L13.5 10L7.5 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

// ===== EXPLORE MOBILE APP FEATURES =====
const mobileFeatures = [
  { title: "E-commerce App", c: "#fb923c", text: "An online shopping application featuring product catalogs, smart search, shopping carts, secure payment options, order tracking and personalised shopping experiences.",
    icon: <path d="M3 4h3l3 11h9l3-8H7M10 20h.01M17 20h.01" /> },
  { title: "Social Networking App", c: "#38bdf8", text: "A social platform that allows users to create profiles, share photos and videos, connect with friends, exchange messages and engage with online communities.",
    icon: <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a2.5 2.5 0 1 0 0-5M2 20c0-7 12-7 12 0M17 14c3 0 5 2 5 6" /> },
  { title: "Educational App", c: "#3b9cff", text: "An interactive learning application offering online courses, video lessons, quizzes, study materials, progress tracking and personalised learning experiences.",
    icon: <path d="M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6" /> },
  { title: "Healthcare & Fitness App", c: "#fb7185", text: "A health and wellness application supporting doctor appointments, fitness tracking, workout plans, health monitoring, medication reminders and wellness management.",
    icon: <path d="M3 12h4l2-6 4 12 2-6h6" /> },
  { title: "News & Magazine App", c: "#f5b942", text: "A digital reading platform providing the latest news, articles, magazine content, personalised feeds, category filters and instant notifications.",
    icon: <path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5" /> },
  { title: "Finance & Banking App", c: "#34d399", text: "A financial management application supporting account access, digital payments, fund transfers, transaction history, expense tracking and secure banking services.",
    icon: <path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" /> },
  { title: "Travel & Tourism App", c: "#22d3ee", text: "A travel companion application offering destination discovery, hotel and flight bookings, travel itineraries, local guides and reservation management.",
    icon: <path d="M21 3L3 11l7 3 3 7zM10 14l11-11" /> },
  { title: "Productivity App", c: "#a78bfa", text: "A productivity application helping users organise daily activities through task lists, calendars, reminders, note-taking, file management and progress tracking.",
    icon: <path d="M4 4h16v16H4zM8 12l3 3 5-6" /> },
  { title: "Entertainment & Streaming App", c: "#f87171", text: "An entertainment platform offering movies, television shows, music and podcasts with personalised recommendations, playlists and on-demand streaming.",
    icon: <path d="M3 5h18v14H3zM10 9l6 3-6 3z" /> },
  { title: "Event & Ticket Booking App", c: "#e879f9", text: "An event discovery and booking application featuring event listings, seat selection, digital tickets, secure payments, booking confirmations and event reminders.",
    icon: <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v10" /> },
  { title: "Gaming App", c: "#c084fc", text: "An interactive gaming platform featuring casual games, puzzles, strategy challenges, multiplayer experiences, player profiles and achievement tracking.",
    icon: <path d="M6 8h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5 2l-2-2H9l-2 2a3 3 0 0 1-5-2v-3a4 4 0 0 1 4-4zM7 11v3M5.500 12.500h3M16 12h.01" /> },
  { title: "Food & Restaurant App", c: "#f97316", text: "A food service application offering digital menus, online ordering, table reservations, secure payments, delivery tracking and restaurant information.",
    icon: <path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M18 3c-3 2-3 8 0 10v8" /> },
  { title: "Job & Recruitment App", c: "#60a5fa", text: "A career platform connecting job seekers and employers through job searches, resume uploads, job applications, recruiter profiles and application updates.",
    icon: <path d="M3 7h18v13H3zM9 7V4h6v3M3 13h18" /> },
  { title: "Voice Search & Voice Commands", c: "#06b6d4", text: "A voice-enabled application experience supporting speech recognition, hands-free navigation, voice-based searches and convenient voice-controlled interactions.",
    icon: <path d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" /> },
  { title: "Messaging & Chat App", c: "#818cf8", text: "A real-time communication application supporting private messaging, group chats, voice and video calls, multimedia sharing and instant notifications.",
    icon: <path d="M4 4h16v12H9l-5 4zM8 9h8M8 12h5" /> },
  { title: "Grocery Shopping App", c: "#2dd4bf", text: "An online grocery platform featuring product categories, shopping lists, delivery scheduling, secure payments, order tracking and repeat purchases.",
    icon: <path d="M4 9h16l-2 11H6zM8 9l4-6 4 6" /> },
  { title: "On-Demand Service App", c: "#fb923c", text: "A service booking application connecting customers with professionals for home repairs, cleaning, maintenance and other everyday services through scheduling and online payments.",
    icon: <path d="M14 6a4 4 0 0 0 5 5L9 21l-4-4L15 7M14 6l3-3 1 4 4 1-3 3" /> },
  { title: "Delivery & Logistics App", c: "#38bdf8", text: "A delivery management solution supporting shipment bookings, parcel tracking, delivery partner management, route updates and real-time delivery notifications.",
    icon: <path d="M2 6h12v11H2zM14 10h4l4 4v3h-8M6 20h.01M18 20h.01" /> },
  { title: "Music & Audio App", c: "#e879f9", text: "An audio entertainment platform offering music streaming, podcasts, playlists, audio downloads, personalised recommendations and playback controls.",
    icon: <path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" /> },
  { title: "Photo & Video Editing App", c: "#f87171", text: "A creative editing application providing photo enhancement, video trimming, filters, transitions, visual effects, text overlays and content export tools.",
    icon: <path d="M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /> },
  { title: "Language Learning App", c: "#a78bfa", text: "An interactive language learning platform offering vocabulary lessons, grammar exercises, pronunciation practice, quizzes and personalised learning progress.",
    icon: <path d="M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0zM3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18" /> },
  { title: "Business & Enterprise Management App", c: "#3b9cff", text: "A business operations application supporting employee management, task coordination, sales tracking, business reports and streamlined organisational workflows.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /> },
  { title: "Vehicle Rental & Ride Booking App", c: "#f5b942", text: "A transportation application enabling users to book rides, rent vehicles, compare fares, track journeys, manage reservations and make secure payments.",
    icon: <path d="M5 11l2-6h10l2 6M3 11h18v7H3zM7 15h.01M17 15h.01M6 18v2M18 18v2" /> },
  { title: "Pet Care & Veterinary App", c: "#34d399", text: "A pet management application offering veterinary appointments, vaccination reminders, pet health records, grooming bookings and access to pet care services.",
    icon: <path d="M12 13c-4 0-7 7-3 7 2 0 1-1 3-1s1 1 3 1c4 0 1-7-3-7zM5 11h.01M9 6h.01M15 6h.01M19 11h.01" /> },
];


// sizes from the reference image (centre card first)
const M_HEIGHT = 322;
const M_WIDTH = [288, 288, 288];   // same shape for every card
const M_SCALE = [1, 0.82, 0.72];   // side cards are only smaller
const M_SHIFT = [0, 270, 500];     // no overlapping
const M_SPAN = [288, 776, 1208];   // total row width


const MobileAppFeatures = () => {
  const [ref, shown] = useReveal(0.2);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [vw, setVw] = useState(1280);
  const lastX = useRef(null);
  const travel = useRef(0);
  const total = mobileFeatures.length;

  const sides = vw >= 1000 ? 2 : 1; // mobile also shows side cards
const unit = vw < 700
  ? 0.7                                            // mobile card size
  : Math.min(1.15, (vw - 100) / M_SPAN[sides]);
  const go = (s) => setActive((a) => (a + s + total) % total);

  useEffect(() => {
    const calc = () => setVw(window.innerWidth);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // slow automatic running, stops on hover
  useEffect(() => {
    if (paused || !shown) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % total), 3000);
    return () => clearInterval(id);
  }, [paused, shown, total]);

  // cursor / finger movement scrolls the cards
  const onMove = (e) => {
    if (lastX.current !== null) travel.current += lastX.current - e.clientX;
    lastX.current = e.clientX;
    const limit = e.pointerType === "mouse" ? 130 : 50;
    if (Math.abs(travel.current) > limit) {
      go(travel.current > 0 ? 1 : -1);
      travel.current = 0;
    }
  };
  const release = () => {
    setPaused(false);
    lastX.current = null;
    travel.current = 0;
  };

  const arrowCls =
    "absolute top-1/2 z-30 flex h-11 w-11 max-md:h-8 max-md:w-8 max-md:!text-lg -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/60 bg-[#0a1a38]/90 text-2xl text-white shadow-[0_0_18px_rgba(34,211,238,0.35)] transition hover:scale-110 active:scale-90";

  return (
    <section id="mobile-app-features" className="relative isolate px-3 pb-16 pt-6 max-md:pb-8 max-md:pt-2">
      <div ref={ref} className={`bu-reveal text-center ${shown ? "bu-in" : ""}`}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">Mobile Solutions</span>
        <h3 className="mt-3 max-md:mt-1.5 text-2xl max-md:text-xl font-extrabold text-white sm:text-3xl lg:text-4xl">
          Mobile App <span className="ab-grad">Design &amp; Development</span>
        </h3>


        <div className="relative mt-6 max-md:mt-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous feature" className={`${arrowCls} left-0`}>‹</button>

          <div
            className="relative h-[400px] max-md:h-[250px] overflow-hidden"
            style={{ touchAction: "pan-y" }}
            onPointerEnter={() => setPaused(true)}
            onPointerDown={(e) => { setPaused(true); lastX.current = e.clientX; }}
            onPointerMove={onMove}
            onPointerUp={(e) => { if (e.pointerType !== "mouse") release(); }}
            onPointerCancel={release}
            onPointerLeave={release}
          >
            {mobileFeatures.map((f, i) => {
              const d = ((i - active + total + total / 2) % total) - total / 2;
              const far = Math.abs(d);
              const visible = far <= sides;
              const front = d === 0;
              const k = Math.min(far, 2);

              return (
                <div
                  key={f.title}
                  onClick={() => setActive(i)}
                  aria-hidden={!visible}
                  className="absolute left-1/2 top-1/2 cursor-pointer"
                  style={{
                    width: M_WIDTH[k],
                    height: M_HEIGHT,
                    zIndex: 20 - far,
                    opacity: visible ? 1 : 0,
                    pointerEvents: visible ? "auto" : "none",
                    transform: `translate(calc(-50% + ${Math.sign(d) * M_SHIFT[k] * unit}px), -50%) scale(${M_SCALE[k] * unit})`,
                    transition: "transform 1s cubic-bezier(.2,.8,.2,1), width 1s, opacity .6s",
                  }}
                >
                  <div
                    className="relative flex h-full flex-col items-center overflow-hidden rounded-[22px] bg-gradient-to-b from-[#0d2a63] via-[#0a1d4a] to-[#06122e] px-5 py-5"
                    style={{
  border: `2px solid ${f.c}`,
  boxShadow: `0 0 28px ${f.c}66, inset 0 0 30px ${f.c}22`,
}}
                  >
                    <span className="absolute -top-16 h-48 w-48 rounded-full blur-3xl" style={{ background: `${f.c}${front ? "55" : "2e"}` }} />

                    {/* glossy icon circle */}
                    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: `${f.c}44`, background: `${f.c}14` }}>
                      <div
                        className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2"
                        style={{
                          borderColor: f.c,
                          background: `radial-gradient(circle at 30% 22%, ${f.c}bb, ${f.c}33 45%, #06122e 80%)`,
                          boxShadow: `0 0 18px ${f.c}88, inset 0 2px 5px rgba(255,255,255,.35)`,
                        }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`h-9 w-9 ${front ? "ab-bob" : ""}`}>
                          {f.icon}
                        </svg>
                      </div>
                    </div>

                    <h4 className="relative mt-4 text-lg font-bold leading-snug text-white">{f.title}</h4>

                    {/* divider with glowing centre */}
                    <div className="relative mt-3 flex w-full shrink-0 items-center justify-center">
                      <span className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${f.c}88, transparent)` }} />
                      <span className="absolute h-[3px] w-12 rounded-full" style={{ background: f.c, boxShadow: `0 0 12px 2px ${f.c}` }} />
                    </div>

                    <p className="relative mt-3 text-[13px] leading-snug text-slate-300">{f.text}</p>

                    {/* light flare on the bottom edge */}
                    <span
                      className="absolute inset-x-6 bottom-0 h-[3px] rounded-full"
                      style={{ background: `linear-gradient(90deg, transparent, ${f.c}, #fff, ${f.c}, transparent)`, boxShadow: `0 0 18px 4px ${f.c}`, opacity: front ? 1 : 0.3 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <button type="button" onClick={() => go(1)} aria-label="Next feature" className={`${arrowCls} right-0`}>›</button>
        </div>
      </div>
    </section>
  );
};

const HomePage = () => {
  const tiltRef = useRef(null);
  const [aboutRef, aboutShown] = useReveal(0.15);
  const [whyRef, whyShown] = useReveal(0.15);
  const [statRef, statShown] = useReveal(0.3);

  // Mouse movement -> 3D tilt of the city picture
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (tiltRef.current) {
      tiltRef.current.style.transform = `perspective(1400px) rotateY(${(x * 9).toFixed(
        2
      )}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
    }
  };

  const handleLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform =
        "perspective(1400px) rotateY(0deg) rotateX(0deg)";
    }
  };

  return (
    // no background here: the common background comes from App.jsx
    <div className="hp-root text-white">
      {/* ===================== HERO BANNER ===================== */}
<section onMouseMove={handleMove} onMouseLeave={handleLeave} className="relative overflow-hidden">
  <div className="grid items-center max-md:grid-cols-[55%_45%] lg:min-h-[500px] lg:grid-cols-[44%_56%] 2xl:min-h-[620px]">
    {/* ---------- LEFT: TEXT ---------- */}
    <div className="hp-textcol relative z-10 px-5 py-8 max-md:min-w-0 max-md:self-start max-md:pt-1.5 max-md:pb-3 max-md:pl-3 max-md:pr-0 lg:py-6 lg:pr-0">
      <div className="max-w-2xl">
        {/* badge */}
        <div
          className="hp-rise relative mb-6 inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-200 backdrop-blur max-md:mb-1.5 max-md:gap-1 max-md:px-1.5 max-md:py-0.5 max-md:text-[6.5px] max-md:tracking-[0.04em] max-md:whitespace-nowrap sm:px-4 sm:text-[11px] sm:tracking-[0.18em]"
          style={{ animationDelay: "0s" }}
        >
          <span className="hp-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
          </span>
          <span className="relative">Technology · Connections · Property</span>
        </div>

        <h2
          className="hp-rise text-[28px] font-semibold leading-[1.12] tracking-tight max-md:!text-[length:clamp(14px,4.2vw,28px)] max-md:!leading-[1.18] sm:text-[42px] md:text-5xl lg:text-[40px] xl:text-[52px] 2xl:text-[56px]"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="block">Building <span className="font-bold">Digital</span></span>
          <span className="block font-bold">Experiences.</span>
          <span className="hp-grad hp-grad-1 block">Creating Real-World</span>
          <span className="hp-grad hp-grad-2 block">Opportunities.</span>
        </h2>

        <p
          className="hp-rise relative mt-7 max-w-xl border-l-2 border-cyan-400/50 pl-4 text-[15px] leading-relaxed text-slate-300 max-md:!mt-1.5 max-md:!pl-2 max-md:!text-[length:clamp(8.5px,2.35vw,13px)] max-md:!leading-[1.45] sm:text-base"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="hp-bar pointer-events-none absolute -left-[2px] top-0 h-6 w-[2px] rounded-full bg-gradient-to-b from-transparent via-cyan-200 to-transparent shadow-[0_0_10px_2px_rgba(103,232,249,0.7)]" />
          Eliteinova brings technology, meaningful connections and property
          opportunities together through innovative digital platforms.
        </p>

        <div className="hp-rise hp-btnrow mt-5 flex flex-wrap items-center gap-4 max-md:mt-2.5" style={{ animationDelay: "0.5s" }}>
          <a
            href="#ecosystem"
            className="hp-cta group relative inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(54,132,255,0.45)] active:translate-y-0 active:scale-95"
          >
            <span className="hp-cta-spin absolute -inset-[150%]" />
            <span className="relative flex min-w-[240px] items-center justify-between gap-6 overflow-hidden rounded-full bg-[#0a1a38] py-1 pl-7 pr-1 text-sm font-bold text-white transition-colors duration-300 group-hover:bg-[#0d2147] max-md:!min-w-0 max-md:!gap-1.5 max-md:!py-0.5 max-md:!pl-2.5 max-md:!pr-0.5 max-md:whitespace-nowrap max-md:text-[length:clamp(8.5px,2.4vw,12px)] sm:min-w-[290px] sm:gap-8 sm:pl-9">
              <span className="relative transition-colors duration-300 group-hover:text-cyan-200">
                Explore Our Ecosystem
              </span>
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_16px_rgba(54,132,255,0.6)] transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110 max-md:h-6 max-md:w-6">
                <span className="hp-pulse absolute inset-0 rounded-full border border-cyan-300/70" />
                <svg className="relative h-4 w-4 max-md:h-3 max-md:w-3" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10H16M10 4L16 10L10 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </a>
        </div>
      </div>
    </div>

    {/* ---------- RIGHT: CITY IMAGE ---------- */}
    <div className="hp-scene relative max-md:-ml-[14%] max-md:min-w-0 lg:-mb-6 lg:-ml-6 lg:-mt-10">
      <div ref={tiltRef} className="hp-tilt relative">
        <div className="hp-orbit-wrap pointer-events-none absolute inset-0 block">
          <div className="hp-orbit hp-orbit-1" />
          <div className="hp-orbit hp-orbit-2" />
        </div>

        <div className="hp-blend relative overflow-hidden max-md:![mask-composite:intersect] max-md:![-webkit-mask-composite:source-in] max-md:![mask-image:linear-gradient(to_right,transparent_0,#000_38%),linear-gradient(to_bottom,transparent_0,#000_16%,#000_84%,transparent_100%)] max-md:![-webkit-mask-image:linear-gradient(to_right,transparent_0,#000_38%),linear-gradient(to_bottom,transparent_0,#000_16%,#000_84%,transparent_100%)]">
          <img
            src={HERO_IMAGE}
            alt="Eliteinova city skyline at dusk"
            className="hp-breathe block h-auto w-full max-md:h-[clamp(190px,46vw,320px)] max-md:object-cover max-md:object-[55%_center]"
            draggable="false"
          />

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="hp-sweep absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <div className="pointer-events-none absolute left-[50%] top-[70%] h-[8%] w-[44%] -translate-x-1/2 max-md:hidden">
            <span className="hp-ground absolute inset-0 rounded-[50%] border border-cyan-300/60" />
            <span className="hp-ground absolute inset-0 rounded-[50%] border border-purple-300/50" style={{ animationDelay: "1.6s" }} />
          </div>

          {ripples.map((r, i) => (
            <span
              key={i}
              className="hp-ripple pointer-events-none absolute h-px rounded-full bg-gradient-to-r from-transparent via-amber-200/80 to-transparent max-md:hidden"
              style={{ left: r.l, top: r.t, width: r.w, animationDelay: r.d }}
            />
          ))}

          {twinkles.map((s, i) => (
            <span
              key={i}
              className="hp-twinkle absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgba(155,231,255,0.8)] max-md:hidden"
              style={{ left: s.l, top: s.t, animationDelay: s.d }}
            />
          ))}

          {windows.map((w, i) => (
            <span
              key={i}
              className="hp-window absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_8px_2px_rgba(253,224,71,0.7)] max-md:hidden"
              style={{ left: w.l, top: w.t, animationDelay: w.d }}
            />
          ))}
        </div>

        {chips.map((c, i) => (
          <div
            key={i}
            className={`hp-chip pointer-events-none absolute flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md max-md:!hidden ${c.pos}`}
            style={{ "--z": `${c.z}px`, animationDelay: c.d }}
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-300 to-purple-400 shadow-[0_0_8px_rgba(103,232,249,0.9)] max-md:h-1.5 max-md:w-1.5" />
            {c.label}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* ===================== BRAND ECOSYSTEM ===================== */}
      <section id="ecosystem" className="relative py-14 max-md:py-6 lg:py-16">
        <div className="hp-eco-wrap mx-auto max-w-[1600px] px-5 lg:px-10">
          {/* heading */}
          <div className="mb-10 text-center max-md:mb-5">
            <div className="mb-3 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/60 sm:w-20" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                Our Brand Ecosystem
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/60 sm:w-20" />
            </div>
            <h3 className="text-3xl font-bold leading-tight tracking-tight max-md:text-2xl sm:text-4xl">
              Three Powerful Brands. One{" "}
              <span className="hp-grad hp-grad-1">Eliteinova.</span>
            </h3>
          </div>

          {/* three cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {brands.map((b, i) => (
              <BrandCard key={b.key} b={b} index={i} />
            ))}
          </div>
        </div>
      </section>

  

<BrandUniverse />
<FeaturesSection />
<ProductCategories />
<WebApplications />
<MobileAppFeatures />

           {/* ===================== ABOUT ELITEINOVA ===================== */}
      <section className="relative overflow-hidden pb-16 pt-6 max-md:pb-4 max-md:pt-0 lg:pb-24">
        {/* background extras */}
        <div className="pointer-events-none absolute inset-0">
          <span className="ab-orb absolute left-[-6%] top-[6%] h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
          <span className="ab-orb absolute right-[-4%] top-[30%] h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" style={{ animationDelay: "2s" }} />
          <span className="ab-orb absolute bottom-[4%] left-[30%] h-60 w-60 rounded-full bg-amber-400/10 blur-3xl" style={{ animationDelay: "4s" }} />
          <div className="ab-cube-scene absolute right-[6%] top-[8%] hidden lg:block">
            
          </div>
        </div>

        <div className="hp-eco-wrap relative mx-auto max-w-[1600px] px-5 lg:px-10">
                    {/* ---- ABOUT ---- */}
          <div
            ref={aboutRef}
            className={`grid items-center gap-12 max-md:gap-0 lg:grid-cols-[1.05fr_1fr] ${aboutShown ? "ab-on" : ""}`}
          >
            {/* picture */}
            <div className="ab-slide-l relative max-md:mt-2" style={{ perspective: "1300px" }}>
              <Tilt maxX={6} maxY={8} className="relative">
                <div className="ab-pic-fade relative overflow-hidden rounded-[28px] max-md:rounded-2xl max-md:![mask-image:none] max-md:![-webkit-mask-image:none]">
                  <img
                    src={ABOUT_IMG}
                    alt="Eliteinova office building"
                    draggable="false"
                    className="ab-parallax block h-auto w-full object-cover"
                  />
                  <div className="ab-glare pointer-events-none absolute inset-0" />
                </div>
              </Tilt>
            </div>

            {/* text */}
            <div className="max-md:contents lg:pl-6">
              <div className="mb-4 flex items-center gap-3 max-md:-order-2 max-md:mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                  About Eliteinova
                </span>
                <span className="ab-line h-px w-12 bg-gradient-to-r from-cyan-300/70 to-transparent" />
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight max-md:-order-1 max-md:text-2xl sm:text-4xl xl:text-[44px]">
                <span className="ab-word block" style={{ transitionDelay: "0.15s" }}>One Vision.</span>
                <span className="ab-word block" style={{ transitionDelay: "0.3s" }}>
                  Multiple <span className="ab-grad">Possibilities.</span>
                </span>
              </h3>

              <p className="ab-word mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300 max-md:mt-2 max-md:text-[13px] max-md:leading-[1.45]" style={{ transitionDelay: "0.45s" }}>
                At Eliteinova Tech Pvt Ltd, we turn innovative ideas into powerful software solutions that help businesses thrive in the digital age. We have been driven by a single goal: to empower organizations with technology that solves real-world problems, streamlines operations, and creates lasting value.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 max-md:mt-2 max-md:flex-nowrap max-md:gap-1.5" style={{ perspective: "800px" }}>
                {pills.map((p, i) => (
                  <div
                    key={p.t}
                    className="ab-pill flex items-center gap-2 rounded-xl border bg-white/5 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur max-md:gap-1.5 max-md:px-2 max-md:py-1.5 max-md:text-[11px]"
                    style={{ borderColor: `${p.c}55`, "--acc": p.c, transitionDelay: `${0.55 + i * 0.12}s` }}
                  >
                    <span className="h-4 w-4" style={{ color: p.c, filter: `drop-shadow(0 0 5px ${p.c})` }}>
                      {p.icon}
                    </span>
                    {p.t}
                  </div>
                ))}
              </div>

              <a
                href="https://www.eliteinovatechpvtltd.in/html/about.html"
                target="_blank"
                rel="noopener noreferrer"
                className="ab-word group relative mt-8 inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(245,185,66,0.4)] active:scale-95 max-md:mt-2.5 max-md:justify-self-start"
                style={{ transitionDelay: "0.9s" }}
              >
                <span className="ab-gold-spin absolute -inset-[150%]" />
                <span className="relative flex items-center gap-3 overflow-hidden rounded-full bg-[#0a1a38] py-1 pl-6 pr-1 text-[13px] font-semibold text-white">
                  <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="relative">Know More About Us</span>
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe9a8] to-[#e8b74a] text-[#6b0f2e] shadow-[0_0_12px_rgba(255,223,140,0.7)] transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10H16M10 4L16 10L10 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* ---- WHY ELITEINOVA ---- */}
          <div className="mt-20 max-md:mt-7" ref={whyRef}>
            <div className={`ab-word mb-9 max-md:mb-4 flex items-center justify-center gap-4 ${whyShown ? "ab-on" : ""}`}>
              <span className="ab-line h-px w-16 bg-gradient-to-r from-transparent to-blue-400/70 sm:w-28" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200">Why Eliteinova</span>
              <span className="ab-line h-px w-16 bg-gradient-to-l from-transparent to-amber-400/70 sm:w-28" />
            </div>

            <div className="grid gap-5 max-md:gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {whyCards.map((c, i) => (
                <WhyCard key={c.title} c={c} i={i} shown={whyShown} />
              ))}
            </div>
          </div>

          {/* ---- STATS BAR ---- */}
          <div ref={statRef} className="mt-10 max-md:mt-4" style={{ perspective: "1200px" }}>
            <Tilt maxX={4} maxY={5}>
              <div
                className={`ab-flip relative overflow-hidden rounded-2xl border border-cyan-300/25 bg-gradient-to-r from-[#0a2250]/75 via-[#0c2a5e]/65 to-[#0a2250]/75 px-4 py-3 shadow-[0_0_40px_rgba(54,132,255,0.18)] backdrop-blur max-md:py-2 ${statShown ? "ab-flip-in" : ""}`}
              >
                
                <span className="ab-bar pointer-events-none absolute inset-x-0 top-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

                <div className="relative grid grid-cols-2 gap-y-4 max-md:gap-y-2 lg:grid-cols-4">
                  {stats.map((s, i) => (
                    <div
                      key={s.small}
                      className={`ab-layer flex flex-col items-center text-center ${i !== 0 ? "lg:border-l lg:border-white/15" : ""}`}
                    >
                      <div className="relative mb-1 flex h-9 w-9 max-md:h-8 max-md:w-8 items-center justify-center">
                        <span className="ab-pulse absolute inset-0 rounded-full border" style={{ borderColor: s.color }} />
                        <div className="ab-bob h-5 w-5" style={{ color: s.color, filter: `drop-shadow(0 0 6px ${s.color})` }}>
                          {s.icon}
                        </div>
                      </div>
                      <div className="text-xl max-md:text-lg font-bold text-white sm:text-[24px]" style={{ textShadow: `0 0 18px ${s.color}66` }}>
                        {s.text ? s.text : <CountUp to={s.num} suffix={s.suffix} run={statShown} />}
                      </div>
                      <div className="mt-0.5 text-[12px] max-md:text-[11px] font-medium text-slate-300">{s.small}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt>
          </div>
        </div>
      </section>

      
      {/* ===================== TECHNOLOGIES WE WORK WITH ===================== */}
      <section className="relative px-5 pb-10 lg:px-0 -mt-10 max-md:!mt-0">
        <div className="hp-eco-wrap mx-auto max-w-[1600px]" style={{ perspective: "1200px" }}>
          <Tilt maxX={2} maxY={3} style={{ "--acc": "#22d3ee" }} className="group">
            <div className="cta-glass relative overflow-hidden rounded-3xl border border-white/20 px-5 py-8 max-md:px-3 max-md:py-4 sm:px-10 lg:py-10">
              {/* glow effects */}
              <span className="ab-orb pointer-events-none absolute -left-10 top-4 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
              <span
                className="ab-orb pointer-events-none absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl"
                style={{ animationDelay: "2s" }}
              />
             
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden">
                <span className="ab-bar absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
              </div>

              <div className="ab-layer relative">
                {/* heading */}
                <div className="mb-8 max-md:mb-3 text-center">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
                    Our Stack
                  </div>
                  <h3 className="text-2xl max-md:text-lg font-bold leading-tight sm:text-3xl lg:text-4xl">
                    Technologies we <span className="ab-grad">work with</span>
                  </h3>
                </div>

                {/* logos */}
                <div className="grid grid-cols-3 gap-3 max-md:!grid-cols-4 max-md:gap-1.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-11">
                  {techLogos.map((t) => (
                    <div
                      key={t.name}
                        className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-3 max-md:gap-1 max-md:px-1 max-md:py-2 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10 hover:shadow-[0_10px_24px_rgba(34,211,238,0.2)]"
                    >
                      <img
                        src={t.src}
                        alt={t.name}
                        loading="lazy"
                        draggable="false"
                        className={`h-10 w-10 max-md:h-7 max-md:w-7 object-contain ${t.invert ? "invert" : ""}`}
                      />
                      <span className="text-center text-[11px] max-md:text-[9px] font-medium text-slate-200">{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* animated gradient border */}
            <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <span className="ab-border-spin absolute -inset-[60%]" />
            </div>
          </Tilt>
        </div>
      </section>

        <ContactSection />

              {/* ===================== FOOTER ===================== */}
      <footer className="relative border-t border-white/10 bg-slate-900/40 px-5 pb-6 pt-12 backdrop-blur max-md:pb-4 max-md:pt-6 lg:px-0">
        <div className="hp-eco-wrap mx-auto max-w-[1600px]">
          <div className="grid gap-10 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.5fr_0.8fr_1.2fr_1.2fr_1.4fr]">
            {/* brand */}
            <div className="max-md:col-span-2">
              <NavLink to="/" onClick={scrollTop} className="flex items-center gap-3">
                <img
                  src={TECH_LOGO}
                  alt="Eliteinova Tech Pvt Ltd logo"
                  draggable="false"
                  className="h-11 w-11 rounded-full bg-white object-cover p-[2px] ring-2 ring-white/60 shadow-[0_0_14px_rgba(54,132,255,0.45)]"
                />
                <div className="leading-tight">
                  <div className="text-base font-bold text-white">Eliteinova</div>
                  <div className="text-xs text-slate-300">Tech Pvt Ltd</div>
                </div>
              </NavLink>
              <p className="mt-3 text-xs font-semibold text-cyan-200">Innovating Today, Enriching Tomorrow.</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400 max-md:max-w-none">
                We build websites and digital platforms across technology, matrimony and real estate, so people and businesses can connect and grow.
              </p>
              <button
                type="button"
                onClick={openConnectModal}
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] px-4 py-2 text-xs font-bold text-white shadow-[0_6px_18px_rgba(54,132,255,0.4)] transition hover:-translate-y-0.5 active:scale-95 max-md:mt-3"
              >
                Connect With Us
                <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10H16M10 4L16 10L10 16" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* quick links (same as header) */}
            <div className="max-md:min-w-0">
              <FooterHeading>Quick Links</FooterHeading>
              <ul className="space-y-2.5 text-xs text-slate-300 max-md:space-y-2">
                {footerLinks.map((l) => (
                  <li key={l.name}>
                    {l.href ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-300">
                        {l.name}
                      </a>
                    ) : (
                      <NavLink
                        to={l.path}
                        end
                        onClick={scrollTop}
                        className={({ isActive }) => `transition hover:text-cyan-300 ${isActive ? "font-semibold text-cyan-300" : ""}`}
                      >
                        {l.name}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* our brands */}
            <div className="max-md:order-1 max-md:col-span-2">
              <FooterHeading>Our Brands</FooterHeading>
              <ul className="space-y-3 text-xs font-semibold text-slate-200 max-md:space-y-2">
                {footerBrands.map((b) => (
                  <li key={b.name}>
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition hover:text-cyan-300">
                      <img
                        src={b.logo}
                        alt=""
                        draggable="false"
                        className="h-6 w-6 rounded-full bg-white object-cover p-[1px] ring-1"
                        style={{ "--tw-ring-color": `${b.c}99` }}
                      />
                      {b.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* what we do */}
            <div className="max-md:min-w-0">
              <FooterHeading>What We Do</FooterHeading>
              <ul className="space-y-2.5 text-xs text-slate-300 max-md:space-y-2">
                {footerServices.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-300">
                      {s.name}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openConnectModal} className="text-left transition hover:text-cyan-300">
                    Start a Project
                  </button>
                </li>
              </ul>
            </div>

            {/* get in touch */}
            <div className="max-md:order-2 max-md:col-span-2">
              <FooterHeading>Get in Touch</FooterHeading>
              <ul className="space-y-3 text-xs text-slate-300 max-md:space-y-2">
                <li>
                  <a href={`mailto:${footerContact.email}`} className="flex items-start gap-2.5 break-all transition hover:text-cyan-300">
                    <span className="mt-0.5"><FIcon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></FIcon></span>
                    {footerContact.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${footerContact.phone.replace(/\s/g, "")}`} className="flex items-start gap-2.5 transition hover:text-cyan-300">
                    <span className="mt-0.5"><FIcon><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></FIcon></span>
                    {footerContact.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footerContact.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 leading-relaxed transition hover:text-cyan-300"
                  >
                    <span className="mt-0.5"><FIcon><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></FIcon></span>
                    {footerContact.address}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5"><FIcon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></FIcon></span>
                  {footerContact.hours}
                </li>
              </ul>

              <div className="mt-4 flex gap-2 max-md:mt-3">
                {footerSocials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.href === "#" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-white/20 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* bottom bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-slate-400 max-md:mt-5 max-md:gap-2 max-md:text-center sm:flex-row">
            <span>© {new Date().getFullYear()} Eliteinova Tech Pvt Ltd. All rights reserved.</span>
            <a href={`${SITE}/html/privacy.html`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>

      {/* ===================== STYLES ===================== */}
      <style>{`
        @keyframes hp-rise { 0% { opacity: 0; transform: translateY(26px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes hp-scene { 0% { opacity: 0; transform: translateX(50px); } 100% { opacity: 1; transform: translateX(0); } }
        @keyframes hp-breathe { 0% { transform: scale(1); } 100% { transform: scale(1.035); } }
        @keyframes hp-twinkle { 0%,100% { opacity: 0; transform: scale(.4); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes hp-sweep { 0% { transform: translateX(-120%) skewX(-18deg); } 100% { transform: translateX(420%) skewX(-18deg); } }
        @keyframes hp-gradmove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes hp-orbit { 0% { transform: rotateX(74deg) rotateZ(0deg); } 100% { transform: rotateX(74deg) rotateZ(360deg); } }
        @keyframes hp-orbit-rev { 0% { transform: rotateX(74deg) rotateZ(360deg); } 100% { transform: rotateX(74deg) rotateZ(0deg); } }
        @keyframes hp-chip { 0%,100% { transform: translateZ(var(--z)) translateY(0); } 50% { transform: translateZ(var(--z)) translateY(-12px); } }
        @keyframes hp-spin { to { transform: rotate(360deg); } }

        @keyframes hp-ground {
          0% { transform: scale(.35); opacity: .9; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        @keyframes hp-ripple {
          0%,100% { transform: scaleX(.4); opacity: 0; }
          50% { transform: scaleX(1); opacity: .9; }
        }
        @keyframes hp-window {
          0%,100% { opacity: .15; }
          45% { opacity: 1; }
          55% { opacity: .5; }
          70% { opacity: 1; }
        }
        @keyframes hp-badge-shine {
          0%, 60% { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(420%) skewX(-18deg); }
        }
        @keyframes hp-bar {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(calc(100% * 3)); opacity: 0; }
        }
        @keyframes hp-shine {
          0%, 55% { transform: translateX(-150%) skewX(-18deg); }
          100% { transform: translateX(500%) skewX(-18deg); }
        }
        @keyframes hp-pulse {
          0% { transform: scale(1); opacity: .8; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes hp-eco-shine {
          0%, 60% { transform: translateX(-150%) skewX(-18deg); }
          100% { transform: translateX(560%) skewX(-18deg); }
        }

        /* ---- brand card animations ---- */
        @keyframes hp-card-in {
          0% { opacity: 0; transform: translateY(50px) rotateX(18deg) scale(.94); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg) scale(1); }
        }
        @keyframes hp-card-spark {
          0% { transform: translateY(0) scale(.5); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: .6; }
          100% { transform: translateY(-260px) scale(1.2); opacity: 0; }
        }
        @keyframes hp-card-tag {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes hp-card-bar {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(310%); }
        }
        @keyframes hp-logo-float {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(-4deg); }
        }
        @keyframes hp-logo-pulse {
          0% { transform: scale(1); opacity: .7; }
          100% { transform: scale(1.7); opacity: 0; }
        }

        .hp-rise { opacity: 0; animation: hp-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .hp-scene { opacity: 0; animation: hp-scene 1.1s cubic-bezier(.2,.7,.2,1) .25s forwards; }
        .hp-breathe { animation: hp-breathe 22s ease-in-out infinite alternate; }
        .hp-twinkle { animation: hp-twinkle 3.6s ease-in-out infinite; }
        .hp-sweep { animation: hp-sweep 9s ease-in-out 2s infinite; }

        .hp-badge-shine { animation: hp-badge-shine 5s ease-in-out infinite; }
        .hp-bar { animation: hp-bar 4.5s ease-in-out 1.5s infinite; }
        .hp-shine { animation: hp-shine 4.5s ease-in-out 2s infinite; }
        .hp-pulse { animation: hp-pulse 2.2s ease-out infinite; }
        .hp-ground { animation: hp-ground 3.2s ease-out infinite; }
        .hp-ripple { opacity: 0; animation: hp-ripple 4.2s ease-in-out infinite; }
        .hp-window { animation: hp-window 4.5s ease-in-out infinite; }

        /* ---------- ECOSYSTEM CARDS ---------- */
        .hp-eco-shine { animation: hp-eco-shine 7s ease-in-out 1s infinite; }

        /* scroll reveal (starts hidden, plays once when the card enters the screen) */
        .hp-card-reveal { opacity: 0; transform-origin: 50% 100%; }
        .hp-card-in { animation: hp-card-in .9s cubic-bezier(.2,.8,.2,1) both; }

        /* 3D tilt body: all layers inside keep their depth */
        .hp-card3d {
          --rx: 0deg; --ry: 0deg; --px: 0; --py: 0; --gx: 50%; --gy: 50%; --glare: 0;
          transform-style: preserve-3d;
          transform: rotateX(var(--rx)) rotateY(var(--ry)) translateZ(0);
          transition: transform .25s ease-out;
          will-change: transform;
        }
        .hp-card3d:hover { transform: translateY(-8px) rotateX(var(--rx)) rotateY(var(--ry)); }
        /* soft floor shadow that grows when the card lifts */
        .hp-card3d::after {
          content: ""; position: absolute; left: 8%; right: 8%; bottom: -14px; height: 18px;
          border-radius: 9999px; background: rgba(0,0,0,.45); filter: blur(14px);
          opacity: .35; transform: translateZ(-30px); transition: opacity .3s ease, transform .3s ease;
          pointer-events: none;
        }
        .hp-card3d:hover::after { opacity: .7; transform: translateZ(-30px) scale(1.05); }

        /* picture parallax: slides against the mouse and zooms slowly on hover */
        .hp-card-img {
          transform: translate3d(calc(var(--px) * -16px), calc(var(--py) * -10px), 0) scale(1.08);
          transition: transform .35s ease-out;
        }
        .hp-card3d:hover .hp-card-img {
          transform: translate3d(calc(var(--px) * -16px), calc(var(--py) * -10px), 0) scale(1.15);
        }

        /* glare following the cursor */
        .hp-card-glare {
          opacity: var(--glare);
          transition: opacity .3s ease;
          background: radial-gradient(260px circle at var(--gx) var(--gy), rgba(255,255,255,.28), rgba(255,255,255,.08) 40%, transparent 70%);
          mix-blend-mode: soft-light;
        }

        /* animated border: bright accent light running around the edge on hover */
        .hp-card-border {
          padding: 1.5px;
          opacity: 0;
          transition: opacity .35s ease;
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
        }
        .hp-card3d:hover .hp-card-border { opacity: 1; }
        .hp-card-border-spin {
          background: conic-gradient(from 0deg, transparent 0%, var(--acc) 14%, transparent 32%, transparent 55%, var(--acc) 70%, transparent 88%);
          animation: hp-spin 3.5s linear infinite;
        }

        /* content layers pushed forward = real depth when the card tilts */
        .hp-card-layer { transform: translateZ(38px); }
        .hp-card-layer-far { transform: translateZ(64px); }
        .hp-card-tag { animation: hp-card-tag 4.5s ease-in-out infinite; box-shadow: 0 10px 24px rgba(0,0,0,.28); }

        .hp-card-spark { animation: hp-card-spark linear infinite; opacity: 0; }
        .hp-card-bar { animation: hp-card-bar 4.2s ease-in-out infinite; }

        /* logo: orbit ring, pulse and gentle float */
        .hp-logo-orbit { animation: hp-spin 7s linear infinite; opacity: .75; }
        .hp-logo-pulse { animation: hp-logo-pulse 2.6s ease-out infinite; }
        .hp-logo-float { animation: hp-logo-float 4s ease-in-out infinite; }

        /* button pops out a little more on card hover */
        .hp-card-btn { transition: transform .3s ease, box-shadow .3s ease, filter .3s ease; }
        .hp-card3d:hover .hp-card-btn { transform: translateZ(16px) scale(1.04); }

        /* keep the section aligned with the header logo on big screens */
        @media (min-width: 1024px) {
          .hp-eco-wrap { padding-left: max(2.5rem, calc((100vw - 1600px) / 2 + 2.5rem)); padding-right: max(2.5rem, calc((100vw - 1600px) / 2 + 2.5rem)); max-width: none; }
        }
        /* touch screens: no hover, so keep the cards flat and calm */
        @media (hover: none) {
          .hp-card3d:hover { transform: none; }
          .hp-card3d:hover .hp-card-img { transform: scale(1.08); }
        }

        /* button: rotating gradient border */
        .hp-cta-spin {
          background: conic-gradient(from 0deg, transparent 0%, #22d3ee 18%, #3684ff 36%, #a855f7 55%, transparent 70%, transparent 100%);
          animation: hp-spin 4s linear infinite;
        }

        /* moving gradient on the highlighted headline text */
        .hp-grad {
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: hp-gradmove 7s linear infinite;
        }
        .hp-grad-1 { background-image: linear-gradient(90deg, #22d3ee, #3684ff, #a855f7, #3684ff, #22d3ee); }
        .hp-grad-2 { background-image: linear-gradient(90deg, #3684ff, #7c6cf5, #a855f7, #7c6cf5, #3684ff); }

        /* 3D tilt wrapper around the city picture */
        .hp-tilt {
          transform-style: preserve-3d;
          transform: perspective(1400px) rotateY(0deg) rotateX(0deg);
          transition: transform .35s ease-out;
          will-change: transform;
        }
        .hp-chip { transform: translateZ(var(--z)); animation: hp-chip 5s ease-in-out infinite; }

        /* glowing orbit rings around the towers */
        .hp-orbit-wrap { perspective: 1000px; transform-style: preserve-3d; }
        .hp-orbit {
          position: absolute; left: 50%; top: 50%;
          border-radius: 9999px;
          border: 1px solid rgba(120,210,255,.35);
          box-shadow: 0 0 18px rgba(54,132,255,.25), inset 0 0 18px rgba(145,69,245,.15);
        }
        .hp-orbit::after {
          content: ""; position: absolute; top: -4px; left: 50%;
          width: 8px; height: 8px; border-radius: 9999px;
          background: #9be7ff; box-shadow: 0 0 12px 4px rgba(155,231,255,.8);
        }
        .hp-orbit-1 { width: 78%; height: 78%; margin: -39% 0 0 -39%; animation: hp-orbit 18s linear infinite; }
        .hp-orbit-2 { width: 98%; height: 98%; margin: -49% 0 0 -49%; border-color: rgba(168,85,247,.35); animation: hp-orbit-rev 26s linear infinite; }

        /* Picture melts into the common background: top and bottom always, left edge on desktop.
           The whole picture stays visible and is never cropped. */
        .hp-blend {
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%);
          mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%);
        }
        @media (min-width: 1024px) {
          .hp-blend {
            -webkit-mask-image:
              linear-gradient(to right, transparent 0, #000 24%),
              linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%);
            mask-image:
              linear-gradient(to right, transparent 0, #000 24%),
              linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%);
            -webkit-mask-composite: source-in;
            mask-composite: intersect;
          }
          /* keep the text aligned with the header logo on every screen size */
          .hp-textcol { padding-left: max(2rem, calc((100vw - 1600px) / 2 + 2.5rem)); }
        }

        /* ---------- ABOUT + WHY ELITEINOVA ---------- */
        @keyframes hp-why-in {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes hp-icon-bob {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .hp-why { opacity: 0; animation: hp-why-in .8s cubic-bezier(.2,.8,.2,1) forwards; }
        .hp-why:hover { border-color: var(--acc); }
        .hp-why-icon { animation: hp-icon-bob 3.5s ease-in-out infinite; }
        .hp-about-img { transition: transform .4s ease; }
        .hp-about-pic:hover .hp-about-img { transform: translateY(-6px) scale(1.01); }

        @media (prefers-reduced-motion: reduce) {
          .hp-rise, .hp-scene { opacity: 1; animation: none; }
          .hp-card-reveal { opacity: 1; }
          .hp-card-in { animation: none; }
          .hp-breathe, .hp-twinkle, .hp-sweep, .hp-grad, .hp-chip, .hp-orbit,
          .hp-cta-spin, .hp-badge-shine, .hp-bar, .hp-shine, .hp-pulse,
          .hp-ground, .hp-ripple, .hp-window, .hp-eco-shine, .hp-card-spark,
          .hp-card-tag, .hp-card-bar, .hp-card-border-spin, .hp-logo-orbit,
          .hp-logo-pulse, .hp-logo-float, .hp-why-icon { animation: none; }
          .hp-why { opacity: 1; animation: none; }
          .hp-tilt, .hp-card3d { transition: none; }
          .hp-card3d, .hp-card3d:hover { transform: none; }
          .hp-card-glare { display: none; }
          .ab-slide-l, .ab-word, .ab-pill, .ab-flip { opacity: 1; transform: none; transition: none; animation: none; }
          .ab-flip-in { animation: none; }
          .ab-shine, .ab-bar, .ab-pulse, .ab-spin, .ab-bob, .ab-spark, .ab-orb, .ab-glow, .ab-line,
          .ab-chip, .ab-orbit, .ab-frame-spin, .ab-gold-spin, .ab-border-spin, .ab-grad, .ab-cube { animation: none; }
          .ab-tilt { transition: none; transform: none !important; }
          .ab-glare { display: none; }
        }

                /* ---------- ABOUT + WHY (3D) ---------- */
        @keyframes ab-spin { to { transform: rotate(360deg); } }
        @keyframes ab-shine { 0%,55% { transform: translateX(-150%) skewX(-18deg); } 100% { transform: translateX(560%) skewX(-18deg); } }
        @keyframes ab-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(310%); } }
        @keyframes ab-pulse { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.7); opacity: 0; } }
        @keyframes ab-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes ab-chip { 0%,100% { transform: translateZ(var(--z)) translateY(0); } 50% { transform: translateZ(var(--z)) translateY(-12px); } }
        @keyframes ab-orbit { 0% { transform: rotateX(74deg) rotateZ(0deg); } 100% { transform: rotateX(74deg) rotateZ(360deg); } }
        @keyframes ab-spark { 0% { transform: translateY(0) scale(.5); opacity: 0; } 20% { opacity: 1; } 80% { opacity: .6; } 100% { transform: translateY(-150px) scale(1.2); opacity: 0; } }
        @keyframes ab-flip { 0% { opacity: 0; transform: translateY(50px) rotateX(-28deg) scale(.94); } 100% { opacity: 1; transform: translateY(0) rotateX(0) scale(1); } }
        @keyframes ab-orb { 0%,100% { transform: translate(0,0) scale(1); opacity: .6; } 50% { transform: translate(24px,-20px) scale(1.15); opacity: 1; } }
        @keyframes ab-glow { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        @keyframes ab-gradmove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes ab-cube { 0% { transform: rotateX(-25deg) rotateY(0deg); } 100% { transform: rotateX(-25deg) rotateY(360deg); } }
        @keyframes ab-line { 0%,100% { transform: scaleX(.6); opacity: .6; } 50% { transform: scaleX(1); opacity: 1; } }

        .ab-tilt {
          --rx: 0deg; --ry: 0deg; --px: 0; --py: 0; --gx: 50%; --gy: 50%; --glare: 0;
          position: relative;
          transform-style: preserve-3d;
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform .25s ease-out;
          will-change: transform;
        }
        .ab-layer { transform: translateZ(34px); }
        .ab-parallax {
          transform: translate3d(calc(var(--px) * -14px), calc(var(--py) * -9px), 0) scale(1.06);
          transition: transform .35s ease-out;
        }
          .ab-pic-fade {
  -webkit-mask-image: linear-gradient(to right, #000 0, #000 80%, transparent 100%);
  mask-image: linear-gradient(to right, #000 0, #000 50%, transparent 100%);
}
        .ab-glare {
          opacity: var(--glare);
          transition: opacity .3s ease;
          background: radial-gradient(260px circle at var(--gx) var(--gy), rgba(255,255,255,.28), rgba(255,255,255,.08) 40%, transparent 70%);
          mix-blend-mode: soft-light;
        }
        .ab-face { transition: box-shadow .3s ease, border-color .3s ease; }
        .group:hover .ab-face { box-shadow: 0 18px 44px color-mix(in srgb, var(--acc) 35%, transparent); border-color: var(--acc); }

        .ab-border {
          padding: 1.5px; opacity: 0; transition: opacity .35s ease;
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
        }
        .group:hover .ab-border { opacity: 1; }
        .ab-border-spin {
          background: conic-gradient(from 0deg, transparent 0%, var(--acc) 14%, transparent 32%, transparent 55%, var(--acc) 70%, transparent 88%);
          animation: ab-spin 3.5s linear infinite;
        }

        .ab-shine { animation: ab-shine 6s ease-in-out 1s infinite; }
        .ab-bar { animation: ab-bar 4.2s ease-in-out infinite; }
        .ab-pulse { animation: ab-pulse 2.6s ease-out infinite; }
        .ab-spin { animation: ab-spin 8s linear infinite; }
        .ab-bob { animation: ab-bob 3.5s ease-in-out infinite; }
        .ab-spark { animation: ab-spark linear infinite; opacity: 0; }
        .ab-orb { animation: ab-orb 11s ease-in-out infinite; }
        .ab-glow { animation: ab-glow 5s ease-in-out infinite; }
        .ab-line { transform-origin: left center; animation: ab-line 4s ease-in-out infinite; }
        .ab-chip { transform: translateZ(var(--z)); animation: ab-chip 5s ease-in-out infinite; }
        .ab-corner { transform: translateZ(60px); }

        .ab-frame-spin {
          background: conic-gradient(from 0deg, transparent 0%, #22d3ee 18%, #3684ff 36%, #a855f7 55%, transparent 70%, transparent 100%);
          animation: ab-spin 5s linear infinite;
        }
        .ab-gold-spin {
          background: conic-gradient(from 0deg, transparent 0%, #f5b942 20%, #ffe9a8 38%, transparent 60%, transparent 100%);
          animation: ab-spin 4s linear infinite;
        }
        .ab-orbit-wrap { perspective: 1000px; transform-style: preserve-3d; }
        .ab-orbit {
          position: absolute; left: 50%; top: 50%; width: 104%; height: 104%; margin: -52% 0 0 -52%;
          border-radius: 9999px; border: 1px solid rgba(120,210,255,.4);
          box-shadow: 0 0 18px rgba(54,132,255,.25), inset 0 0 18px rgba(145,69,245,.15);
          animation: ab-orbit 20s linear infinite;
        }
        .ab-orbit::after {
          content: ""; position: absolute; top: -4px; left: 50%; width: 8px; height: 8px; border-radius: 9999px;
          background: #9be7ff; box-shadow: 0 0 12px 4px rgba(155,231,255,.8);
        }

        .ab-grad {
          background-image: linear-gradient(90deg, #22d3ee, #3684ff, #a855f7, #3684ff, #22d3ee);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          animation: ab-gradmove 7s linear infinite;
        }

        .ab-slide-l { opacity: 0; transform: translateX(-60px) rotateY(10deg); transition: opacity .9s cubic-bezier(.2,.8,.2,1), transform .9s cubic-bezier(.2,.8,.2,1); }
        .ab-word { opacity: 0; transform: translateY(24px); transition: opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1); }
        .ab-pill { opacity: 0; transform: translateY(20px) rotateX(-30deg); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease; }
        .ab-on .ab-slide-l { opacity: 1; transform: none; }
        .ab-on .ab-word, .ab-on.ab-word { opacity: 1; transform: none; }
        .ab-on .ab-pill { opacity: 1; transform: none; }
        .ab-pill:hover { transform: translateY(-4px) translateZ(20px) !important; box-shadow: 0 10px 24px color-mix(in srgb, var(--acc) 40%, transparent); }

        .ab-flip { opacity: 0; transform-origin: 50% 100%; }
        .ab-flip-in { animation: ab-flip .9s cubic-bezier(.2,.8,.2,1) both; }

        .ab-cube-scene { width: 70px; height: 70px; perspective: 600px; opacity: .55; }
        .ab-cube { position: relative; width: 70px; height: 70px; transform-style: preserve-3d; animation: ab-cube 22s linear infinite; }
        .ab-cube-face { position: absolute; inset: 0; border: 1px solid rgba(120,210,255,.45); background: rgba(54,132,255,.05); }
        .ab-cube-f { transform: translateZ(35px); }
        .ab-cube-b { transform: rotateY(180deg) translateZ(35px); }
        .ab-cube-l { transform: rotateY(-90deg) translateZ(35px); }
        .ab-cube-r { transform: rotateY(90deg) translateZ(35px); }
        .ab-cube-t { transform: rotateX(90deg) translateZ(35px); }
        .ab-cube-u { transform: rotateX(-90deg) translateZ(35px); }

        @media (hover: none) {
          .ab-tilt { transform: none !important; }
        }

   /* ---------- OUR BRAND UNIVERSE ---------- */
@keyframes bu-reveal { from { opacity: 0; transform: translateY(60px) rotateX(14deg) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes bu-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes bu-cube { 0%,100% { transform: translateY(0) rotate(-14deg); } 50% { transform: translateY(-14px) rotate(10deg); } }
@keyframes bu-ring { from { transform: rotateX(72deg) rotateZ(0deg); } to { transform: rotateX(72deg) rotateZ(360deg); } }
@keyframes bu-sheen { 0%,55% { transform: translateX(-160%) skewX(-20deg); } 100% { transform: translateX(560%) skewX(-20deg); } }
@keyframes bu-glow { 0%,100% { opacity: .35; transform: scale(.95); } 50% { opacity: .8; transform: scale(1.08); } }
@keyframes bu-line { 0% { transform: translateX(-110%); } 100% { transform: translateX(310%); } }

.bu-reveal { opacity: 0; transform-origin: 50% 100%; }
.bu-in { animation: bu-reveal .9s cubic-bezier(.2,.8,.2,1) both; }
.bu-float { animation: bu-float 6s ease-in-out infinite; }
.bu-cube { animation: bu-cube 7s ease-in-out infinite; }
.bu-glow { animation: bu-glow 5s ease-in-out infinite; }
.bu-sheen { display: none; }
.bu-line { animation: bu-line 4.2s ease-in-out infinite; }
.bu-ring { animation: bu-ring 8s linear infinite; }
.bu-ring::after {
  content: ""; position: absolute; top: -4px; left: 50%; width: 8px; height: 8px; border-radius: 9999px;
  background: #9be7ff; box-shadow: 0 0 12px 4px rgba(155,231,255,.8);
}

/* glass panel */
.bu-panel {
  box-shadow: 0 25px 70px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.12);
  backdrop-filter: blur(14px);
  transition: box-shadow .4s ease, border-color .4s ease;
}
.bu-panel::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(120deg, rgba(255,255,255,.10), transparent 35%);
}
.group:hover .bu-panel {
  box-shadow: 0 25px 70px rgba(0,0,0,.4), 0 0 50px color-mix(in srgb, var(--acc) 30%, transparent), inset 0 1px 0 rgba(255,255,255,.18);
}

/* slanted neon image frame (3D) */
.bu-frame {
  border-radius: 30px; overflow: hidden;
  border: 2px solid color-mix(in srgb, var(--acc) 75%, transparent);
  box-shadow:
    0 0 0 5px color-mix(in srgb, var(--acc) 10%, transparent),
    0 0 38px color-mix(in srgb, var(--acc) 45%, transparent),
    18px 26px 50px rgba(0,0,0,.5);
  transition: transform .6s cubic-bezier(.2,.8,.2,1);
}
@media (min-width: 1024px) {
  .bu-frame-l { transform: perspective(1400px) rotateY(10deg) rotateX(2deg); }
  .bu-frame-r { transform: perspective(1400px) rotateY(-10deg) rotateX(2deg); }
  .group:hover .bu-frame-l, .group:hover .bu-frame-r { transform: perspective(1400px) rotateY(0deg) rotateX(0deg); }
}
.bu-img {
  transform: translate3d(calc(var(--px) * -12px), calc(var(--py) * -8px), 0) scale(1.08);
  transition: transform .45s ease-out;
}
.group:hover .bu-img { transform: translate3d(calc(var(--px) * -12px), calc(var(--py) * -8px), 0) scale(1.14); }

.bu-btn { transition: transform .35s ease, filter .35s ease; }
.bu-btn:hover { transform: translateY(-3px); filter: brightness(1.2); }

@media (prefers-reduced-motion: reduce) {
  .bu-reveal { opacity: 1; }
  .bu-in, .bu-float, .bu-cube, .bu-glow, .bu-sheen, .bu-line, .bu-ring { animation: none !important; }
  .bu-frame, .bu-img, .bu-btn { transition: none !important; }
}

@keyframes bu-badge-rot {
  0%,100% { transform: rotateX(8deg) rotateY(-30deg); }
  50% { transform: rotateX(8deg) rotateY(30deg); }
}
@keyframes bu-badge-float {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
.bu-badge-rot { animation: bu-badge-rot 5s ease-in-out infinite; }
.bu-badge-float { animation: bu-badge-float 6s ease-in-out infinite; }

/* ---- Brand Universe extras ---- */
@keyframes bu-scan { 0% { top: -20%; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { top: 110%; opacity: 0; } }
@keyframes bu-spin-y { to { transform: rotateY(360deg); } }
@keyframes bu-heartbeat { 0%,100% { transform: scale(1); } 15% { transform: scale(1.15); } 30% { transform: scale(1); } 45% { transform: scale(1.1); } }
@keyframes bu-point-in { 0% { opacity: 0; transform: translateY(14px) rotateX(-70deg); } 100% { opacity: 1; transform: none; } }
@keyframes bu-conn { 0% { top: 0; opacity: 0; } 20% { opacity: 1; } 80% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
@keyframes bu-drift { 0%,100% { transform: translate3d(0,0,0) rotate(12deg); } 50% { transform: translate3d(14px,-22px,0) rotate(60deg); } }

.bu-scan { animation: bu-scan 5s ease-in-out 1s infinite; }
.bu-spin-y { animation: bu-spin-y 6s linear infinite; transform-style: preserve-3d; }
.bu-heartbeat { animation: bu-heartbeat 2.4s ease-in-out infinite; }
.bu-point { opacity: 0; transition: transform .3s ease; }
.bu-point-in { animation: bu-point-in .7s cubic-bezier(.2,.8,.2,1) both; }
.bu-point:hover { transform: translateY(-3px) translateZ(10px); }
.bu-conn { animation: bu-conn 2.8s ease-in-out infinite; }
.bu-drift { animation: bu-drift 12s ease-in-out infinite; }
.bu-ring-wrap { transform-style: preserve-3d; }

@media (prefers-reduced-motion: reduce) {
  .bu-scan, .bu-spin-y, .bu-heartbeat, .bu-conn, .bu-drift { animation: none !important; }
  .bu-point { opacity: 1; }
  .bu-point-in { animation: none; }
}

/* page never scrolls sideways */
.hp-root { overflow-x: hidden; }
@supports (overflow: clip) { .hp-root { overflow-x: clip; } }

/* tablet: the 3rd brand card sits centered instead of alone on the left */
@media (min-width: 768px) and (max-width: 1279px) {
  #ecosystem .grid > *:last-child:nth-child(odd) {
    grid-column: 1 / -1; justify-self: center; width: calc(50% - 0.75rem);
  }
}

/* ---------- FEATURES SECTION ---------- */
@keyframes fx-bar { 0%,100% { transform: scaleX(.35); } 50% { transform: scaleX(1); } }
@keyframes fx-blink { 0%,100% { opacity: .25; } 50% { opacity: 1; } }
@keyframes fx-float { 0%,100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-6px) rotate(6deg); } }
@keyframes fx-grow { 0%,100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
@keyframes fx-streak { 0% { transform: translateX(-120%); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateX(160%); opacity: 0; } }

.fx-bar { transform-origin: left center; animation: fx-bar 2.6s ease-in-out infinite; }
.fx-blink { animation: fx-blink 2.4s ease-in-out infinite; }
.fx-float { animation: fx-float 4s ease-in-out infinite; }
.fx-grow { animation: fx-grow 2.4s ease-in-out infinite; }
.fx-streak { animation: fx-streak 1.8s ease-in infinite; }

@media (prefers-reduced-motion: reduce) {
  .fx-bar, .fx-blink, .fx-float, .fx-grow, .fx-streak { animation: none !important; }
}

.fx-lift { transition: transform .25s ease-out, translate .3s ease; }
.fx-lift:hover { translate: 0 -8px; }

@media (hover: none) {
    .fx-lift:hover { translate: none; }
}

/* ---------- PRODUCT CATEGORIES (flip cards) ---------- */
.pc-tilt {
  --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 50%;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform .25s ease-out;
  will-change: transform;
}
.pc-flip {
  position: absolute; inset: 0; cursor: pointer; outline: none; border-radius: 26px;
  transform-style: preserve-3d;
  transition: transform .85s cubic-bezier(.2,.8,.2,1);
}
.pc-flip:focus-visible { box-shadow: 0 0 0 3px var(--acc); }
.pc-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.pc-back { transform: rotateY(180deg); }

/* flip on hover (mouse) or when tapped / Enter pressed */
@media (hover: hover) {
  .pc-tilt:hover .pc-flip { transform: rotateY(180deg); }
  .pc-tilt:hover .pc-flip.pc-flipped { transform: rotateY(0deg); }
}
.pc-flip.pc-flipped { transform: rotateY(180deg); }

.pc-img { transform: scale(1); transition: transform .8s ease-out; }
.pc-tilt:hover .pc-img { transform: scale(1.03); }

/* Web Applications carousel: use the full screen width */
#web-applications .hp-eco-wrap { max-width: none; padding-left: 0; padding-right: 0; }

.pc-glare {
  opacity: 0; transition: opacity .3s ease; transform: translateZ(1px);
  background: radial-gradient(240px circle at var(--gx) var(--gy), rgba(255,255,255,.22), transparent 70%);
  mix-blend-mode: soft-light;
}
.pc-tilt:hover .pc-glare { opacity: 1; }

@media (hover: none) { .pc-tilt { transform: none !important; } }
@media (prefers-reduced-motion: reduce) {
  .pc-flip, .pc-img, .pc-tilt { transition: none !important; }
}
  
      `}</style>
    </div>
  );
};

export default HomePage;