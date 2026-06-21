import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight, Code2, Smartphone, ShoppingCart, TrendingUp, Cloud, Globe,
  ChevronDown, Mail, Phone, MapPin, Linkedin, Twitter, Github,
  Zap, Shield, BarChart3, Layers, Star,
  Building2, HeartPulse, Pill, Play, Clock, Briefcase, Sparkles,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
interface Pos { x: number; y: number }

// ── Cursor Glow ────────────────────────────────────────────────────────────
function CursorGlow({ pos }: { pos: Pos }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute rounded-full transition-all duration-75"
        style={{
          width: 700,
          height: 700,
          left: pos.x - 350,
          top: pos.y - 350,
          background:
            "radial-gradient(circle, rgba(56,189,248,0.10) 0%, rgba(99,102,241,0.07) 35%, transparent 65%)",
          filter: "blur(48px)",
        }}
      />
    </div>
  );
}

// ── Particles ──────────────────────────────────────────────────────────────
function Particles({ count = 30 }: { count?: number }) {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (Math.sin(i * 137.5) * 0.5 + 0.5) * 100,
      y: (Math.cos(i * 97.3) * 0.5 + 0.5) * 100,
      size: 1 + (i % 3),
      delay: (i * 0.4) % 8,
      duration: 14 + (i % 8),
    }))
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.current.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? "rgba(56,189,248,0.5)" : p.id % 3 === 1 ? "rgba(99,102,241,0.5)" : "rgba(168,85,247,0.4)",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

// ── Star Field ─────────────────────────────────────────────────────────────
function StarField() {
  const stars = useRef(
    Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: (Math.sin(i * 57.29) * 0.5 + 0.5) * 100,
      y: (Math.cos(i * 43.11) * 0.5 + 0.5) * 100,
      size: 0.5 + (i % 3) * 0.5,
      opacity: 0.2 + (i % 5) * 0.16,
      delay: (i * 0.31) % 5,
      dur: 2 + (i % 4),
    }))
  );

  const shootingStars = [
    { x: 10, y: 20, delay: "0s" },
    { x: 60, y: 10, delay: "4s" },
    { x: 80, y: 40, delay: "8s" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {stars.current.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      {shootingStars.map((ss, i) => (
        <div
          key={i}
          className="absolute animate-shooting-star"
          style={{
            left: `${ss.x}%`,
            top: `${ss.y}%`,
            animationDelay: ss.delay,
            animationDuration: "3s",
          }}
        >
          <div
            className="h-px"
            style={{
              width: 80,
              background: "linear-gradient(to right, transparent, rgba(56,189,248,0.8), rgba(255,255,255,0.9))",
              transform: "rotate(-30deg)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ── Header ─────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About", "Services", "Portfolio", "Contact"];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(7,17,31,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img src="/Logo.png" alt="AarkSoft Logo" className="h-9 w-auto object-contain transition-transform group-hover:scale-105" />
          <span className="text-white font-bold text-xl tracking-tight">AarkSoft</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-px after:bg-cyan-400 after:transition-all after:duration-300">
              {l}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <button className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          style={{ background: "linear-gradient(135deg, #38bdf8, #6366f1)", boxShadow: "0 0 0 1px rgba(56,189,248,0.3)" }}>
          Book a Consultation
          <ArrowRight size={14} />
        </button>

        {/* Mobile toggle */}
        <button className="md:hidden text-white/70 p-2" onClick={() => setOpen(!open)}>
          <ChevronDown size={20} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden px-6 pb-6 border-t border-white/5"
          style={{ background: "rgba(7,17,31,0.97)", backdropFilter: "blur(20px)" }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="block py-3.5 text-white/60 hover:text-white text-sm font-medium border-b border-white/5 transition-colors">
              {l}
            </a>
          ))}
          <button className="mt-5 w-full py-3.5 rounded-full text-white font-semibold"
            style={{ background: "linear-gradient(135deg, #38bdf8, #6366f1)" }}>
            Book a Consultation
          </button>
        </div>
      )}
    </header>
  );
}

// ── Hero Dashboard UI ──────────────────────────────────────────────────────
function HeroDashboard() {
  const bars = [35, 55, 40, 70, 50, 85, 60, 90, 65, 100, 75, 95];

  return (
    <div className="relative w-full max-w-[500px]">
      {/* Ambient glow */}
      <div className="absolute inset-0 rounded-[40px] blur-3xl scale-110"
        style={{ background: "radial-gradient(ellipse, rgba(56,189,248,0.15) 0%, rgba(99,102,241,0.10) 50%, transparent 80%)" }} />

      {/* Main glass panel */}
      <div className="relative rounded-[28px] p-6 shadow-2xl"
        style={{
          background: "rgba(13,31,53,0.7)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07)",
        }}>

        {/* Window controls */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-white/40 text-[11px] font-medium tracking-wider uppercase">Dashboard</p>
            <p className="text-white font-bold text-base mt-0.5">AarkSoft Analytics</p>
          </div>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-2.5 mb-5">
          {[
            { label: "Projects", value: "247", trend: "+18%" },
            { label: "Revenue", value: "$2.4M", trend: "+32%" },
            { label: "Clients", value: "186", trend: "+24%" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-3"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-white/40 text-[10px] font-medium mb-1.5">{s.label}</p>
              <p className="text-white font-black text-xl leading-none mb-1">{s.value}</p>
              <p className="text-emerald-400 text-[10px] font-semibold">{s.trend}</p>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-white/40 text-[11px] font-medium">Monthly Growth</p>
            <p className="text-cyan-400 text-[10px] font-semibold">↑ 28% YoY</p>
          </div>
          <div className="flex items-end gap-1 h-14">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(to top, rgba(56,189,248,${0.5 + i * 0.04}), rgba(99,102,241,0.9))`,
                }} />
            ))}
          </div>
        </div>

        {/* Code snippet */}
        <div className="rounded-2xl p-4 font-mono text-[11px] leading-relaxed"
          style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <p><span className="text-purple-400">const</span> <span className="text-cyan-300">solution</span> <span className="text-white/40">=</span> <span className="text-white/40">{"{"}</span></p>
          <p className="pl-4"><span className="text-blue-300">scalable</span><span className="text-white/40">:</span> <span className="text-emerald-400">true</span><span className="text-white/40">,</span></p>
          <p className="pl-4"><span className="text-blue-300">secure</span><span className="text-white/40">:</span> <span className="text-yellow-300">"enterprise"</span><span className="text-white/40">,</span></p>
          <p className="pl-4"><span className="text-blue-300">uptime</span><span className="text-white/40">:</span> <span className="text-yellow-300">"99.9%"</span></p>
          <p><span className="text-white/40">{"}"}</span></p>
        </div>
      </div>

      {/* Float card — top right */}
      <div className="absolute -top-5 -right-8 rounded-2xl p-3 shadow-2xl animate-float"
        style={{
          background: "rgba(13,31,53,0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          animationDuration: "6s",
        }}>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #10b981, #06b6d4)" }}>
            <Zap size={15} className="text-white" />
          </div>
          <div>
            <p className="text-white text-xs font-bold">Performance</p>
            <p className="text-emerald-400 text-[11px]">99.9% Uptime</p>
          </div>
        </div>
      </div>

      {/* Float card — bottom left */}
      <div className="absolute -bottom-5 -left-8 rounded-2xl p-3 shadow-2xl animate-float"
        style={{
          background: "rgba(13,31,53,0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          animationDuration: "8s",
          animationDelay: "2s",
        }}>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7c3aed, #ec4899)" }}>
            <Shield size={15} className="text-white" />
          </div>
          <div>
            <p className="text-white text-xs font-bold">Security</p>
            <p className="text-purple-400 text-[11px]">Enterprise Grade</p>
          </div>
        </div>
      </div>

      {/* Float card — mid right */}
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 rounded-2xl p-3 shadow-2xl animate-float"
        style={{
          background: "rgba(13,31,53,0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          animationDuration: "7s",
          animationDelay: "1s",
        }}>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>
            <BarChart3 size={15} className="text-white" />
          </div>
          <div>
            <p className="text-white text-xs font-bold">Analytics</p>
            <p className="text-blue-400 text-[11px]">Real-time data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Coding Background ────────────────────────────────────────────────────────
const CODE_LINES = [
  "const solution = await buildProduct(requirements);",
  "function transformBusiness(data: BusinessData) {",
  "  return data.map(d => optimize(d)).filter(Boolean);",
  "}",
  "import { scale, grow, innovate } from '@aarksoft/core';",
  "const app = new Application({ secure: true, uptime: 0.999 });",
  "app.deploy({ cloud: 'aws', region: 'ap-south-1' });",
  "interface DigitalProduct { scalable: boolean; secure: string; }",
  "export default class AarkSoft extends TechPartner {",
  "  async deliver(project: Project): Promise<Success> {",
  "    return this.build(project).then(this.launch);",
  "  }",
  "}",
  "const pipeline = new CI_CD({ autoTest: true, autoDeploy: true });",
  "db.query('SELECT * FROM clients WHERE satisfaction > 98');",
  "git commit -m 'feat: ship v2.0 with zero downtime'",
  "npm run build -- --mode production --optimize",
  "kubectl apply -f deployment.yaml --namespace=prod",
  "terraform apply -auto-approve -var-file=production.tfvars",
  "docker build -t aarksoft/app:latest . && docker push",
  "const metrics = { uptime: '99.9%', clients: 200, years: 8 };",
  "async function scaleInfrastructure(load: number) {",
  "  if (load > threshold) await autoScale({ factor: 2 });",
  "}",
  "type Stack = 'React' | 'Node' | 'Python' | 'Flutter' | 'AWS';",
  "const innovation = () => ideas.reduce(build, betterWorld);",
];

function CodingBackground() {
  const columns = 3;
  const linesPerCol = 20;

  const cols = Array.from({ length: columns }, (_, ci) =>
    Array.from({ length: linesPerCol }, (_, li) => ({
      id: ci * linesPerCol + li,
      text: CODE_LINES[(ci * 7 + li * 3) % CODE_LINES.length],
      delay: -(li * 2.8 + ci * 5),
      duration: 28 + ci * 4 + (li % 3) * 2,
      opacity: 0.04 + (li % 4) * 0.018,
      highlight: (ci * linesPerCol + li) % 9 === 0,
    }))
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Scanline overlay */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
        }} />

      <div className="absolute inset-0 flex gap-0">
        {cols.map((lines, ci) => (
          <div
            key={ci}
            className="flex-1 flex flex-col"
            style={{ borderRight: ci < columns - 1 ? "1px solid rgba(56,189,248,0.04)" : "none" }}
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className="font-mono text-[11px] leading-6 whitespace-nowrap px-3 animate-code-scroll"
                style={{
                  color: line.highlight
                    ? `rgba(56,189,248,${line.opacity * 4})`
                    : ci === 1
                    ? `rgba(168,85,247,${line.opacity * 2.5})`
                    : `rgba(99,102,241,${line.opacity * 3})`,
                  animationDelay: `${line.delay}s`,
                  animationDuration: `${line.duration}s`,
                  textShadow: line.highlight ? "0 0 8px rgba(56,189,248,0.3)" : "none",
                }}
              >
                {line.text}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Dark fade edges to blend with content */}
      <div className="absolute inset-0"
        style={{
          background: "linear-gradient(to right, #07111F 0%, transparent 15%, transparent 85%, #07111F 100%)",
        }} />
      <div className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #07111F 0%, transparent 25%, transparent 70%, #07111F 100%)",
        }} />
    </div>
  );
}

// ── Hero Section ───────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#07111F" }}>
      {/* Coding animation background */}
      <CodingBackground />

      {/* Gradient mesh overlaid on top of coding bg */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full animate-pulse-slow"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full animate-pulse-slow"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)", filter: "blur(80px)", animationDelay: "2s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full animate-pulse-slow"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)", filter: "blur(80px)", animationDelay: "4s" }} />
      </div>

      <Particles count={20} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center w-full">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >


          <h1 className="text-5xl lg:text-[62px] font-black text-white leading-[1.05] tracking-tight mb-7">
            Crafting Intelligent{" "}
            <span className="relative">
              <span className="animate-gradient-x bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, #38bdf8, #6366f1, #a855f7, #38bdf8)", backgroundSize: "200% 100%" }}>
                Digital Experiences
              </span>
            </span>{" "}
            For Modern Businesses
          </h1>

          <p className="text-white/55 text-lg leading-relaxed mb-10 max-w-[500px]">
            AarkSoft builds custom software, websites, mobile applications, and automation solutions that help businesses scale, grow, and lead in the digital era.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <button className="group flex items-center gap-2 px-7 py-4 rounded-full text-white font-bold transition-all duration-300 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #38bdf8, #6366f1)", boxShadow: "0 0 32px rgba(56,189,248,0.25)" }}>
              Get Free Consultation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#services">
              <button className="flex items-center gap-2 px-7 py-4 rounded-full text-white font-bold transition-all duration-300 hover:bg-white/5"
                style={{ border: "1px solid rgba(255,255,255,0.18)" }}>
                Explore Services
              </button>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-10">
            {[
              { val: "200+", label: "Projects Delivered" },
              { val: "8+", label: "Years Experience" },
              { val: "98%", label: "Client Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black text-white mb-0.5">{s.val}</p>
                <p className="text-white/40 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex justify-center items-center pr-12"
        >
          <HeroDashboard />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 animate-bounce-slow flex flex-col items-center gap-1.5">
        <p className="text-white/25 text-[11px] tracking-widest uppercase">Scroll</p>
        <ChevronDown size={14} className="text-white/25" />
      </div>
    </section>
  );
}

// ── About Section ──────────────────────────────────────────────────────────
const aboutFeatures = [
  { icon: "✦", label: "100% Custom Solutions" },
  { icon: "◈", label: "24/7 Technical Support" },
  { icon: "◎", label: "Affordable Pricing" },
  { icon: "⊙", label: "On-Time Delivery" },
];

function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const leftInView = useInView(leftRef, { once: true, margin: "-10% 0px" });
  const rightInView = useInView(rightRef, { once: true, margin: "-10% 0px" });

  return (
    <section id="about" style={{ background: "#04080F" }}>
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-24">

        {/* ── Section Header ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5">
            About{" "}
            <span
              className="animate-gradient-x bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #38bdf8, #6366f1, #a855f7, #38bdf8)",
                backgroundSize: "200% 100%",
              }}
            >
              AarkSoft
            </span>{" "}
            <span
              className="animate-gradient-x bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #6366f1)",
                backgroundSize: "200% 100%",
              }}
            >
              WebTech
            </span>
          </h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
            Leading the digital transformation journey across India with cutting-edge technology solutions.
          </p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left — Team Image */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -50 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Outer glow */}
            <div
              className="absolute inset-0 rounded-[32px] scale-105 blur-3xl"
              style={{
                background: "radial-gradient(ellipse, rgba(99,102,241,0.25) 0%, rgba(168,85,247,0.15) 50%, transparent 80%)",
              }}
            />

            {/* Gradient border frame */}
            <div
              className="relative rounded-[32px] p-[2px]"
              style={{
                background: "linear-gradient(135deg, #38bdf8, #6366f1, #a855f7, #ec4899)",
              }}
            >
              <div className="rounded-[30px] overflow-hidden">
                <img
                  src="/team-about.png"
                  alt="AarkSoft WebTech Team"
                  className="w-full h-[420px] lg:h-[500px] object-cover"
                />
                {/* Subtle dark overlay at bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 h-24"
                  style={{
                    background: "linear-gradient(to top, rgba(4,8,15,0.6), transparent)",
                  }}
                />
              </div>
            </div>

            {/* Floating stat badge */}
            <div
              className="absolute -bottom-6 -right-6 rounded-2xl px-5 py-4 shadow-2xl"
              style={{
                background: "rgba(13,31,53,0.92)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <p className="text-white font-black text-2xl leading-none">8+</p>
              <p className="text-white/50 text-xs font-medium mt-1">Years of Excellence</p>
            </div>

            <div
              className="absolute -top-6 -left-6 rounded-2xl px-5 py-4 shadow-2xl"
              style={{
                background: "rgba(13,31,53,0.92)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <p className="text-white font-black text-2xl leading-none">200+</p>
              <p className="text-white/50 text-xs font-medium mt-1">Projects Delivered</p>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 50 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* "Who We Are" heading */}
            <div className="mb-6">
              <div
                className="w-10 h-[3px] rounded-full mb-5"
                style={{ background: "linear-gradient(to right, #38bdf8, #6366f1)" }}
              />
              <h3 className="text-3xl lg:text-4xl font-black text-white mb-6">
                Who We Are
              </h3>
              <p className="text-white/55 text-base lg:text-lg leading-relaxed mb-5">
                Established in Vadodara, Gujarat, AarkSoft WebTech is a premier IT solutions company that has been at the forefront of India's digital transformation journey. We specialize in creating cutting-edge technology solutions that empower businesses to thrive in today's competitive digital landscape.
              </p>
              <p className="text-white/45 text-base leading-relaxed">
                Our team of seasoned developers, designers, and digital strategists brings together deep technical expertise with industry insights to deliver solutions that not only meet current needs but are also future-ready.
              </p>
            </div>

            {/* Feature grid — 2×2 */}
            <div className="grid grid-cols-2 gap-3 mb-9">
              {aboutFeatures.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={rightInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {/* Icon circle */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
                    style={{
                      background: "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(99,102,241,0.2))",
                      border: "1px solid rgba(56,189,248,0.3)",
                      color: "#38bdf8",
                    }}
                  >
                    {f.icon}
                  </div>
                  <span className="text-white/80 text-sm font-semibold">{f.label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={rightInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="group flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-bold text-base transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                boxShadow: "0 0 32px rgba(99,102,241,0.35)",
              }}
            >
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              Start Your Project Today
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ── Services Section ───────────────────────────────────────────────────────
const services = [
  {
    title: "Web Development",
    Icon: Code2,
    desc: "Custom websites and web applications built with modern technologies.",
    checks: ["Corporate Websites", "E-commerce Platforms", "Web Applications", "CMS Development"],
    g1: "#38bdf8", g2: "#06b6d4",
  },
  {
    title: "Mobile App Development",
    Icon: Smartphone,
    desc: "Native and hybrid mobile apps for iOS and Android platforms.",
    checks: ["Native iOS & Android Apps", "Cross-platform Solutions", "UI/UX Design", "App Store Optimization"],
    g1: "#6366f1", g2: "#38bdf8",
  },
  {
    title: "E-commerce Development",
    Icon: ShoppingCart,
    desc: "Full-featured online stores with payment integration and inventory management.",
    checks: ["Shopping Cart Systems", "Payment Gateway Integration", "Inventory Management", "Order Management"],
    g1: "#a855f7", g2: "#6366f1",
  },
  {
    title: "Digital Marketing",
    Icon: TrendingUp,
    desc: "Complete digital marketing solutions to grow your online business.",
    checks: ["Search Engine Optimization", "Social Media Marketing", "Google Ads Management", "Content Marketing"],
    g1: "#a855f7", g2: "#7c3aed",
  },
  {
    title: "Custom Software Development",
    Icon: Layers,
    desc: "Tailor-made software solutions for specific business needs.",
    checks: ["Desktop Applications", "Enterprise Software", "API Development", "System Integration"],
    g1: "#6366f1", g2: "#38bdf8",
  },
];

function ServiceCard({ svc, i, wide = false }: { svc: typeof services[0]; i: number; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [hovered, setHovered] = useState(false);
  const { Icon } = svc;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={wide ? "lg:col-span-2" : ""}
    >
      {/* Gradient border wrapper — only shows gradient on hover as thin border */}
      <div
        className="p-[1.5px] rounded-[28px] h-full transition-all duration-500"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${svc.g1}, ${svc.g2})`
            : "rgba(255,255,255,0.07)",
          boxShadow: hovered ? `0 20px 60px ${svc.g1}30, 0 0 0 0px ${svc.g1}` : "none",
        }}
      >
      {/* Dark inner card */}
      <div
        className="group rounded-[27px] overflow-hidden h-full"
        style={{
          background: "rgba(8, 18, 35, 0.95)",
          backdropFilter: "blur(16px)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`relative h-full overflow-hidden ${wide ? "flex flex-col lg:flex-row" : "flex flex-col"}`}>

          {/* Giant ghost number background */}
          <div
            className="absolute select-none pointer-events-none font-black leading-none"
            style={{
              fontSize: "220px",
              WebkitTextStroke: `1.5px rgba(255,255,255,0.04)`,
              color: "transparent",
              right: wide ? "auto" : "-20px",
              left: wide ? "-20px" : "auto",
              bottom: "-30px",
              lineHeight: 1,
              zIndex: 0,
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col flex-1 p-8 lg:p-10">

            {/* Icon with orbit ring */}
            <div className="relative w-16 h-16 mb-8">
              {/* Orbit ring */}
              <div
                className="absolute inset-0 rounded-full animate-spin-slow"
                style={{
                  background: `conic-gradient(from 0deg, ${svc.g1}00, ${svc.g1}, ${svc.g2}, ${svc.g1}00)`,
                  padding: "1.5px",
                }}
              >
                <div className="w-full h-full rounded-full" style={{ background: "rgba(8,18,35,0.9)" }} />
              </div>

              {/* Icon core */}
              <div
                className="absolute inset-[5px] rounded-full flex items-center justify-center shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${svc.g1}, ${svc.g2})`,
                  boxShadow: `0 0 24px ${svc.g1}66, 0 0 50px ${svc.g1}22`,
                }}
              >
                <Icon size={22} className="text-white" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-black mb-3 text-white">
              {svc.title}
            </h3>

            {/* Description */}
            <p className="text-white/45 text-sm leading-relaxed mb-7 max-w-sm">
              {svc.desc}
            </p>

            {/* Check pills */}
            <div className="flex flex-wrap gap-2 flex-1">
              {svc.checks.map((c, j) => (
                <motion.span
                  key={c}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 + j * 0.06 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: `linear-gradient(135deg, ${svc.g1}18, ${svc.g2}18)`,
                    border: `1px solid ${svc.g1}35`,
                    color: svc.g1,
                  }}
                >
                  <span style={{ fontSize: 8 }}>◆</span>
                  {c}
                </motion.span>
              ))}
            </div>

            {/* Bottom CTA */}
            <button
              className="mt-8 self-start flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3"
              style={{ color: svc.g1 }}
            >
              Get Custom Quote
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${svc.g1}25, ${svc.g2}25)`, border: `1px solid ${svc.g1}40` }}
              >
                <ArrowRight size={13} />
              </span>
            </button>
          </div>

          {/* Wide card right panel — stats visual */}
          {wide && (
            <div
              className="relative hidden lg:flex flex-col justify-center items-center gap-5 px-10 min-w-[260px]"
              style={{ borderLeft: "1px solid rgba(255,255,255,0.05)" }}
            >
              {/* Decorative blobs */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                  className="absolute w-48 h-48 rounded-full blur-3xl opacity-20 animate-blob"
                  style={{ background: svc.g1, top: "10%", left: "10%" }}
                />
                <div
                  className="absolute w-32 h-32 rounded-full blur-2xl opacity-15 animate-blob"
                  style={{ background: svc.g2, bottom: "10%", right: "10%", animationDelay: "3s" }}
                />
              </div>

              {[
                { val: "500+", label: "Projects" },
                { val: "98%", label: "Satisfaction" },
                { val: "8+", label: "Years Exp." },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="relative z-10 text-center px-6 py-4 rounded-2xl w-full"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p
                    className="text-3xl font-black bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(135deg, ${svc.g1}, ${svc.g2})` }}
                  >
                    {stat.val}
                  </p>
                  <p className="text-white/40 text-xs font-medium mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Bottom gradient line */}
          <div
            className="absolute bottom-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `linear-gradient(to right, transparent, ${svc.g1}, ${svc.g2}, transparent)` }}
          />
        </div>
      </div>
    </div>
    </motion.div>
  );
}

function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="services" className="py-32 relative overflow-hidden" style={{ background: "#07111F" }}>
      {/* Background ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.06] animate-blob"
          style={{ background: "#6366f1", top: "20%", left: "-10%" }} />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.06] animate-blob"
          style={{ background: "#a855f7", bottom: "10%", right: "-5%", animationDelay: "5s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse-slow" />
            <span className="text-indigo-400 text-xs font-bold tracking-widest uppercase">What We Build</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5">
            Our Comprehensive{" "}
            <span
              className="animate-gradient-x bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #38bdf8, #6366f1)",
                backgroundSize: "300% 100%",
              }}
            >
              IT Services
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            From concept to deployment, we provide end-to-end IT solutions that drive business growth and digital transformation.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Row 1: 3 equal cards */}
          {services.slice(0, 3).map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} i={i} />
          ))}

          {/* Row 2: 1 wide card (col-span-2) + 1 regular */}
          <ServiceCard svc={services[3]} i={3} wide />
          <ServiceCard svc={services[4]} i={4} />
        </div>

      </div>
    </section>
  );
}


// ── Products Section ────────────────────────────────────────────────────────
const products = [
  {
    title: "ERP/CRM Software",
    Icon: Building2,
    desc: "Complete business management solution with GST compliance.",
    industry: "All Industries",
    deployment: "2-3 weeks",
    features: ["GST Billing & E-invoicing", "Real-time Inventory Control", "Lead & Customer Management", "Advanced Financial Reports"],
    featured: true,
    g1: "#f97316", g2: "#f59e0b",
  },
  {
    title: "Hospital Management System",
    Icon: HeartPulse,
    desc: "Complete healthcare management solution for medical facilities.",
    industry: "Healthcare",
    deployment: "3-4 weeks",
    features: ["OPD/IPD Billing & Records", "Doctor Scheduling & Appointments", "Pharmacy & Lab Integration", "Patient Portal & Reports"],
    featured: true,
    g1: "#06b6d4", g2: "#3b82f6",
  },
  {
    title: "Pharmacy Management System",
    Icon: Pill,
    desc: "Complete pharmacy operations and inventory management software.",
    industry: "Healthcare/Pharmacy",
    deployment: "1-2 weeks",
    features: ["Batch Tracking & Expiry Alerts", "GST-compliant Billing", "Supplier & PO Management", "Sales Performance Analytics"],
    featured: false,
    g1: "#a855f7", g2: "#ec4899",
  },
];

function ProductCard({ prod, i }: { prod: typeof products[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [hovered, setHovered] = useState(false);
  const { Icon } = prod;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 55, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="p-[1.5px] rounded-[30px] h-full transition-all duration-500 relative"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${prod.g1}, ${prod.g2})`
            : "rgba(255,255,255,0.08)",
          boxShadow: hovered ? `0 24px 70px ${prod.g1}20, 0 0 40px ${prod.g2}10` : "none",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Featured Badge */}
        {prod.featured && (
          <div className="absolute -top-3 right-6 z-20 flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-white shadow-lg animate-pulse-slow"
            style={{ background: `linear-gradient(135deg, ${prod.g1}, ${prod.g2})` }}>
            <Sparkles size={10} />
            Featured
          </div>
        )}

        {/* Ambient Glow behind card */}
        <div className="absolute inset-0 rounded-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${prod.g1}15, transparent 70%)` }} />

        {/* Dark inner card */}
        <div
          className="rounded-[28px] overflow-hidden h-full flex flex-col p-8 relative z-10"
          style={{
            background: "rgba(8, 18, 35, 0.93)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Icon with orbital rings */}
          <div className="relative w-14 h-14 mb-7">
            <div
              className="absolute inset-0 rounded-2xl animate-spin-slow"
              style={{
                background: `conic-gradient(from 0deg, ${prod.g1}00, ${prod.g1}, ${prod.g2}, ${prod.g1}00)`,
                padding: "1.5px",
              }}
            >
              <div className="w-full h-full rounded-2xl" style={{ background: "rgba(8,18,35,0.9)" }} />
            </div>

            <div
              className="absolute inset-[4px] rounded-2xl flex items-center justify-center shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${prod.g1}, ${prod.g2})`,
                boxShadow: `0 8px 20px ${prod.g1}44`,
              }}
            >
              <Icon size={20} className="text-white" />
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-extrabold text-white mb-2 tracking-tight">
            {prod.title}
          </h3>

          {/* Description */}
          <p className="text-white/50 text-sm leading-relaxed mb-6">
            {prod.desc}
          </p>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6 p-3 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <p className="text-[10px] text-white/35 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                <Briefcase size={10} style={{ color: prod.g1 }} /> Industry
              </p>
              <p className="text-xs text-white/80 font-semibold">{prod.industry}</p>
            </div>
            <div>
              <p className="text-[10px] text-white/35 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                <Clock size={10} style={{ color: prod.g2 }} /> Deployment
              </p>
              <p className="text-xs text-white/80 font-semibold">{prod.deployment}</p>
            </div>
          </div>

          {/* Features bullet list */}
          <div className="flex-1 mb-8">
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-3">Key Modules</p>
            <ul className="flex flex-col gap-2.5">
              {prod.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                    style={{ background: `linear-gradient(135deg, ${prod.g1}, ${prod.g2})`, boxShadow: `0 0 6px ${prod.g1}` }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
            <button className="flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-bold transition-all duration-300 border hover:bg-white/5"
              style={{
                borderColor: `${prod.g1}30`,
                color: prod.g1,
              }}>
              <Play size={11} className="fill-current" />
              Live Demo
            </button>
            <button className="flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${prod.g1}, ${prod.g2})`,
                boxShadow: `0 4px 15px ${prod.g1}33`,
              }}>
              Get Quote
              <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProductsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="products" className="py-32 relative overflow-hidden" style={{ background: "#04080F" }}>
      {/* Background glowing rings/blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.05] animate-blob"
          style={{ background: "#f97316", top: "10%", right: "-10%" }} />
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.04] animate-blob"
          style={{ background: "#06b6d4", bottom: "10%", left: "-10%", animationDelay: "4s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Pill Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.22)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse-slow" />
            <span className="text-orange-400 text-xs font-bold tracking-widest uppercase">Ready to Deploy</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5">
            Software{" "}
            <span
              className="animate-gradient-x bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, #f97316, #f59e0b, #06b6d4, #3b82f6, #f97316)",
                backgroundSize: "300% 100%",
              }}
            >
              Products & Solutions
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            Professional-grade software solutions designed for Indian businesses. Quick deployment and comprehensive support included.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((prod, i) => (
            <ProductCard key={prod.title} prod={prod} i={i} />
          ))}
        </div>

        {/* View All Products button */}
        <div className="flex justify-center">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="group flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-bold text-sm transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Briefcase size={16} className="text-orange-400" />
            View All Products
            <ArrowRight size={14} className="text-white/50 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>

      </div>
    </section>
  );
}


// ── CTA Section ────────────────────────────────────────────────────────────
function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section id="contact" className="relative py-28 overflow-hidden" style={{ background: "#04080F" }}>
      {/* Blobs */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full animate-pulse-slow"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, rgba(99,102,241,0.05) 40%, transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full animate-blob"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full animate-blob"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)", filter: "blur(60px)", animationDelay: "5s" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[36px] p-8 md:p-14 border shadow-2xl relative overflow-hidden"
          style={{
            background: "rgba(13, 31, 53, 0.4)",
            backdropFilter: "blur(24px)",
            borderColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 24px 80px rgba(0, 0, 0, 0.4)",
          }}
        >
          {/* Subtle reflection light effect */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)"
          }} />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 relative z-10"
            style={{ background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.22)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400 text-xs font-semibold">Let's Build Together</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl lg:text-[50px] font-black text-white leading-[1.1] tracking-tight mb-6 relative z-10">
            Ready To Build{" "}
            <span className="animate-gradient-x bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg, #38bdf8, #6366f1, #a855f7, #38bdf8)", backgroundSize: "200% 100%" }}>
              Something
            </span>
            <br />Extraordinary?
          </h2>

          {/* Description */}
          <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10 relative z-10">
            Partner with AarkSoft and transform your ideas into scalable digital experiences that captivate your audience and drive real growth.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center relative z-10">
            <button className="group flex items-center gap-2 px-7 py-4 rounded-full text-white font-bold text-base transition-all duration-300 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #38bdf8, #6366f1)", boxShadow: "0 0 30px rgba(56,189,248,0.25)" }}>
              Book Free Consultation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button className="group flex items-center gap-2 px-7 py-4 rounded-full text-white font-bold text-base transition-all duration-300 hover:bg-white/5"
              style={{ border: "1px solid rgba(255,255,255,0.16)" }}>
              Let's Talk
              <Mail size={16} />
            </button>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#38bdf8", "#6366f1", "#a855f7", "#ec4899", "#f97316"].map((c, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: c, borderColor: "#0c1e34" }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <p className="text-white/40 text-xs">Trusted by 200+ businesses worldwide</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    {
      title: "Company",
      links: ["About Us", "Services", "Portfolio", "Case Studies", "Blog"],
    },
    {
      title: "Services",
      links: ["Web Development", "Mobile Apps", "Cloud Solutions", "Digital Marketing", "E-commerce"],
    },
  ];

  return (
    <footer className="relative overflow-hidden pt-28 pb-14" style={{ background: "#020810" }}>
      <StarField />

      {/* Horizon glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 blur-3xl opacity-20 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(56,189,248,0.6), transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <img src="/Logo.png" alt="AarkSoft WebTech Logo" className="h-9 w-auto object-contain" />
              <span className="text-white font-bold text-xl">AarkSoft</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-[230px]">
              Empowering businesses through intelligent digital solutions that drive growth and lasting transformation.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <button key={i}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white/40 hover:text-white transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-6 tracking-wider">{col.title}</h4>
              <div className="flex flex-col gap-3.5">
                {col.links.map((l) => (
                  <a key={l} href="#"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-200">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 tracking-wider">Contact</h4>
            <div className="flex flex-col gap-4">
              {[
                { Icon: Phone, val: "+1 (800) 000-0000" },
                { Icon: Mail, val: "hello@aarksoft.com" },
                { Icon: MapPin, val: "Silicon Valley, CA, USA" },
              ].map(({ Icon, val }) => (
                <div key={val} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.18)" }}>
                    <Icon size={13} className="text-cyan-400" />
                  </div>
                  <span className="text-white/45 text-sm">{val}</span>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-white/40 text-xs mb-3">Stay in the loop</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2.5 rounded-xl text-white text-xs placeholder:text-white/25 outline-none min-w-0"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}
                />
                <button className="px-3 py-2.5 rounded-xl text-white text-xs font-semibold shrink-0"
                  style={{ background: "linear-gradient(135deg, #38bdf8, #6366f1)" }}>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: "rgba(255,255,255,0.05)" }} />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">© 2024 AarkSoft WebTech Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors duration-200">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  const [mouse, setMouse] = useState<Pos>({ x: 0, y: 0 });

  const onMove = useCallback((e: MouseEvent) => {
    setMouse({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [onMove]);

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#07111F" }}>
      <CursorGlow pos={mouse} />
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
