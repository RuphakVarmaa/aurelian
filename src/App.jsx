import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronRight, Check, Zap, Shield, BarChart3, TrendingUp, Lock, Globe, Star } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";

gsap.registerPlugin(ScrollTrigger);

/* ───────────────────── NOISE OVERLAY ───────────────────── */
function NoiseOverlay() {
  return (
    <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

/* ───────────────────── NAVBAR ───────────────────── */
function Navbar({ scrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full transition-all duration-500 flex items-center gap-8 ${
      scrolled
        ? "bg-obsidian/60 backdrop-blur-xl border border-slate/40 shadow-2xl"
        : "bg-transparent"
    }`}>
      <span className="font-sans font-bold text-lg tracking-tight text-ivory">Aurelian</span>
      <div className="hidden md:flex items-center gap-6">
        {["Intelligence", "Protocol", "Pricing", "Access"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-ivory/60 hover:text-champagne transition-colors lift cursor-pointer">{l}</a>
        ))}
      </div>
      <button
        onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
        className="magnetic-btn hidden md:inline-flex px-5 py-2 rounded-full bg-champagne text-obsidian text-sm font-semibold relative z-10"
      >
        <span className="btn-bg bg-ivory rounded-full" />
        <span className="relative z-10">Request Access</span>
      </button>
      <button className="md:hidden text-ivory" onClick={() => setMobileOpen(!mobileOpen)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>
      {mobileOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-obsidian/95 backdrop-blur-xl rounded-2xl border border-slate/40 p-4 flex flex-col gap-3 md:hidden">
          {["Intelligence", "Protocol", "Pricing", "Access"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-ivory/70 hover:text-champagne" onClick={() => setMobileOpen(false)}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ───────────────────── HERO ───────────────────── */
function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", delay: 0.3,
      });
      gsap.from(".hero-cta", {
        y: 30, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.8,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1618044733300-9472054094ee?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/30" />
      </div>
      <div className="relative z-10 px-6 md:px-16 pb-20 md:pb-28 max-w-4xl">
        <p className="hero-line text-champagne font-mono text-sm tracking-widest uppercase mb-6">Private Wealth Intelligence</p>
        <h1 className="hero-line font-sans font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight text-ivory leading-[1.05]">
          Precision meets
        </h1>
        <h1 className="hero-line font-serif italic text-5xl md:text-7xl lg:text-[6.5rem] text-champagne leading-[1.05] -mt-1">
          Elegance.
        </h1>
        <p className="hero-line text-ivory/50 text-lg md:text-xl max-w-xl mt-6 leading-relaxed">
          AI-driven portfolio intelligence for the discerning investor. Institutional-grade analysis, delivered with discretion.
        </p>
        <button
          className="hero-cta magnetic-btn mt-8 px-8 py-4 rounded-full bg-champagne text-obsidian font-semibold text-base flex items-center gap-3 relative z-10"
          onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span className="btn-bg bg-ivory rounded-full" />
          <span className="relative z-10 flex items-center gap-3">
            Request Private Access <ArrowRight size={18} />
          </span>
        </button>
      </div>
    </section>
  );
}

/* ───────────────────── FEATURE CARDS ───────────────────── */

// Card 1: Diagnostic Shuffler
function DiagnosticShuffler() {
  const [cards, setCards] = useState([
    { id: 1, label: "Risk Assessment", value: "Low Volatility", icon: <Shield size={16} /> },
    { id: 2, label: "Alpha Signal", value: "+12.4% YTD", icon: <TrendingUp size={16} /> },
    { id: 3, label: "Rebalance Score", value: "94/100", icon: <BarChart3 size={16} /> },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const arr = [...prev];
        arr.unshift(arr.pop());
        return arr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-ivory/[0.03] border border-slate/30 rounded-[2rem] p-8 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <Zap size={14} className="text-champagne" />
        <span className="font-mono text-xs text-champagne uppercase tracking-wider">Diagnostics</span>
      </div>
      <h3 className="font-sans font-bold text-xl text-ivory mb-1">AI Portfolio Diagnostics</h3>
      <p className="text-ivory/40 text-sm mb-6">Real-time risk profiling across every asset in your portfolio.</p>
      <div className="relative flex-1 min-h-[180px]">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className="absolute inset-x-0 bg-slate/50 backdrop-blur border border-slate/40 rounded-2xl p-4 transition-all duration-500"
            style={{
              top: `${i * 16}px`,
              zIndex: 3 - i,
              opacity: 1 - i * 0.25,
              transform: `scale(${1 - i * 0.04})`,
              transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-champagne">{card.icon}</span>
                <span className="font-mono text-xs text-ivory/60">{card.label}</span>
              </div>
              <span className="font-mono text-sm font-semibold text-champagne">{card.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Card 2: Telemetry Typewriter
function TelemetryTypewriter() {
  const messages = [
    ">> Scanning 2,847 positions across 14 markets...",
    ">> Volatility cluster detected: APAC tech sector",
    ">> Correlation shift: Gold ↔ BTC divergence at 0.31",
    ">> Macro signal: Fed yield curve inversion at -42bps",
    ">> Portfolio beta recalculated: 0.72 → 0.68",
    ">> Liquidity score updated: A+ (99th percentile)",
  ];
  const [lines, setLines] = useState([]);
  const [currentMsg, setCurrentMsg] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentMsg >= messages.length) {
      const t = setTimeout(() => { setLines([]); setCurrentMsg(0); setCurrentChar(0); }, 3000);
      return () => clearTimeout(t);
    }
    if (currentChar <= messages[currentMsg].length) {
      const t = setTimeout(() => setCurrentChar((c) => c + 1), 25);
      return () => clearTimeout(t);
    }
    setLines((prev) => [...prev.slice(-4), messages[currentMsg]]);
    setCurrentMsg((m) => m + 1);
    setCurrentChar(0);
  }, [currentChar, currentMsg]);

  return (
    <div className="bg-ivory/[0.03] border border-slate/30 rounded-[2rem] p-8 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
        <span className="font-mono text-xs text-green-400 uppercase tracking-wider">Live Feed</span>
      </div>
      <h3 className="font-sans font-bold text-xl text-ivory mb-1">Real-time Market Telemetry</h3>
      <p className="text-ivory/40 text-sm mb-6">Continuous intelligence streaming across global markets.</p>
      <div className="flex-1 bg-obsidian/60 rounded-xl p-4 font-mono text-xs leading-relaxed overflow-hidden">
        {lines.map((line, i) => (
          <div key={i} className="text-ivory/40 mb-1">{line}</div>
        ))}
        {currentMsg < messages.length && (
          <div className="text-ivory/70">
            {messages[currentMsg]?.slice(0, currentChar)}
            <span className="blink-cursor text-champagne">|</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Card 3: Cursor Protocol Scheduler
function CursorScheduler() {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const [activeDay, setActiveDay] = useState(-1);
  const [cursorPos, setCursorPos] = useState({ x: -20, y: -20 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pressing, setPressing] = useState(-1);

  useEffect(() => {
    let step = 0;
    const targetDay = 3; // Wednesday
    const sequence = [
      // Enter
      () => { setCursorVisible(true); setCursorPos({ x: -10, y: 50 }); },
      // Move to day
      () => setCursorPos({ x: 48 + targetDay * 36, y: 50 }),
      // Press
      () => setPressing(targetDay),
      // Activate
      () => { setPressing(-1); setActiveDay(targetDay); },
      // Move to save
      () => setCursorPos({ x: 120, y: 100 }),
      // Click save
      () => setSaved(true),
      // Fade out
      () => setCursorVisible(false),
      // Reset
      () => { setActiveDay(-1); setSaved(false); setCursorPos({ x: -20, y: -20 }); },
    ];
    const run = () => {
      if (step < sequence.length) {
        sequence[step]();
        step++;
      } else {
        step = 0;
      }
    };
    const interval = setInterval(run, 700);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-ivory/[0.03] border border-slate/30 rounded-[2rem] p-8 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <Lock size={14} className="text-champagne" />
        <span className="font-mono text-xs text-champagne uppercase tracking-wider">Protocol</span>
      </div>
      <h3 className="font-sans font-bold text-xl text-ivory mb-1">Automated Rebalancing</h3>
      <p className="text-ivory/40 text-sm mb-6">Set your schedule. Our algorithms handle the precision.</p>
      <div className="flex-1 relative bg-obsidian/60 rounded-xl p-4">
        {/* Animated cursor */}
        {cursorVisible && (
          <svg
            className="absolute z-20 transition-all duration-500 ease-out"
            style={{ left: cursorPos.x, top: cursorPos.y }}
            width="16" height="20" viewBox="0 0 16 20" fill="none"
          >
            <path d="M0 0L12 9L5 10L8 20L5 18L2 10L0 12V0Z" fill="#C9A84C" />
          </svg>
        )}
        <div className="font-mono text-xs text-ivory/40 mb-3">Rebalance Schedule</div>
        <div className="flex gap-2 mb-4">
          {days.map((d, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono transition-all duration-300 ${
                activeDay === i
                  ? "bg-champagne text-obsidian font-bold"
                  : "bg-slate/40 text-ivory/40"
              } ${pressing === i ? "scale-90" : ""}`}
            >
              {d}
            </div>
          ))}
        </div>
        <button
          className={`font-mono text-xs px-4 py-2 rounded-lg transition-all duration-300 ${
            saved ? "bg-champagne text-obsidian" : "bg-slate/40 text-ivory/40"
          }`}
        >
          {saved ? "Saved ✓" : "Save Protocol"}
        </button>
      </div>
    </div>
  );
}

function Features() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feature-card", {
        y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="intelligence" ref={ref} className="py-24 md:py-32 px-6 md:px-16">
      <div className="text-center mb-16">
        <p className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">Core Intelligence</p>
        <h2 className="font-sans font-bold text-3xl md:text-5xl text-ivory tracking-tight">
          Three pillars of <span className="font-serif italic text-champagne">precision</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="feature-card"><DiagnosticShuffler /></div>
        <div className="feature-card"><TelemetryTypewriter /></div>
        <div className="feature-card"><CursorScheduler /></div>
      </div>
    </section>
  );
}

/* ───────────────────── PHILOSOPHY ───────────────────── */
function Philosophy() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".phil-line", {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-32 md:py-44 px-6 md:px-16 bg-slate overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=60"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <p className="phil-line text-ivory/40 text-xl md:text-2xl leading-relaxed mb-8">
          Most wealth management focuses on: chasing returns, reacting to markets, and selling complexity.
        </p>
        <h2 className="phil-line font-serif italic text-4xl md:text-6xl lg:text-7xl text-ivory leading-[1.1] tracking-tight">
          We focus on: <span className="text-champagne">intelligent</span> preservation.
        </h2>
        <p className="phil-line text-ivory/30 text-lg mt-8 max-w-2xl">
          Algorithmic precision. Human discretion. Your wealth, architected for permanence — not performance theatre.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────── PROTOCOL (Sticky Stacking) ───────────────────── */
function ProtocolCard({ step, title, desc, children, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 10%",
        end: "bottom 10%",
        pin: true,
        pinSpacing: index < 2,
      });
    }, ref);
    return () => ctx.revert();
  }, [index]);

  return (
    <div ref={ref} className="h-screen flex items-center justify-center px-6 md:px-16">
      <div className="bg-obsidian border border-slate/40 rounded-[2rem] p-10 md:p-16 max-w-4xl w-full flex flex-col md:flex-row gap-10 items-center shadow-2xl">
        <div className="flex-1">
          <span className="font-mono text-xs text-champagne tracking-widest">STEP {step}</span>
          <h3 className="font-sans font-bold text-3xl md:text-4xl text-ivory mt-3 mb-4 tracking-tight">{title}</h3>
          <p className="text-ivory/40 text-base leading-relaxed">{desc}</p>
        </div>
        <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">{children}</div>
      </div>
    </div>
  );
}

// SVG Animations
function RotatingHelix() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, { rotation: 360, duration: 20, repeat: -1, ease: "none" });
    });
    return () => ctx.revert();
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="w-full h-full">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <circle key={angle} cx={100 + 60 * Math.cos((angle * Math.PI) / 180)} cy={100 + 60 * Math.sin((angle * Math.PI) / 180)} r="8" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.6" />
      ))}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <circle key={`inner-${angle}`} cx={100 + 30 * Math.cos((angle * Math.PI) / 180)} cy={100 + 30 * Math.sin((angle * Math.PI) / 180)} r="4" fill="#C9A84C" opacity="0.3" />
      ))}
      <circle cx="100" cy="100" r="60" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.2" />
      <circle cx="100" cy="100" r="30" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.2" />
    </svg>
  );
}

function ScanningLaser() {
  const lineRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, { attr: { y1: 200, y2: 200 }, duration: 3, repeat: -1, yoyo: true, ease: "power2.inOut" });
    });
    return () => ctx.revert();
  }, []);
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {Array.from({ length: 10 }).map((_, r) =>
        Array.from({ length: 10 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={20 + c * 18} cy={20 + r * 18} r="2" fill="#C9A84C" opacity="0.15" />
        ))
      )}
      <line ref={lineRef} x1="0" y1="0" x2="200" y2="0" stroke="#C9A84C" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function PulsingWaveform() {
  const pathRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(pathRef.current,
        { strokeDashoffset: 1000 },
        { strokeDashoffset: 0, duration: 4, repeat: -1, ease: "none" }
      );
    });
    return () => ctx.revert();
  }, []);
  return (
    <svg viewBox="0 0 200 100" className="w-full h-full">
      <path
        ref={pathRef}
        d="M0,50 Q25,20 50,50 Q75,80 100,50 Q125,20 150,50 Q175,80 200,50"
        fill="none" stroke="#C9A84C" strokeWidth="2" strokeDasharray="1000" opacity="0.6"
      />
      <path d="M0,50 L200,50" stroke="#C9A84C" strokeWidth="0.3" opacity="0.1" />
    </svg>
  );
}

function Protocol() {
  return (
    <section id="protocol" className="bg-obsidian">
      <div className="text-center py-20 px-6">
        <p className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">The Protocol</p>
        <h2 className="font-sans font-bold text-3xl md:text-5xl text-ivory tracking-tight">
          How <span className="font-serif italic text-champagne">Aurelian</span> works
        </h2>
      </div>
      <ProtocolCard step="01" title="Ingest & Analyse" desc="We connect to your existing portfolios, custodians, and data feeds. Our models build a complete financial topology in under 60 seconds." index={0}>
        <RotatingHelix />
      </ProtocolCard>
      <ProtocolCard step="02" title="Monitor & Signal" desc="Continuous scanning across 14,000+ instruments. When correlations shift or risk surfaces, you know instantly — not after the fact." index={1}>
        <ScanningLaser />
      </ProtocolCard>
      <ProtocolCard step="03" title="Execute & Optimise" desc="Automated rebalancing protocols execute with institutional precision. Tax-loss harvesting, drift correction, and liquidity management — all handled." index={2}>
        <PulsingWaveform />
      </ProtocolCard>
    </section>
  );
}

/* ───────────────────── PRICING WITH STRIPE ───────────────────── */
function PricingCard({ name, price, period, features, popular, priceId }) {
  const handleCheckout = async () => {
    // In production, this would call your backend to create a Stripe Checkout session
    // For demo, we show the Stripe integration pattern
    try {
      const stripe = await loadStripe("pk_test_placeholder");
      // In production: const response = await fetch('/api/create-checkout-session', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ priceId })
      // });
      // const { sessionId } = await response.json();
      // await stripe.redirectToCheckout({ sessionId });
      alert(`Stripe Checkout would redirect for: ${name} plan (${priceId})\n\nIntegrate your Stripe secret key and create a checkout session endpoint to go live.`);
    } catch (err) {
      console.error("Stripe error:", err);
    }
  };

  return (
    <div className={`rounded-[2rem] p-8 md:p-10 flex flex-col transition-all duration-300 ${
      popular
        ? "bg-champagne text-obsidian scale-[1.02] ring-2 ring-champagne/50 shadow-2xl shadow-champagne/10"
        : "bg-ivory/[0.03] border border-slate/30 text-ivory"
    }`}>
      {popular && (
        <div className="flex items-center gap-1 mb-4">
          <Star size={14} fill="currentColor" />
          <span className="font-mono text-xs uppercase tracking-wider font-bold">Most Popular</span>
        </div>
      )}
      <h3 className="font-sans font-bold text-2xl mb-2">{name}</h3>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="font-sans font-bold text-4xl">{price}</span>
        <span className={`text-sm ${popular ? "text-obsidian/60" : "text-ivory/40"}`}>/{period}</span>
      </div>
      <div className={`h-px my-6 ${popular ? "bg-obsidian/10" : "bg-slate/30"}`} />
      <ul className="flex flex-col gap-3 flex-1 mb-8">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <Check size={16} className={`mt-0.5 flex-shrink-0 ${popular ? "text-obsidian" : "text-champagne"}`} />
            <span className={popular ? "text-obsidian/80" : "text-ivory/60"}>{f}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={handleCheckout}
        className={`magnetic-btn w-full py-4 rounded-full font-semibold text-sm relative z-10 ${
          popular
            ? "bg-obsidian text-ivory"
            : "bg-champagne text-obsidian"
        }`}
      >
        <span className={`btn-bg rounded-full ${popular ? "bg-slate" : "bg-ivory"}`} />
        <span className="relative z-10 flex items-center justify-center gap-2">
          Get Started <ChevronRight size={16} />
        </span>
      </button>
    </div>
  );
}

function Pricing() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-obsidian">
      <div className="text-center mb-16">
        <p className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">Membership</p>
        <h2 className="font-sans font-bold text-3xl md:text-5xl text-ivory tracking-tight">
          Select your <span className="font-serif italic text-champagne">tier</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div className="pricing-card">
          <PricingCard
            name="Essential"
            price="$299"
            period="month"
            priceId="price_essential_monthly"
            features={[
              "Portfolio diagnostics (3 accounts)",
              "Daily market telemetry digest",
              "Monthly rebalancing",
              "Email support",
            ]}
          />
        </div>
        <div className="pricing-card">
          <PricingCard
            name="Performance"
            price="$799"
            period="month"
            priceId="price_performance_monthly"
            popular
            features={[
              "Unlimited portfolio accounts",
              "Real-time telemetry streaming",
              "Weekly automated rebalancing",
              "Tax-loss harvesting",
              "Priority concierge support",
              "Custom risk parameters",
            ]}
          />
        </div>
        <div className="pricing-card">
          <PricingCard
            name="Enterprise"
            price="Custom"
            period="year"
            priceId="price_enterprise_annual"
            features={[
              "Multi-entity portfolio architecture",
              "Dedicated infrastructure",
              "Custom algorithm development",
              "Regulatory compliance suite",
              "White-glove onboarding",
            ]}
          />
        </div>
      </div>
      <p className="text-center mt-8 text-ivory/30 font-mono text-xs">
        Secure payments powered by Stripe. Cancel anytime.
      </p>
    </section>
  );
}

/* ───────────────────── FOOTER ───────────────────── */
function Footer() {
  return (
    <footer className="bg-slate rounded-t-[4rem] px-6 md:px-16 pt-20 pb-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-1">
          <h4 className="font-sans font-bold text-2xl text-ivory mb-3">Aurelian</h4>
          <p className="text-ivory/30 text-sm leading-relaxed">Private wealth intelligence for the discerning investor.</p>
        </div>
        <div>
          <h5 className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">Platform</h5>
          {["Intelligence", "Protocol", "Pricing", "Security"].map((l) => (
            <a key={l} href="#" className="block text-ivory/40 text-sm mb-2 hover:text-champagne transition-colors lift">{l}</a>
          ))}
        </div>
        <div>
          <h5 className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">Company</h5>
          {["About", "Careers", "Press", "Contact"].map((l) => (
            <a key={l} href="#" className="block text-ivory/40 text-sm mb-2 hover:text-champagne transition-colors lift">{l}</a>
          ))}
        </div>
        <div>
          <h5 className="font-mono text-xs text-champagne uppercase tracking-widest mb-4">Legal</h5>
          {["Privacy Policy", "Terms of Service", "Compliance", "Disclosures"].map((l) => (
            <a key={l} href="#" className="block text-ivory/40 text-sm mb-2 hover:text-champagne transition-colors lift">{l}</a>
          ))}
        </div>
      </div>
      <div className="border-t border-ivory/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-ivory/20 text-xs">&copy; 2026 Aurelian Capital. All rights reserved. Built by Ruphak Varmaa.</p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
          <span className="font-mono text-xs text-ivory/30">All Systems Operational</span>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────── APP ───────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <NoiseOverlay />
      <Navbar scrolled={scrolled} />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </>
  );
}
