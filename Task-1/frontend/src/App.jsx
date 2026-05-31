import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  FaBars,
  FaBolt,
  FaChevronRight,
  FaCircleNodes,
  FaPaperPlane,
  FaPlay,
  FaVolumeHigh,
  FaVolumeXmark,
  FaXmark
} from 'react-icons/fa6';
import {
  assistantPrompts,
  features,
  milestones,
  navItems,
  socials,
  stats,
  technologies,
  testimonials,
  FaUserAstronaut
} from './data';

gsap.registerPlugin(ScrollTrigger);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const HologramScene = lazy(() => import('./components/HologramScene.jsx'));

function MatrixRain() {
  const columns = useMemo(() => Array.from({ length: 52 }, (_, i) => ({ id: i, delay: Math.random() * 5, left: `${i * 2}%` })), []);
  return (
    <div className="matrix-rain" aria-hidden="true">
      {columns.map((column) => (
        <span key={column.id} style={{ left: column.left, animationDelay: `${column.delay}s` }}>101101 AI CYBER-X 0101</span>
      ))}
    </div>
  );
}

function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-3">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-lg border border-cyan/20 bg-void/55 px-4 py-3 shadow-neon backdrop-blur-2xl">
        <a href="#home" className="font-display text-xl font-black tracking-[0.18em] text-cyan">CYBER-X</a>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`} className={`nav-link ${active === item ? 'active' : ''}`}>
              {item}
            </a>
          ))}
        </div>
        <button className="icon-btn md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-2 grid max-w-7xl gap-2 rounded-lg border border-cyan/20 bg-void/90 p-3 backdrop-blur-xl md:hidden">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm uppercase tracking-[0.18em] text-slate-200">
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title reveal">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.35 });
  const [active, setActive] = useState('Home');
  const [sound, setSound] = useState(false);
  const cursorRef = useRef(null);
  const [assistantIndex, setAssistantIndex] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.08
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const anchorScroll = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = anchor.getAttribute('href');
      if (!target || target === '#') return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -84, duration: 1.25 });
      window.history.pushState(null, '', target);
    };

    lenis.on('scroll', ScrollTrigger.update);
    rafId = requestAnimationFrame(raf);
    document.addEventListener('click', anchorScroll);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', anchorScroll);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const glow = cursorRef.current;
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return undefined;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let rafId = 0;

    const move = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const render = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      glow.style.transform = `translate3d(${current.x - 220}px, ${current.y - 220}px, 0)`;
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', move, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase().replaceAll(' ', '-'))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        setActive(navItems.find((item) => item.toLowerCase().replaceAll(' ', '-') === visible.target.id) || 'Home');
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.12, 0.35, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 42, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 84%', once: true } });
      });
      gsap.fromTo('.timeline-line', { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '.timeline-wrap', start: 'top 72%', end: 'bottom 28%', scrub: 0.7 } });
    });
    return () => context.revert();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setAssistantIndex((index) => (index + 1) % assistantPrompts.length), 2400);
    return () => clearInterval(timer);
  }, []);

  const submitContact = async (event) => {
    event.preventDefault();
    setStatus('Transmitting...');
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Transmission failed');
      setStatus('Signal received. Enhancement team notified.');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-void text-white">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <MatrixRain />
      <div ref={cursorRef} className="cursor-glow" />
      <Navbar active={active} />

      <section id="home" className="hero relative min-h-screen">
        <div className="absolute inset-0 cyber-grid" />
        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 pb-12 pt-28 lg:grid-cols-[1fr_0.92fr]">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }} className="relative z-10">
            <div className="hud-badge"><FaCircleNodes /> Neural link active</div>
            <h1 className="mt-6 max-w-5xl font-display text-4xl font-black uppercase leading-tight text-white sm:text-6xl lg:text-7xl">
              THE FUTURE ISN'T COMING. <span>IT'S ALREADY INSIDE YOU.</span>
            </h1>
            <p className="typing mt-6 max-w-2xl text-lg text-slate-200 sm:text-xl">
              Enhance Human Potential Through Artificial Intelligence And Cybernetic Evolution.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="primary-btn"><FaBolt /> Activate Interface</a>
              <a href="#technology" className="secondary-btn"><FaPlay /> Explore Technology</a>
            </div>
          </motion.div>
          <div className="scene-wrap reveal">
            <div className="absolute inset-8 rounded-full border border-cyan/20 shadow-neon" />
            <Suspense fallback={<div className="scene-loader">Loading hologram</div>}>
              <HologramScene />
            </Suspense>
          </div>
        </div>
      </section>

      <section id="technology" className="section">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
            <SectionTitle eyebrow="Evolution Protocol" title="Human Evolution Reimagined" text="CYBER-X blends neural AI, quantum compute, and biometric robotics into a responsive augmentation layer that amplifies perception, movement, and cognition without losing the human signal." />
            <div className="mt-8 grid grid-cols-2 gap-3">
              {stats.map(([value, label]) => (
                <div className="stat-card" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bio-panel reveal">
            <div className="face-scan"><FaUserAstronaut /></div>
            <div className="scan-lines" />
            <div className="bio-copy">
              <span>Bio-Digital Sync</span>
              <strong>97.8%</strong>
              <p>Adaptive nanofiber pathways calibrate your physical feedback with machine intelligence in real time.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section">
        <SectionTitle eyebrow="Cyborg Capabilities" title="Six Systems. One Enhanced Human." text="Every module is designed for speed, clarity, resilience, and cinematic precision." />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text, Icon]) => (
            <motion.article whileHover={{ y: -8, rotateX: 3, rotateY: -3 }} transition={{ type: 'spring', stiffness: 180, damping: 20 }} className="feature-card reveal" key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Technology Showcase" title="Advanced Intelligence Stack" />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-4 md:grid-cols-2 xl:grid-cols-3">
          {technologies.map(([title, text, Icon]) => (
            <motion.div whileHover={{ rotate: 1, scale: 1.018 }} transition={{ type: 'spring', stiffness: 170, damping: 22 }} className="tech-card reveal" key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <FaChevronRight />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section timeline-wrap">
        <SectionTitle eyebrow="2025 - 2035" title="The Enhancement Timeline" />
        <div className="timeline mx-auto mt-12 max-w-5xl px-4">
          <div className="timeline-line" />
          {milestones.map(([year, title, text]) => (
            <div className="timeline-item reveal" key={year}>
              <span>{year}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="ai-systems" className="section">
        <SectionTitle eyebrow="AI Dashboard Preview" title="Live Neural Command Center" />
        <div className="dashboard reveal mx-auto mt-12 max-w-7xl">
          <div className="dash-header"><span>CYBER-X OS</span><strong>LIVE</strong></div>
          <div className="dash-grid">
            <div className="chart-card large"><h3>Neural Activity</h3><div className="bars">{[45, 70, 54, 90, 66, 86, 74].map((height) => <i key={height} style={{ height: `${height}%` }} />)}</div></div>
            <div className="chart-card"><h3>AI Performance</h3><strong>99.9%</strong><p>Predictive model confidence</p></div>
            <div className="chart-card"><h3>Enhancement Status</h3><strong>ACTIVE</strong><p>Body sync stable</p></div>
            <div className="chart-card wide"><h3>System Analytics</h3><div className="wave" /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Operator Signals" title="Trusted By Enhanced Humans" />
        <div className="testimonial-track mt-12">
          {[...testimonials, ...testimonials].map(([name, role, quote], index) => (
            <article className="testimonial-card" key={`${name}-${index}`}>
              <div className="avatar">{name.slice(0, 1)}</div>
              <p>"{quote}"</p>
              <strong>{name}</strong>
              <span>{role}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionTitle eyebrow="Contact" title="Activate Your Interface" text="Send your access request into the CYBER-X network. The backend follows MVC structure and persists messages to MongoDB Atlas when configured." />
          <form onSubmit={submitContact} className="contact-form reveal">
            <input required minLength="2" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" />
            <input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" />
            <textarea required minLength="10" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Message" />
            <button className="primary-btn" type="submit"><FaPaperPlane /> Transmit Signal</button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </section>

      <button className="sound-toggle" onClick={() => setSound((value) => !value)} aria-label="Toggle futuristic sound">
        {sound ? <FaVolumeHigh /> : <FaVolumeXmark />}
      </button>
      <aside className="ai-widget">
        <div className="ai-orb" />
        <div><strong>JARVIS NODE</strong><span>{assistantPrompts[assistantIndex]}</span></div>
      </aside>

      <footer className="footer">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4">
          <div><h3>CYBER-X</h3><p>Human-machine evolution for the age of intelligent bodies.</p></div>
          <div><h4>Quick Links</h4>{navItems.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`}>{item}</a>)}</div>
          <div><h4>Social</h4>{socials.map((item) => <a key={item} href="#home">{item}</a>)}</div>
          <div><h4>Newsletter</h4><div className="newsletter"><input placeholder="neural@email.com" /><button><FaChevronRight /></button></div></div>
        </div>
        <p className="copyright">Copyright 2026 CYBER-X. All systems reserved.</p>
      </footer>
    </main>
  );
}

export default App;
