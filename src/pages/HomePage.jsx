import React, { useRef, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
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

// ===== ECOSYSTEM CARD LOGOS / IMAGES (put these files in src/assets/ecosystem/) =====
// TODO: uncomment these when the images are ready, then set logo/image in `brands` below
// import TECH_LOGO from "../assets/ecosystem/tech-logo.png";
// import MATRI_LOGO from "../assets/ecosystem/matrimony-logo.png";
// import PROP_LOGO from "../assets/ecosystem/properties-logo.png";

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
  { label: "Mobile Apps", pos: "right-[4%] top-[8%]", z: 90, d: "1.2s" },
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
    logo: null, // TECH_LOGO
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
    logo: null, // MATRI_LOGO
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
    logo: null, // PROP_LOGO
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
        className="hp-card3d group relative flex min-h-[230px] rounded-2xl"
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
        <div className="hp-card-layer relative z-10 flex w-[54%] flex-col justify-between p-4 sm:p-5">
          {/* logo + heading */}
          <div className="flex items-center gap-3">
            <div className="hp-logo-wrap relative h-11 w-11 shrink-0">
              {b.logo ? (
                <img
                  src={b.logo}
                  alt={`${b.title} ${b.sub} logo`}
                  draggable="false"
                  className="hp-logo-float relative h-11 w-11 object-contain"
                />
              ) : (
                /* temporary logo placeholder until the real logo is added */
                <span className="hp-logo-float relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] text-lg font-extrabold text-white shadow-[0_0_14px_rgba(54,132,255,0.5)]">
                  E
                </span>
              )}
            </div>
            <div className="leading-tight">
              <div className={`text-lg font-bold ${b.titleCls}`}>{b.title}</div>
              <div className={`text-sm font-semibold ${b.subCls}`}>{b.sub}</div>
            </div>
          </div>

          {/* bottom text */}
          <p className={`mt-4 max-w-[210px] text-[14px] font-medium leading-snug ${b.textCls}`}>
            {b.text}
          </p>

          {/* button */}
          <NavLink
            to="#"
            onClick={(e) => {
              e.preventDefault();
              window.open(b.href, "_blank", "noopener,noreferrer");
            }}
            className={`hp-card-btn relative mt-4 inline-flex w-fit items-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-[13px] font-semibold transition-all duration-300 active:scale-95 ${
              b.fancyBtn ? "py-1 pl-5 pr-1" : "px-5 py-2"
            } ${b.btnCls}`}
          >
            {/* shine sweeping across (fancy button only) */}
            {b.fancyBtn && (
              <span className="hp-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            )}

            <span className="relative">{b.button}</span>

            {b.fancyBtn ? (
              <span
                className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110 ${b.arrowCls}`}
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
    <div className="text-white">
      {/* ===================== HERO BANNER ===================== */}
      <section
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative overflow-hidden"
      >
        <div className="grid items-center lg:min-h-[500px] lg:grid-cols-[44%_56%]">
          {/* ---------- LEFT: TEXT ---------- */}
          <div className="hp-textcol relative z-10 px-5 py-8 lg:py-6 lg:pr-0">
            <div className="max-w-2xl">
              {/* small badge */}
              <div
                className="hp-rise relative mb-6 inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur"
                style={{ animationDelay: "0s" }}
              >
                {/* shimmer across the badge */}
                <span className="hp-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                </span>
                <span className="relative">Technology · Connections · Property</span>
              </div>

              <h2
                className="hp-rise text-[38px] font-semibold leading-[1.12] tracking-tight sm:text-5xl xl:text-[56px]"
                style={{ animationDelay: "0.1s" }}
              >
                <span className="block">
                  Building <span className="font-bold">Digital</span>
                </span>
                <span className="block font-bold">Experiences.</span>
                <span className="hp-grad hp-grad-1 block">Creating Real-World</span>
                <span className="hp-grad hp-grad-2 block">Opportunities.</span>
              </h2>

              <p
                className="hp-rise relative mt-7 max-w-xl border-l-2 border-cyan-400/50 pl-4 text-[15px] leading-relaxed text-slate-300 sm:text-base"
                style={{ animationDelay: "0.3s" }}
              >
                {/* light travelling down the quote line */}
                <span className="hp-bar pointer-events-none absolute -left-[2px] top-0 h-6 w-[2px] rounded-full bg-gradient-to-b from-transparent via-cyan-200 to-transparent shadow-[0_0_10px_2px_rgba(103,232,249,0.7)]" />
                Eliteinova brings technology, meaningful connections and
                property opportunities together through innovative digital
                platforms.
              </p>

              <div
                className="hp-rise hp-btnrow mt-5 flex flex-wrap items-center gap-4"
                style={{ animationDelay: "0.5s" }}
              >
                {/* Primary button: rotating gradient border + arrow circle */}
                <a
                  href="#ecosystem"
                  className="hp-cta group relative inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(54,132,255,0.45)] active:translate-y-0 active:scale-95"
                >
                  {/* rotating gradient border */}
                  <span className="hp-cta-spin absolute -inset-[150%]" />

                  {/* inner dark glass pill */}
                  <span className="relative flex min-w-[290px] items-center justify-between gap-8 overflow-hidden rounded-full bg-[#0a1a38] py-1 pl-9 pr-1 text-sm font-bold text-white transition-colors duration-300 group-hover:bg-[#0d2147]">
                    {/* periodic shine across the button */}
                    {/* <span className="hp-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" /> */}
                    <span className="relative transition-colors duration-300 group-hover:text-cyan-200">
                      Explore Our Ecosystem
                    </span>
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_16px_rgba(54,132,255,0.6)] transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110">
                      {/* pulse ring around the arrow */}
                      <span className="hp-pulse absolute inset-0 rounded-full border border-cyan-300/70" />
                      <svg className="relative h-4 w-4" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M4 10H16M10 4L16 10L10 16"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT: CITY IMAGE with 3D tilt ---------- */}
          <div className="hp-scene relative lg:-ml-6 lg:-mt-10 lg:-mb-6">
            <div ref={tiltRef} className="hp-tilt relative">
              {/* rotating 3D orbit rings */}
              <div className="hp-orbit-wrap pointer-events-none absolute inset-0 hidden sm:block">
                <div className="hp-orbit hp-orbit-1" />
                <div className="hp-orbit hp-orbit-2" />
              </div>

              {/* the picture (melts into the background) */}
              <div className="hp-blend relative overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Eliteinova city skyline at dusk"
                  className="hp-breathe block h-auto w-full"
                  draggable="false"
                />

                {/* slow light sweep across the glass towers */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="hp-sweep absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>

                {/* pulse rings on the ground around the main building */}
                <div className="pointer-events-none absolute left-[50%] top-[70%] h-[8%] w-[44%] -translate-x-1/2">
                  <span className="hp-ground absolute inset-0 rounded-[50%] border border-cyan-300/60" />
                  <span
                    className="hp-ground absolute inset-0 rounded-[50%] border border-purple-300/50"
                    style={{ animationDelay: "1.6s" }}
                  />
                </div>

                {/* water ripples */}
                {ripples.map((r, i) => (
                  <span
                    key={i}
                    className="hp-ripple pointer-events-none absolute h-px rounded-full bg-gradient-to-r from-transparent via-amber-200/80 to-transparent"
                    style={{ left: r.l, top: r.t, width: r.w, animationDelay: r.d }}
                  />
                ))}

                {/* twinkling lights */}
                {twinkles.map((s, i) => (
                  <span
                    key={i}
                    className="hp-twinkle absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgba(155,231,255,0.8)]"
                    style={{ left: s.l, top: s.t, animationDelay: s.d }}
                  />
                ))}

                {/* warm window flicker */}
                {windows.map((w, i) => (
                  <span
                    key={i}
                    className="hp-window absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_8px_2px_rgba(253,224,71,0.7)]"
                    style={{ left: w.l, top: w.t, animationDelay: w.d }}
                  />
                ))}
              </div>

              {/* floating glass chips, pushed forward in 3D */}
              {chips.map((c, i) => (
                <div
                  key={i}
                  className={`hp-chip pointer-events-none absolute hidden items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md md:flex ${c.pos}`}
                  style={{ "--z": `${c.z}px`, animationDelay: c.d }}
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-300 to-purple-400 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BRAND ECOSYSTEM ===================== */}
      <section id="ecosystem" className="relative py-14 lg:py-16">
        <div className="hp-eco-wrap mx-auto max-w-[1600px] px-5 lg:px-10">
          {/* heading */}
          <div className="mb-10 text-center">
            <div className="mb-3 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/60 sm:w-20" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                Our Brand Ecosystem
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/60 sm:w-20" />
            </div>
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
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

           {/* ===================== ABOUT ELITEINOVA ===================== */}
      <section className="relative overflow-hidden pb-16 pt-6 lg:pb-24">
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
            className={`grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] ${aboutShown ? "ab-on" : ""}`}
          >
           {/* picture */}
<div className="ab-slide-l relative" style={{ perspective: "1300px" }}>
  <Tilt maxX={6} maxY={8} className="relative">
    {/* image: rounded, right edge melts into the background */}
    <div className="ab-pic-fade relative overflow-hidden rounded-[28px]">
      <img
        src={ABOUT_IMG}
        alt="Eliteinova office building"
        draggable="false"
        className="ab-parallax block h-auto w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
      </div>
      <div className="ab-glare pointer-events-none absolute inset-0" />
    </div>

    
  </Tilt>
</div>

            {/* text */}
            <div className="lg:pl-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                  About Eliteinova
                </span>
                <span className="ab-line h-px w-12 bg-gradient-to-r from-cyan-300/70 to-transparent" />
              </div>

              <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-[44px]">
                <span className="ab-word block" style={{ transitionDelay: "0.15s" }}>One Vision.</span>
                <span className="ab-word block" style={{ transitionDelay: "0.3s" }}>
                  Multiple <span className="ab-grad">Possibilities.</span>
                </span>
              </h3>

              <p className="ab-word mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300" style={{ transitionDelay: "0.45s" }}>
                Eliteinova Pvt Tech Ltd is a forward-thinking company focused on
                technology, meaningful connections and property solutions.
                Through our digital platforms, we aim to create innovative
                experiences and opportunities for people.
              </p>

              <div className="mt-6 flex flex-wrap gap-3" style={{ perspective: "800px" }}>
                {pills.map((p, i) => (
                  <div
                    key={p.t}
                    className="ab-pill flex items-center gap-2 rounded-xl border bg-white/5 px-3.5 py-2 text-[12px] font-semibold text-white backdrop-blur"
                    style={{ borderColor: `${p.c}55`, "--acc": p.c, transitionDelay: `${0.55 + i * 0.12}s` }}
                  >
                    <span className="h-4 w-4" style={{ color: p.c, filter: `drop-shadow(0 0 5px ${p.c})` }}>
                      {p.icon}
                    </span>
                    {p.t}
                  </div>
                ))}
              </div>

              <NavLink
                to="/about"
                className="ab-word group relative mt-8 inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(245,185,66,0.4)] active:scale-95"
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
              </NavLink>
            </div>
          </div>

          {/* ---- WHY ELITEINOVA ---- */}
          <div className="mt-20" ref={whyRef}>
            <div className={`ab-word mb-9 flex items-center justify-center gap-4 ${whyShown ? "ab-on" : ""}`}>
              <span className="ab-line h-px w-16 bg-gradient-to-r from-transparent to-blue-400/70 sm:w-28" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200">Why Eliteinova</span>
              <span className="ab-line h-px w-16 bg-gradient-to-l from-transparent to-amber-400/70 sm:w-28" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {whyCards.map((c, i) => (
                <WhyCard key={c.title} c={c} i={i} shown={whyShown} />
              ))}
            </div>
          </div>

          {/* ---- STATS BAR ---- */}
          <div ref={statRef} className="mt-10" style={{ perspective: "1200px" }}>
            <Tilt maxX={4} maxY={5}>
              <div
                className={`ab-flip relative overflow-hidden rounded-2xl border border-cyan-300/25 bg-gradient-to-r from-[#0a2250]/75 via-[#0c2a5e]/65 to-[#0a2250]/75 px-4 py-3 shadow-[0_0_40px_rgba(54,132,255,0.18)] backdrop-blur ${statShown ? "ab-flip-in" : ""}`}
              >
                
                <span className="ab-bar pointer-events-none absolute inset-x-0 top-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

                <div className="relative grid grid-cols-2 gap-y-4 lg:grid-cols-4">
                  {stats.map((s, i) => (
                    <div
                      key={s.small}
                      className={`ab-layer flex flex-col items-center text-center ${i !== 0 ? "lg:border-l lg:border-white/15" : ""}`}
                    >
                      <div className="relative mb-1 flex h-9 w-9 items-center justify-center">
                        <span className="ab-pulse absolute inset-0 rounded-full border" style={{ borderColor: s.color }} />
                        <div className="ab-bob h-5 w-5" style={{ color: s.color, filter: `drop-shadow(0 0 6px ${s.color})` }}>
                          {s.icon}
                        </div>
                      </div>
                      <div className="text-xl font-bold text-white sm:text-[24px]" style={{ textShadow: `0 0 18px ${s.color}66` }}>
                        {s.text ? s.text : <CountUp to={s.num} suffix={s.suffix} run={statShown} />}
                      </div>
                      <div className="mt-0.5 text-[12px] font-medium text-slate-300">{s.small}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt>
          </div>
        </div>
      </section>

      
{/* ===================== COMPACT CTA BANNER ===================== */}
<section className="relative px-5 pb-8 lg:px-10 -mt-10">
  <div
    className="hp-eco-wrap mx-auto max-w-[1600px]"
    style={{ perspective: "1200px" }}
  >
    <Tilt
      maxX={4}
      maxY={5}
      style={{ "--acc": "#22d3ee" }}
      className="group"
    >
      {/* Glass banner */}
      <div className="cta-glass relative overflow-hidden rounded-3xl border border-white/20 px-5 py-7 text-center sm:px-10 sm:py-8 lg:py-9">

        {/* Background glow effects */}
        <span className="ab-orb pointer-events-none absolute -left-10 top-4 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />

        <span
          className="ab-orb pointer-events-none absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-purple-500/20 blur-3xl"
          style={{ animationDelay: "2s" }}
        />

        {/* 3D orbit effect */}
        <div className="ab-orbit-wrap pointer-events-none absolute inset-0 hidden sm:block">
          <div className="ab-orbit" />
        </div>

        {/* Floating sparkles */}
        {whySparks.map((s, k) => (
          <span
            key={k}
            className="ab-spark pointer-events-none absolute bottom-0 rounded-full"
            style={{
              left: s.l,
              width: s.s,
              height: s.s,
              background: "#22d3ee",
              boxShadow: "0 0 8px 2px #22d3ee",
              animationDuration: s.dur,
              animationDelay: s.d,
            }}
          />
        ))}

        {/* Light sweep and cursor glare */}
       

        <div className="ab-glare pointer-events-none absolute inset-0" />

        {/* Top glowing line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden">
          <span className="ab-bar absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        </div>

        {/* Center content */}
        <div className="ab-layer relative mx-auto max-w-2xl">

          {/* Let's Connect badge */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
            Let&apos;s Connect
          </div>

          {/* Heading */}
          <h3 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Let&apos;s Build the{" "}
            <span className="ab-grad">Future</span> Together.
          </h3>

          {/* Description */}
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-300 sm:text-sm">
            Explore our digital platforms and discover what Eliteinova can create for you.
          </p>

          {/* Connect button */}
          <NavLink
            to="/contact"
            className="cta-btn group/btn relative mt-5 inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#3684ff] to-[#9145f5] py-1 pl-5 pr-1 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(54,132,255,0.55)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(54,132,255,0.7)] active:scale-95"
          >
            <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            <span className="relative">
              Connect With Us
            </span>

            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-500 group-hover/btn:-rotate-45 group-hover/btn:scale-110">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10H16M10 4L16 10L10 16"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </NavLink>

        </div>
      </div>

      {/* Animated gradient border */}
      <div className="ab-border pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <span className="ab-border-spin absolute -inset-[60%]" />
      </div>

    </Tilt>
  </div>
</section>


      {/* ===================== FOOTER ===================== */}
      <footer className="relative border-t border-white/10 px-5 pb-6 pt-10 lg:px-10 bg-slate-900/40 backdrop-blur">
        <div className="hp-eco-wrap mx-auto max-w-[1600px]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr]">
            {/* brand */}
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] text-lg font-extrabold">E</span>
                <div className="leading-tight">
                  <div className="text-base font-bold">Eliteinova</div>
                  <div className="text-xs text-slate-300">Tech Pvt Ltd</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-400">Innovating Today, Enriching Tomorrow.</p>
            </div>

            {/* quick links */}
            <div>
              <div className="mb-3 text-sm font-semibold">Quick Links</div>
              <ul className="space-y-2 text-xs text-slate-300">
                {[["Home", "/"], ["About", "/about"], ["Careers", "/careers"], ["Contact", "/contact"]].map(([t, to]) => (
                  <li key={t}>
                    <NavLink to={to} className="transition hover:text-cyan-300">{t}</NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* our brands */}
            <div>
              <div className="mb-3 text-sm font-semibold">Our Brands</div>
              <ul className="space-y-2.5 text-xs font-semibold text-slate-200">
                {[
                  ["Eliteinova Tech Pvt Ltd", "https://www.eliteinovatechpvtltd.in/", "#22d3ee"],
                  ["Eliteinova Matrimony", "https://eliteinovamatrimony.in/", "#f43f5e"],
                  ["Eliteinova Properties Hub", "https://eliteinovapropertieshub.in/", "#fb923c"],
                ].map(([t, href, c]) => (
                  <li key={t}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-cyan-300">
                      <span className="flex h-5 w-5 items-center justify-center rounded text-[11px] font-extrabold" style={{ color: c, border: `1px solid ${c}66` }}>E</span>
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* get in touch */}
            <div>
              <div className="mb-3 text-sm font-semibold">Get in Touch</div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  info@eliteinova.com
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  Chennai, India
                </li>
              </ul>
              <div className="mt-3 flex gap-2">
                {["in", "yt", "x", "ig"].map((s) => (
                  <a key={s} href="#" className="flex h-7 w-7 items-center justify-center rounded-md border border-white/20 text-[10px] font-bold uppercase text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300">
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-slate-400 sm:flex-row">
            <span>© 2026 Eliteinova Tech Pvt Ltd All rights reserved.</span>
            <span>
              <NavLink to="/privacy" className="hover:text-cyan-300">Privacy Policy</NavLink>
              <span className="mx-2">|</span>
              <NavLink to="/terms" className="hover:text-cyan-300">Terms of Service</NavLink>
            </span>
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
      `}</style>
    </div>
  );
};

export default HomePage;