import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Experience", "Skills", "Contact"];

const EXPERIENCE = [
  {
    role: "Diagnostic Radiology Physician",
    org: "Freeman Health System",
    location: "Joplin, MO",
    period: "Jul 2025 – Dec 2025",
    badge: "Current",
    highlights: [
      "Interpreted CT, MRI, radiographic, and ultrasound studies across both inpatient and outpatient settings.",
      "Collaborated closely with emergency medicine, oncology, and orthopedic clinical teams.",
      "Maintained high diagnostic accuracy while meeting demanding reporting turnaround requirements.",
      "Applied radiation dose optimization and patient safety best practices in daily practice.",
    ],
  },
  {
    role: "General Diagnostic Imaging Fellow",
    org: "Mercy Hospital",
    location: "Springfield, MO",
    period: "Jul 2024 – Jun 2025",
    badge: "Fellowship",
    highlights: [
      "Completed intensive fellowship training in body imaging and cross-sectional anatomy.",
      "Reviewed complex and challenging radiology cases to enhance diagnostic specificity.",
      "Assisted in image-guided diagnostic procedures.",
      "Engaged in radiology department quality improvement programs.",
    ],
  },
];

const SKILLS = [
  { name: "CT Interpretation", level: 94, category: "Imaging" },
  { name: "MRI Interpretation", level: 92, category: "Imaging" },
  { name: "Radiography (X-Ray)", level: 96, category: "Imaging" },
  { name: "Ultrasound & Fluoroscopy", level: 89, category: "Imaging" },
  { name: "Cross-Sectional Anatomy & Pathophysiology", level: 93, category: "Clinical" },
  { name: "Evidence-Based Diagnostic Decision-Making", level: 91, category: "Clinical" },
  { name: "Image-Guided Diagnostic Procedures", level: 87, category: "Clinical" },
  { name: "Radiation Safety & ALARA Principle", level: 95, category: "Clinical" },
  { name: "Contrast Administration & Reaction Mgmt", level: 88, category: "Clinical" },
  { name: "PACS & RIS Workflow Optimization", level: 93, category: "Systems" },
  { name: "DICOM Standards", level: 90, category: "Systems" },
  { name: "Imaging QA Metrics", level: 87, category: "Systems" },
  { name: "Structured Diagnostic Reporting", level: 91, category: "Systems" },
  { name: "Diagnostic Accuracy Research — Abdominal CT", level: 84, category: "Research" },
  { name: "Statistical Modeling for Imaging Studies", level: 82, category: "Research" },
];

const RESEARCH = [
  {
    tag: "Abdominal CT",
    title: "Imaging-Based Diagnostic Accuracy Studies",
    desc: "Examined imaging sensitivity and specificity using applied statistical modeling on abdominal CT datasets to improve diagnostic outcomes.",
  },
  {
    tag: "Academic Activity",
    title: "Departmental Case-Based Learning Modules",
    desc: "Designed and delivered case study teaching modules at the departmental level to support clinical education and resident development.",
  },
];

// Animated ECG / heartbeat pulse canvas
function ECGCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let offset = 0, animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // One ECG cycle (normalised 0–1 x, amplitude y)
    const ecgCycle = [
      [0, 0], [0.06, 0], [0.1, -0.08], [0.14, 0.06], [0.18, 0],
      [0.22, 0], [0.26, -0.55], [0.28, 1.0], [0.30, -0.3],
      [0.34, 0], [0.42, 0.18], [0.50, 0.22], [0.58, 0.18], [0.64, 0],
      [0.72, 0], [0.76, -0.06], [0.80, 0.1], [0.84, 0], [1.0, 0],
    ];

    const getECGY = (x) => {
      const cx = ((x % 1) + 1) % 1;
      for (let i = 0; i < ecgCycle.length - 1; i++) {
        const [x0, y0] = ecgCycle[i];
        const [x1, y1] = ecgCycle[i + 1];
        if (cx >= x0 && cx <= x1) {
          const t = (cx - x0) / (x1 - x0);
          return y0 + (y1 - y0) * t;
        }
      }
      return 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const W = canvas.width, H = canvas.height;
      const midY = H * 0.5;
      const amp = H * 0.28;
      const speed = 0.003;

      // Faint grid lines
      ctx.strokeStyle = "rgba(74,124,89,0.06)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Trailing fade effect — draw multiple lines with decreasing opacity
      for (let trail = 3; trail >= 0; trail--) {
        const trailOffset = offset - trail * 0.012;
        const alpha = trail === 0 ? 0.7 : 0.07 - trail * 0.015;
        const lineWidth = trail === 0 ? 1.8 : 1;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(74,124,89,${alpha})`;
        ctx.lineWidth = lineWidth;

        for (let px = 0; px <= W; px += 2) {
          const normX = px / W;
          const ecgX = normX * 2.5 + trailOffset;
          const y = midY - getECGY(ecgX) * amp;
          if (px === 0) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.stroke();
      }

      // Moving bright dot at leading edge
      const leadX = W * 0.72;
      const leadNormX = (leadX / W) * 2.5 + offset;
      const leadY = midY - getECGY(leadNormX) * amp;
      ctx.beginPath();
      ctx.arc(leadX, leadY, 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(74,124,89,0.6)";
      ctx.fill();

      offset += speed;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return (
    <canvas ref={canvasRef} style={{
      position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none",
    }} />
  );
}

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(20px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView();
  const colors = {
    Imaging:   "#4a7c59",
    Clinical:  "#3d6b4a",
    Systems:   "#5a8a6e",
    Research:  "#6b7c5a",
  };
  const color = colors[skill.category] || "#4a7c59";
  return (
    <div ref={ref} style={{ marginBottom: "1.1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-primary)" }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color, fontWeight: 600 }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ background: "rgba(74,124,89,0.12)", height: "2px", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: inView ? `${skill.level}%` : "0%",
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          transition: `width 1.3s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
        }} />
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExp, setOpenExp] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      NAV_LINKS.forEach((l) => {
        const sec = document.getElementById(l.toLowerCase());
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom >= 110) setActiveSection(l);
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  const catColors = {
    Imaging: "#4a7c59", Clinical: "#3d6b4a", Systems: "#5a8a6e", Research: "#6b7c5a",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --bg:            #f5f3ef;
          --bg-2:          #ede9e3;
          --surface:       #ffffff;
          --surface-2:     #f0ece6;
          --accent:        #4a7c59;
          --accent-2:      #3d6b4a;
          --accent-warm:   #c27a52;
          --accent-light:  rgba(74,124,89,0.08);
          --accent-mid:    rgba(74,124,89,0.16);
          --text-primary:  #1e2820;
          --text-secondary:#6b7a6e;
          --border:        rgba(74,124,89,0.15);
          --border-soft:   rgba(30,40,32,0.08);
          --font-display:  'Cormorant Garamond', Georgia, serif;
          --font-mono:     'DM Mono', monospace;
          --font-body:     'DM Sans', sans-serif;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.75;
          overflow-x: hidden;
        }
        ::selection { background: var(--accent); color: #fff; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: rgba(74,124,89,0.4); }

        /* ── NAV ── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.1rem 3.5rem;
          background: rgba(245,243,239,0.93);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-soft);
        }
        .nav-brand { display: flex; flex-direction: column; gap: 2px; }
        .nav-name {
          font-family: var(--font-display); font-size: 1.25rem;
          font-weight: 600; color: var(--text-primary);
          letter-spacing: 0.02em; line-height: 1;
        }
        .nav-cred {
          font-family: var(--font-mono); font-size: 0.56rem;
          letter-spacing: 0.2em; color: var(--accent); text-transform: uppercase;
        }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.1em; color: var(--text-secondary);
          transition: color 0.2s; text-transform: uppercase;
        }
        .nav-links button:hover,
        .nav-links button.active { color: var(--accent); }
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; background: none; border: none;
        }
        .hamburger span { display: block; width: 22px; height: 1.5px; background: var(--accent); }
        .mobile-menu {
          display: none; position: fixed; top: 66px; left: 0; right: 0;
          background: rgba(245,243,239,0.98);
          border-bottom: 1px solid var(--border-soft);
          flex-direction: column; z-index: 199;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.82rem;
          letter-spacing: 0.1em; color: var(--text-secondary);
          padding: 1rem 2rem; text-align: left;
          text-transform: uppercase; transition: color 0.2s;
          border-bottom: 1px solid var(--border-soft);
        }
        .mobile-menu button:hover { color: var(--accent); }

        /* ── HERO ── */
        #home {
          min-height: 100vh; position: relative;
          display: flex; align-items: center; overflow: hidden;
          background: var(--bg);
        }
        /* Warm gradient wash */
        #home::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 60% 50%, rgba(194,122,82,0.06) 0%, transparent 65%);
          pointer-events: none;
        }
        .hero-inner {
          max-width: 1160px; margin: 0 auto;
          padding: 10rem 3.5rem 6rem;
          width: 100%; position: relative; z-index: 1;
          display: grid; grid-template-columns: 1.15fr 1fr;
          gap: 5rem; align-items: center;
        }

        /* Left column */
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 0.6rem;
          font-family: var(--font-mono); font-size: 0.66rem;
          letter-spacing: 0.2em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 1.5rem;
          padding: 0.3rem 0.85rem;
          border: 1px solid var(--border);
          background: var(--accent-light);
        }
        .hero-eyebrow::before {
          content: ''; width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent); animation: blink 2.2s infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }

        h1.hero-name {
          font-family: var(--font-display);
          font-size: clamp(3rem, 5.5vw, 5.8rem);
          font-weight: 300; line-height: 1.0;
          color: var(--text-primary); letter-spacing: -0.01em;
          margin-bottom: 0.35rem;
        }
        h1.hero-name strong {
          font-weight: 700; display: block; color: var(--accent);
        }
        .hero-credential {
          font-family: var(--font-display); font-style: italic;
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          color: var(--accent-warm); font-weight: 400;
          margin-bottom: 1.75rem; letter-spacing: 0.02em;
        }
        .hero-desc {
          font-size: 1.05rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.88;
          max-width: 480px; margin-bottom: 2.25rem;
        }
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
        .btn-sage {
          font-family: var(--font-mono); font-size: 0.7rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.82rem 1.9rem; background: var(--accent);
          color: #fff; border: none; cursor: pointer; font-weight: 500;
          transition: all 0.25s;
        }
        .btn-sage:hover { background: var(--accent-2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(74,124,89,0.28); }
        .btn-outline {
          font-family: var(--font-mono); font-size: 0.7rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.82rem 1.9rem; background: transparent;
          color: var(--accent); border: 1px solid rgba(74,124,89,0.35);
          cursor: pointer; transition: all 0.25s;
        }
        .btn-outline:hover { background: var(--accent-light); border-color: var(--accent); }

        /* Right column — ECG monitor card */
        .ecg-card {
          background: var(--surface);
          border: 1px solid var(--border-soft);
          box-shadow: 0 4px 32px rgba(74,124,89,0.08);
          overflow: hidden;
        }
        .ecg-header {
          background: var(--accent);
          padding: 0.65rem 1.1rem;
          display: flex; justify-content: space-between; align-items: center;
        }
        .ecg-title {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.14em; color: #fff; text-transform: uppercase;
        }
        .ecg-live {
          font-family: var(--font-mono); font-size: 0.6rem;
          color: rgba(255,255,255,0.8); display: flex;
          align-items: center; gap: 0.4rem;
        }
        .ecg-live::before {
          content: ''; width: 5px; height: 5px; border-radius: 50%;
          background: #fff; animation: blink 1.5s infinite;
        }
        .ecg-canvas-wrap {
          height: 130px; position: relative;
          background: var(--surface-2);
          border-bottom: 1px solid var(--border-soft);
          overflow: hidden;
        }
        .ecg-stats {
          display: grid; grid-template-columns: repeat(3,1fr);
          border-bottom: 1px solid var(--border-soft);
        }
        .ecg-stat {
          padding: 0.8rem 1rem; text-align: center;
          border-right: 1px solid var(--border-soft);
        }
        .ecg-stat:last-child { border-right: none; }
        .ecg-stat-n {
          font-family: var(--font-display); font-size: 1.6rem;
          font-weight: 700; color: var(--accent); line-height: 1;
        }
        .ecg-stat-l {
          font-family: var(--font-mono); font-size: 0.58rem;
          letter-spacing: 0.12em; color: var(--text-secondary);
          text-transform: uppercase; margin-top: 0.25rem;
        }
        .ecg-tags {
          padding: 0.85rem 1.1rem;
          display: flex; flex-wrap: wrap; gap: 0.4rem;
        }
        .ecg-tag {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.06em; color: var(--accent);
          background: var(--accent-light); border: 1px solid var(--border);
          padding: 0.18rem 0.55rem;
        }

        /* ── SECTIONS ── */
        .wrap { max-width: 1160px; margin: 0 auto; padding: 6.5rem 3.5rem; }
        .sh { margin-bottom: 3.5rem; }
        .snum {
          font-family: var(--font-mono); font-size: 0.64rem;
          letter-spacing: 0.22em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 0.4rem;
        }
        .stitle {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 600; color: var(--text-primary); line-height: 1.05;
        }
        .stitle em { font-style: italic; color: var(--accent); font-weight: 400; }
        .srule {
          width: 40px; height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
          margin-top: 1rem;
        }

        /* ── ABOUT ── */
        #about { background: var(--bg-2); }
        .about-cols { display: grid; grid-template-columns: 1fr 1.15fr; gap: 5rem; align-items: start; }
        .photo-area { position: relative; }
        .photo-area::after {
          content: '';
          position: absolute; bottom: -12px; right: -12px;
          width: 60%; height: 60%;
          border-right: 2px solid rgba(74,124,89,0.2);
          border-bottom: 2px solid rgba(74,124,89,0.2);
          pointer-events: none;
        }
        .photo-box {
          width: 100%; aspect-ratio: 3/4; max-height: 460px;
          border: 1px solid var(--border-soft); overflow: hidden;
          background: var(--surface-2); position: relative; z-index: 1;
        }
        .photo-box img { width:100%; height:100%; object-fit:cover; }
        .photo-ph {
          width:100%; height:100%;
          display:flex; flex-direction:column; align-items:center;
          justify-content:center; gap:0.75rem; color:var(--text-secondary);
          font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.1em;
        }
        .photo-ph span:first-child { font-size:2.5rem; opacity:0.18; }
        .about-copy p {
          color: var(--text-secondary); font-weight: 300;
          font-size: 1.05rem; line-height: 1.9; margin-bottom: 1.3rem;
        }
        .about-copy p strong { color: var(--text-primary); font-weight: 500; }
        .about-copy p em { color: var(--accent); font-style: normal; }

        /* Warm accent quote */
        .warm-quote {
          border-left: 3px solid var(--accent-warm);
          padding: 0.7rem 1.1rem;
          margin: 1.5rem 0 1.75rem;
          background: rgba(194,122,82,0.06);
        }
        .warm-quote p {
          font-family: var(--font-display); font-style: italic;
          font-size: 1.05rem; color: var(--accent-warm) !important;
          margin: 0 !important; line-height: 1.55;
        }

        /* Education */
        .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-top: 1.75rem; }
        .edu-card {
          padding: 1rem 1.25rem;
          background: var(--surface); border: 1px solid var(--border-soft);
          border-top: 2px solid var(--accent);
          transition: box-shadow 0.2s;
        }
        .edu-card:hover { box-shadow: 0 4px 16px rgba(74,124,89,0.1); }
        .edu-deg {
          font-family: var(--font-display); font-size: 0.95rem;
          font-weight: 700; color: var(--text-primary); margin-bottom: 0.2rem; line-height: 1.3;
        }
        .edu-inst {
          font-family: var(--font-mono); font-size: 0.64rem;
          letter-spacing: 0.05em; color: var(--accent); margin-bottom: 0.12rem;
        }
        .edu-yr {
          font-family: var(--font-mono); font-size: 0.62rem;
          color: var(--text-secondary); letter-spacing: 0.04em;
        }

        /* ── EXPERIENCE ── */
        #experience { background: var(--bg); }
        .exp-list { display: flex; flex-direction: column; gap: 1rem; }
        .exp-card {
          border: 1px solid var(--border-soft); background: var(--surface);
          overflow: hidden; transition: border-color 0.25s, box-shadow 0.25s;
        }
        .exp-card.open {
          border-color: rgba(74,124,89,0.3);
          box-shadow: 0 4px 20px rgba(74,124,89,0.07);
        }
        .exp-trigger {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.6rem 2rem; cursor: pointer; gap: 1.5rem;
          transition: background 0.2s;
        }
        .exp-trigger:hover { background: var(--accent-light); }
        .exp-left { display: flex; flex-direction: column; gap: 0.28rem; }
        .exp-role {
          font-family: var(--font-display); font-size: 1.15rem;
          font-weight: 600; color: var(--text-primary); line-height: 1.2;
        }
        .exp-org-l {
          font-family: var(--font-mono); font-size: 0.67rem;
          letter-spacing: 0.1em; color: var(--accent); text-transform: uppercase;
        }
        .exp-right { display: flex; align-items: center; gap: 1rem; flex-shrink: 0; }
        .exp-meta-r { display: flex; flex-direction: column; align-items: flex-end; gap: 0.28rem; }
        .exp-period-r {
          font-family: var(--font-mono); font-size: 0.66rem;
          color: var(--text-secondary); letter-spacing: 0.04em; white-space: nowrap;
        }
        .exp-badge {
          font-family: var(--font-mono); font-size: 0.6rem;
          letter-spacing: 0.1em; color: #fff;
          background: var(--accent); padding: 0.2rem 0.65rem;
        }
        .chevron {
          font-size: 0.68rem; color: var(--text-secondary);
          transition: transform 0.3s, color 0.2s; flex-shrink: 0;
        }
        .exp-card.open .chevron { transform: rotate(180deg); color: var(--accent); }
        .exp-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1);
          border-top: 1px solid transparent;
        }
        .exp-card.open .exp-body { max-height: 360px; border-top-color: var(--border-soft); }
        .exp-body-inner { padding: 1.5rem 2rem 2rem; }
        .exp-loc {
          font-family: var(--font-mono); font-size: 0.64rem;
          color: var(--text-secondary); letter-spacing: 0.05em; margin-bottom: 1rem;
        }
        .exp-body-inner ul { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
        .exp-body-inner li {
          display: flex; gap: 0.8rem;
          font-size: 0.97rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.72;
        }
        .exp-body-inner li::before {
          content: '◆'; color: var(--accent); font-size: 0.45rem;
          flex-shrink: 0; margin-top: 9px;
        }

        /* ── SKILLS ── */
        #skills { background: var(--bg-2); }
        .cats { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2.5rem; }
        .cat {
          font-family: var(--font-mono); font-size: 0.63rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.28rem 0.75rem; border: 1px solid; cursor: default;
          background: transparent;
        }
        .skills-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 5rem; }

        /* Research cards */
        .research-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
          margin-top: 3rem; padding-top: 2.5rem;
          border-top: 1px solid var(--border-soft);
        }
        .rc {
          padding: 1.5rem; background: var(--surface);
          border: 1px solid var(--border-soft);
          border-left: 3px solid var(--accent);
          transition: box-shadow 0.2s;
        }
        .rc:hover { box-shadow: 0 4px 16px rgba(74,124,89,0.1); }
        .rc-tag {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.14em; color: var(--accent-warm);
          text-transform: uppercase; margin-bottom: 0.5rem;
        }
        .rc-title {
          font-family: var(--font-display); font-size: 1rem;
          font-weight: 600; color: var(--text-primary);
          margin-bottom: 0.55rem; line-height: 1.3;
        }
        .rc-desc {
          font-size: 0.9rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.72;
        }

        /* ── CONTACT ── */
        #contact { background: var(--bg); }
        .contact-cols { display: grid; grid-template-columns: 1fr 1.6fr; gap: 5rem; align-items: start; }
        .contact-intro {
          font-size: 1rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.88; margin-bottom: 2rem;
        }
        .c-row { display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: flex-start; }
        .c-icon {
          width: 40px; height: 40px; background: var(--surface);
          border: 1px solid var(--border-soft); display: flex;
          align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.95rem;
        }
        .c-label {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.15em; color: var(--text-secondary);
          text-transform: uppercase; margin-bottom: 0.2rem;
        }
        .c-val { font-size: 0.95rem; color: var(--text-primary); }
        .c-val a { color: var(--accent); text-decoration: none; }
        .c-val a:hover { text-decoration: underline; }
        form.cform { display: flex; flex-direction: column; gap: 1rem; }
        .fg { display: flex; flex-direction: column; gap: 0.38rem; }
        .fl {
          font-family: var(--font-mono); font-size: 0.62rem;
          letter-spacing: 0.15em; color: var(--text-secondary); text-transform: uppercase;
        }
        .fi, .fta {
          background: var(--surface); border: 1px solid var(--border-soft);
          color: var(--text-primary); font-family: var(--font-body);
          font-size: 0.95rem; padding: 0.8rem 1rem; outline: none;
          transition: border-color 0.2s; resize: vertical; font-weight: 300;
        }
        .fi:focus, .fta:focus {
          border-color: rgba(74,124,89,0.4);
          box-shadow: 0 0 0 3px rgba(74,124,89,0.07);
        }
        .fta { min-height: 128px; }
        .fsub {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.9rem; background: var(--accent); color: #fff;
          border: none; cursor: pointer; font-weight: 500; transition: all 0.25s;
        }
        .fsub:hover { background: var(--accent-2); box-shadow: 0 6px 20px rgba(74,124,89,0.22); }
        .fsub.sent { background: #15803d; }

        /* ── FOOTER ── */
        footer {
          background: var(--text-primary);
          padding: 1.75rem 3.5rem;
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 1rem;
        }
        .f-name {
          font-family: var(--font-display); font-size: 1.1rem;
          font-weight: 600; color: var(--bg); letter-spacing: 0.04em;
        }
        .f-copy {
          font-family: var(--font-mono); font-size: 0.6rem;
          color: rgba(245,243,239,0.4); letter-spacing: 0.08em;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          nav { padding: 1rem 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .hero-inner { grid-template-columns: 1fr; padding: 8rem 1.5rem 4rem; gap: 2.5rem; }
          .about-cols { grid-template-columns: 1fr; gap: 2.5rem; }
          .photo-box { aspect-ratio: 16/9; max-height: 260px; }
          .edu-grid { grid-template-columns: 1fr; }
          .skills-cols { grid-template-columns: 1fr; gap: 0; }
          .research-row { grid-template-columns: 1fr; }
          .contact-cols { grid-template-columns: 1fr; gap: 3rem; }
          .wrap { padding: 4.5rem 1.5rem; }
          footer { padding: 1.5rem; }
          .exp-trigger { padding: 1.25rem 1.5rem; }
          .exp-body-inner { padding: 1.2rem 1.5rem 1.5rem; }
        }
        @media (max-width: 480px) {
          h1.hero-name { font-size: 2.8rem; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-brand">
          <span className="nav-name">Bailey Merriman</span>
          <span className="nav-cred">MD · Diagnostic Radiology</span>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button className={activeSection === l ? "active" : ""} onClick={() => scrollTo(l)}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => <button key={l} onClick={() => scrollTo(l)}>{l}</button>)}
      </div>

      {/* HERO */}
      <section id="home">
        <div className="hero-inner" style={{ animation: "heroIn 0.9s ease both" }}>
          <style>{`@keyframes heroIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>

          {/* Left */}
          <div>
            <div className="hero-eyebrow">Diagnostic Radiology · MD · Joplin, MO</div>
            <h1 className="hero-name">
              Bailey<br /><strong>Merriman</strong>
            </h1>
            <p className="hero-credential">Doctor of Medicine — Class of 2025</p>
            <p className="hero-desc">
              Detail-oriented Diagnostic Radiologist with advanced training in medical imaging interpretation, image-guided diagnostics, and interdisciplinary clinical collaboration — skilled in CT, MRI, ultrasound, radiography, and fluoroscopy.
            </p>
            <div className="hero-btns">
              <button className="btn-sage" onClick={() => scrollTo("Experience")}>View Experience</button>
              <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
            </div>
          </div>

          {/* Right — ECG monitor card */}
          <div style={{ animation: "heroIn 0.9s ease 0.18s both" }}>
            <div className="ecg-card">
              <div className="ecg-header">
                <span className="ecg-title">// clinical.monitor</span>
                <span className="ecg-live">LIVE</span>
              </div>
              <div className="ecg-canvas-wrap">
                <ECGCanvas />
              </div>
              <div className="ecg-stats">
                {[["MD", "Degree"], ["2025", "Grad Year"], ["2+", "Yrs Training"]].map(([n, l]) => (
                  <div className="ecg-stat" key={l}>
                    <div className="ecg-stat-n">{n}</div>
                    <div className="ecg-stat-l">{l}</div>
                  </div>
                ))}
              </div>
              <div className="ecg-tags">
                {["CT · MRI · X-Ray", "Ultrasound", "PACS · RIS", "ALARA", "Joplin MO"].map((t) => (
                  <span key={t} className="ecg-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">01 · Profile</p>
              <h2 className="stitle">About <em>Bailey</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="about-cols">
            <Reveal>
              <div className="photo-area">
                <div className="photo-box">
                  {/* To add photo: change false → true */}
                  {true ? (
                    <img src="/images/radio-about.jpg" alt="Bailey Merriman MD" />
                  ) : (
                    <div className="photo-ph">
                      <span>👤</span>
                      <span>ADD PHOTO</span>
                      <span style={{ fontSize: "0.58rem", opacity: 0.35 }}>src="/images/profile.jpg"</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="about-copy">
                <p>
                  Dr. Bailey Merriman is a <strong>Diagnostic Radiologist and 2025 MD graduate</strong> of the University of Missouri School of Medicine, with fellowship training in general diagnostic imaging and a focused clinical interest in <em>cross-sectional anatomy, pattern recognition, and evidence-based diagnostic practice</em>.
                </p>
                <div className="warm-quote">
                  <p>"Accuracy, patient safety, and effective diagnostic processes — in every case, every time."</p>
                </div>
                <p>
                  At <strong>Freeman Health System</strong>, Bailey works closely with emergency medicine, oncology, and orthopaedic teams — interpreting CT, MRI, radiography, and ultrasound studies and delivering accurate, timely findings under high-volume clinical demands.
                </p>
                <p>
                  Grounded in <em>ALARA principles</em>, structured reporting, and PACS/RIS workflow fluency, Bailey brings meticulous analytical reasoning to every imaging case alongside a growing research interest in <strong>diagnostic accuracy and statistical modelling for imaging studies</strong>.
                </p>
                <div className="edu-grid">
                  {[
                    { deg: "Doctor of Medicine (MD)", inst: "University of Missouri · Columbia, MO", yr: "Jul 2021 – Jun 2025" },
                    { deg: "B.S. Biomedical Sciences", inst: "Missouri State University · Springfield, MO", yr: "Aug 2017 – May 2021" },
                  ].map((e) => (
                    <div className="edu-card" key={e.deg}>
                      <div className="edu-deg">{e.deg}</div>
                      <div className="edu-inst">{e.inst}</div>
                      <div className="edu-yr">{e.yr}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">02 · Career</p>
              <h2 className="stitle">Clinical <em>Experience</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="exp-list">
            {EXPERIENCE.map((exp, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`exp-card ${openExp === i ? "open" : ""}`}>
                  <div className="exp-trigger" onClick={() => setOpenExp(openExp === i ? -1 : i)}>
                    <div className="exp-left">
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-org-l">{exp.org}</div>
                    </div>
                    <div className="exp-right">
                      <div className="exp-meta-r">
                        <span className="exp-period-r">{exp.period}</span>
                        <span className="exp-badge">{exp.badge}</span>
                      </div>
                      <span className="chevron">▼</span>
                    </div>
                  </div>
                  <div className="exp-body">
                    <div className="exp-body-inner">
                      <div className="exp-loc">📍 {exp.location}</div>
                      <ul>
                        {exp.highlights.map((h, j) => <li key={j}>{h}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">03 · Expertise</p>
              <h2 className="stitle">Skills & <em>Tools</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="cats">
              {Object.entries(catColors).map(([c, col]) => (
                <span key={c} className="cat" style={{ borderColor: col, color: col }}>{c}</span>
              ))}
            </div>
          </Reveal>
          <div className="skills-cols">
            {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 58} />)}
          </div>
          <Reveal delay={180}>
            <div className="research-row">
              {RESEARCH.map((r, i) => (
                <div className="rc" key={i}>
                  <div className="rc-tag">{r.tag}</div>
                  <div className="rc-title">{r.title}</div>
                  <div className="rc-desc">{r.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <Reveal>
            <div className="sh">
              <p className="snum">04 · Contact</p>
              <h2 className="stitle">Get In <em>Touch</em></h2>
              <div className="srule" />
            </div>
          </Reveal>
          <div className="contact-cols">
            <Reveal>
              <div>
                <p className="contact-intro">
                  Available for diagnostic radiology positions, fellowship opportunities, and collaborative research. Based in Joplin, MO — open to inpatient and outpatient imaging roles across Missouri.
                </p>
                {[
                  { icon: "✉️", label: "Email", val: <a href="mailto:merrimanbailey46@gmail.com">merrimanbailey46@gmail.com</a> },
                  { icon: "📞", label: "Phone", val: <a href="tel:+13145500267">(314) 550-0267</a> },
                  { icon: "📍", label: "Location", val: "Joplin, Missouri" },
                  { icon: "🏥", label: "Current Role", val: "Diagnostic Radiology Physician · Freeman Health System" },
                ].map(({ icon, label, val }) => (
                  <div className="c-row" key={label}>
                    <div className="c-icon">{icon}</div>
                    <div>
                      <div className="c-label">{label}</div>
                      <div className="c-val">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={140}>
              <form className="cform" onSubmit={handleSubmit}>
                <div className="fg">
                  <label className="fl">Name</label>
                  <input className="fi" type="text" required placeholder="Your name"
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Email</label>
                  <input className="fi" type="email" required placeholder="your@email.com"
                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Message</label>
                  <textarea className="fta" required placeholder="Your message..."
                    value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <button className={`fsub ${submitted ? "sent" : ""}`} type="submit">
                  {submitted ? "✓ Message Sent!" : "Send Message →"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <span className="f-name">Bailey Merriman, MD</span>
        <span className="f-copy">© 2025 · DIAGNOSTIC RADIOLOGIST · JOPLIN, MO</span>
      </footer>
    </>
  );
}
