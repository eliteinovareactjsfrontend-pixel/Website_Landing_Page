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

// ===== ECOSYSTEM CARD LOGOS / IMAGES (put these files in src/assets/ecosystem/) =====
// TODO: uncomment these when the images are ready, then set logo/image in `brands` below
// import TECH_LOGO from "../assets/ecosystem/tech-logo.png";
// import MATRI_LOGO from "../assets/ecosystem/matrimony-logo.png";
// import PROP_LOGO from "../assets/ecosystem/properties-logo.png";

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

// Small shapes drifting in the background
const shapes = [
  { l: "46%", t: "10%", s: 14, type: "ring", dur: "16s", d: "0s" },
  { l: "8%", t: "70%", s: 10, type: "plus", dur: "20s", d: "2s" },
  { l: "40%", t: "82%", s: 12, type: "ring", dur: "18s", d: "4s" },
  { l: "94%", t: "30%", s: 10, type: "plus", dur: "22s", d: "1s" },
  { l: "27%", t: "8%", s: 9, type: "diamond", dur: "17s", d: "3s" },
  { l: "88%", t: "82%", s: 11, type: "diamond", dur: "19s", d: "5s" },
];

// Floating particles rising through the banner
const particles = [
  { l: "6%", s: 4, dur: "14s", d: "0s" },
  { l: "14%", s: 3, dur: "18s", d: "3s" },
  { l: "23%", s: 5, dur: "16s", d: "6s" },
  { l: "34%", s: 3, dur: "20s", d: "1s" },
  { l: "45%", s: 4, dur: "15s", d: "8s" },
  { l: "55%", s: 3, dur: "19s", d: "4s" },
  { l: "64%", s: 5, dur: "17s", d: "10s" },
  { l: "72%", s: 3, dur: "21s", d: "2s" },
  { l: "81%", s: 4, dur: "15s", d: "7s" },
  { l: "90%", s: 3, dur: "18s", d: "5s" },
  { l: "96%", s: 4, dur: "16s", d: "9s" },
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
//  tags      : two floating 3D glass tags shown on the picture side
//  tagCls    : colours of those tags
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
    sub: "Properties",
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

          {/* periodic light sweep over the card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="hp-eco-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>

          {/* glare that follows the cursor */}
          <div className="hp-card-glare pointer-events-none absolute inset-0" />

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
  const sectionRef = useRef(null);

  // Mouse movement -> 3D tilt of the city picture + cursor spotlight
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (tiltRef.current) {
      tiltRef.current.style.transform = `perspective(1400px) rotateY(${(x * 9).toFixed(
        2
      )}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
    }
    if (sectionRef.current) {
      sectionRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
      sectionRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
      sectionRef.current.style.setProperty("--spot", "1");
    }
  };

  const handleLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform =
        "perspective(1400px) rotateY(0deg) rotateX(0deg)";
    }
    if (sectionRef.current) {
      sectionRef.current.style.setProperty("--spot", "0");
    }
  };

  return (
    <div className="bg-[#0c1e3f] text-white">
      {/* ===================== HERO BANNER ===================== */}
      <section
        ref={sectionRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative isolate overflow-hidden bg-[#0c1e3f]"
      >
        {/* ---------- BACKGROUND LAYERS ---------- */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* soft glows (kept light so the base colour stays #0c1e3f) */}
          <div className="hp-drift-a absolute -left-24 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[110px]" />
          <div className="hp-drift-b absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />

          {/* cursor spotlight */}
          <div className="hp-spotlight absolute inset-0" />

          {/* fine grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              WebkitMaskImage:
                "radial-gradient(ellipse at 60% 50%, black 20%, transparent 70%)",
              maskImage:
                "radial-gradient(ellipse at 60% 50%, black 20%, transparent 70%)",
            }}
          />

          {/* horizontal scan beam moving down the grid */}
          <div className="hp-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-cyan-300/[0.06] to-transparent" />

          {/* drifting shapes */}
          {shapes.map((s, i) => (
            <span
              key={i}
              className={`hp-shape hp-shape-${s.type} absolute`}
              style={{
                left: s.l,
                top: s.t,
                width: s.s,
                height: s.s,
                animationDuration: s.dur,
                animationDelay: s.d,
              }}
            />
          ))}

          {/* rising particles */}
          {particles.map((p, i) => (
            <span
              key={i}
              className="hp-particle absolute bottom-0 rounded-full bg-cyan-300/70"
              style={{
                left: p.l,
                width: p.s,
                height: p.s,
                animationDuration: p.dur,
                animationDelay: p.d,
              }}
            />
          ))}

          {/* glowing line that runs along the bottom edge */}
          <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-white/5">
            <div className="hp-edge absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
          </div>
        </div>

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
                    <span className="hp-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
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

              {/* the picture (melts into the banner) */}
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
      <section
        id="ecosystem"
        className="relative isolate overflow-hidden bg-[#0c1e3f] py-14 lg:py-16"
      >
        {/* soft background glow + faint grid (same theme as banner) */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-[70%] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 30%, black 10%, transparent 70%)",
              maskImage:
                "radial-gradient(ellipse at 50% 30%, black 10%, transparent 70%)",
            }}
          />
        </div>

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

      {/* ===================== STYLES ===================== */}
      <style>{`
        @keyframes hp-rise { 0% { opacity: 0; transform: translateY(26px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes hp-scene { 0% { opacity: 0; transform: translateX(50px); } 100% { opacity: 1; transform: translateX(0); } }
        @keyframes hp-breathe { 0% { transform: scale(1); } 100% { transform: scale(1.035); } }
        @keyframes hp-drift-a { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(80px,20px) scale(1.2); } }
        @keyframes hp-drift-b { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-90px,-16px) scale(1.15); } }
        @keyframes hp-twinkle { 0%,100% { opacity: 0; transform: scale(.4); } 50% { opacity: 1; transform: scale(1.3); } }
        @keyframes hp-sweep { 0% { transform: translateX(-120%) skewX(-18deg); } 100% { transform: translateX(420%) skewX(-18deg); } }
        @keyframes hp-gradmove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes hp-particle { 0% { transform: translateY(0) scale(.6); opacity: 0; } 15% { opacity: .9; } 85% { opacity: .5; } 100% { transform: translateY(-640px) scale(1.2); opacity: 0; } }
        @keyframes hp-orbit { 0% { transform: rotateX(74deg) rotateZ(0deg); } 100% { transform: rotateX(74deg) rotateZ(360deg); } }
        @keyframes hp-orbit-rev { 0% { transform: rotateX(74deg) rotateZ(360deg); } 100% { transform: rotateX(74deg) rotateZ(0deg); } }
        @keyframes hp-chip { 0%,100% { transform: translateZ(var(--z)) translateY(0); } 50% { transform: translateZ(var(--z)) translateY(-12px); } }
        @keyframes hp-spin { to { transform: rotate(360deg); } }

        @keyframes hp-shoot {
          0% { transform: translate(0,0) rotate(-24deg); opacity: 0; }
          4% { opacity: 1; }
          14% { transform: translate(-320px,143px) rotate(-24deg); opacity: 0; }
          100% { transform: translate(-320px,143px) rotate(-24deg); opacity: 0; }
        }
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
        @keyframes hp-dash { to { stroke-dashoffset: -28; } }
        @keyframes hp-node {
          0% { transform: scale(1); opacity: .9; }
          100% { transform: scale(3.2); opacity: 0; }
        }
        @keyframes hp-scan {
          0% { transform: translateY(-120%); }
          100% { transform: translateY(520%); }
        }
        @keyframes hp-edge {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @keyframes hp-shape {
          0% { transform: translateY(0) rotate(0deg); opacity: .15; }
          50% { transform: translateY(-26px) rotate(180deg); opacity: .55; }
          100% { transform: translateY(0) rotate(360deg); opacity: .15; }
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

        /* ---- new: brand card animations ---- */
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
        .hp-drift-a { animation: hp-drift-a 16s ease-in-out infinite; }
        .hp-drift-b { animation: hp-drift-b 19s ease-in-out infinite; }
        .hp-twinkle { animation: hp-twinkle 3.6s ease-in-out infinite; }
        .hp-sweep { animation: hp-sweep 9s ease-in-out 2s infinite; }
        .hp-particle { animation: hp-particle linear infinite; }

        .hp-spotlight {
          opacity: var(--spot, 0);
          transition: opacity .4s ease;
          background: radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(54,132,255,.16), rgba(145,69,245,.06) 45%, transparent 70%);
        }
        .hp-scan { animation: hp-scan 9s linear infinite; }
        .hp-edge { animation: hp-edge 6s ease-in-out infinite; }
        .hp-shape { opacity: .15; animation: hp-shape ease-in-out infinite; }
        .hp-shape-ring { border: 1px solid rgba(103,232,249,.8); border-radius: 9999px; }
        .hp-shape-diamond { border: 1px solid rgba(168,85,247,.8); transform: rotate(45deg); }
        .hp-shape-plus::before, .hp-shape-plus::after {
          content: ""; position: absolute; background: rgba(120,210,255,.8);
        }
        .hp-shape-plus::before { left: 0; right: 0; top: 50%; height: 1px; }
        .hp-shape-plus::after { top: 0; bottom: 0; left: 50%; width: 1px; }
        .hp-badge-shine { animation: hp-badge-shine 5s ease-in-out infinite; }
        .hp-bar { animation: hp-bar 4.5s ease-in-out 1.5s infinite; }
        .hp-shine { animation: hp-shine 4.5s ease-in-out 2s infinite; }
        .hp-pulse { animation: hp-pulse 2.2s ease-out infinite; }
        .hp-shoot { opacity: 0; animation: hp-shoot 8s linear infinite; }
        .hp-ground { animation: hp-ground 3.2s ease-out infinite; }
        .hp-ripple { opacity: 0; animation: hp-ripple 4.2s ease-in-out infinite; }
        .hp-window { animation: hp-window 4.5s ease-in-out infinite; }
        .hp-line { animation: hp-dash 1.6s linear infinite; }
        .hp-node { animation: hp-node 2.4s ease-out infinite; }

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

        /* Picture melts into the banner: top and bottom always, left edge on desktop.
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

        @media (prefers-reduced-motion: reduce) {
          .hp-rise, .hp-scene { opacity: 1; animation: none; }
          .hp-card-reveal { opacity: 1; }
          .hp-card-in { animation: none; }
          .hp-breathe, .hp-drift-a, .hp-drift-b, .hp-twinkle, .hp-sweep,
          .hp-particle, .hp-grad, .hp-chip, .hp-orbit, .hp-cta-spin,
          .hp-scan, .hp-edge, .hp-shape, .hp-badge-shine, .hp-bar, .hp-shine,
          .hp-pulse, .hp-shoot, .hp-ground, .hp-ripple, .hp-window,
          .hp-line, .hp-node, .hp-eco-shine, .hp-card-spark, .hp-card-tag,
          .hp-card-bar, .hp-card-border-spin, .hp-logo-orbit, .hp-logo-pulse,
          .hp-logo-float { animation: none; }
          .hp-spotlight { display: none; }
          .hp-tilt, .hp-card3d { transition: none; }
          .hp-card3d, .hp-card3d:hover { transform: none; }
          .hp-card-glare { display: none; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;