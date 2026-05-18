'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hero from '@/components/ui/animated-shader-hero';

/* ─── DATA ───────────────────────────────────────────── */
const services = [
  { num: '01', name: 'Brand Launches', desc: 'Immersive reveal experiences that build anticipation and make your product introduction unforgettable.' },
  { num: '02', name: 'Corporate Events', desc: 'Strategic gatherings that strengthen culture, reward teams, and communicate vision with elegance.' },
  { num: '03', name: 'Private Celebrations', desc: 'Bespoke personal events designed around your story — intimate, lavish, and completely your own.' },
  { num: '04', name: 'Weddings & Milestones', desc: 'Once-in-a-lifetime ceremonies and celebrations produced with the precision they deserve.' },
  { num: '05', name: 'Product Activations', desc: 'Multi-sensory brand activations that create genuine engagement and lasting impressions.' },
  { num: '06', name: 'Gala Dinners', desc: 'Black-tie evenings of refinement — every table, every light, every moment considered.' },
  { num: '07', name: 'Conferences & Summits', desc: 'High-impact professional events that elevate your brand and inspire every attendee.' },
  { num: '08', name: 'Experiential Marketing', desc: 'Campaigns with physical presence — spaces and moments that make your audience feel something real.' },
];

const portfolioItems = [
  { id: 1, title: 'The Midnight Gala',      type: 'Gala Dinner',          year: '2025', category: 'lifestyle',  bg: 'linear-gradient(135deg,#1c1510 0%,#0e0e0e 100%)', label: 'midnight-gala.jpg' },
  { id: 2, title: 'Lumina Brand Launch',    type: 'Product Launch',        year: '2025', category: 'brand',     bg: 'linear-gradient(135deg,#141018 0%,#0e0e0e 100%)', label: 'lumina-launch.jpg' },
  { id: 3, title: 'The Garden Affair',      type: 'Private Celebration',   year: '2024', category: 'private',   bg: 'linear-gradient(135deg,#10180f 0%,#0e0e0e 100%)', label: 'garden-affair.jpg' },
  { id: 4, title: 'Summit After Dark',      type: 'Corporate Event',       year: '2024', category: 'corporate', bg: 'linear-gradient(135deg,#181410 0%,#0e0e0e 100%)', label: 'summit-after-dark.jpg' },
  { id: 5, title: 'Maison Holiday Dinner',  type: 'Lifestyle Event',       year: '2024', category: 'lifestyle', bg: 'linear-gradient(135deg,#14101a 0%,#0e0e0e 100%)', label: 'maison-holiday.jpg' },
  { id: 6, title: 'Golden Hour Wedding',    type: 'Wedding / Milestone',   year: '2023', category: 'wedding',   bg: 'linear-gradient(135deg,#1a1810 0%,#0e0e0e 100%)', label: 'golden-hour-wedding.jpg' },
];

const hScrollCards = [
  { title: 'The Midnight Gala',     type: 'Gala Dinner',        bg: 'linear-gradient(135deg,#1a1410,#0e0e0e)', label: 'Event Photo 1' },
  { title: 'Lumina Brand Launch',   type: 'Product Launch',     bg: 'linear-gradient(135deg,#141018,#0e0e0e)', label: 'Event Photo 2' },
  { title: 'The Garden Affair',     type: 'Private Celebration',bg: 'linear-gradient(135deg,#10180f,#0e0e0e)', label: 'Event Photo 3' },
  { title: 'Summit After Dark',     type: 'Corporate Event',    bg: 'linear-gradient(135deg,#181410,#0e0e0e)', label: 'Event Photo 4' },
  { title: 'Maison Holiday Dinner', type: 'Lifestyle Event',    bg: 'linear-gradient(135deg,#14101a,#0e0e0e)', label: 'Event Photo 5' },
  { title: 'Golden Hour Wedding',   type: 'Wedding / Milestone',bg: 'linear-gradient(135deg,#1a1810,#0e0e0e)', label: 'Event Photo 6' },
];

const clients = ['Client One', 'Client Two', 'Client Three', 'Client Four', 'Client Five', 'Client Six', 'Client Seven', 'Client Eight'];

const processSteps = [
  { num: '01', name: 'Discover', desc: 'We understand your goals, audience, budget, and desired emotional impact. Every event begins with listening — and asking the right questions before anything is designed.' },
  { num: '02', name: 'Design',   desc: 'We craft the concept, creative direction, guest journey, styling, and experience flow. This is where your event gets its personality, its rhythm, and its visual identity.' },
  { num: '03', name: 'Produce',  desc: 'We coordinate suppliers, logistics, timelines, technical requirements, and on-site execution. Every moving part is tracked and managed so nothing is left to chance.' },
  { num: '04', name: 'Deliver',  desc: 'We manage the event day with precision so every moment feels seamless. You experience your event as a guest — we carry every detail behind the scenes.' },
];

const values = [
  { num: '01', name: 'Precision',   desc: 'Every detail should feel intentional. Nothing is left to chance — every choice exists for a reason, visible or not.' },
  { num: '02', name: 'Atmosphere',  desc: 'The room should say something before anyone speaks. The air, the light, the sound — they set the tone before the first word is said.' },
  { num: '03', name: 'Flow',        desc: 'Great events are felt through rhythm, pacing, and ease. The guest should move through it naturally — never confused, never waiting.' },
  { num: '04', name: 'Memory',      desc: 'The goal is not just attendance. It is emotional recall. Events that stay with people long after they leave are the ones we\'re proud of.' },
];

const filters = ['all', 'brand', 'corporate', 'private', 'wedding', 'lifestyle'];

/* ─── ICON SVG ───────────────────────────────────────── */
const ImgIcon = () => (
  <svg viewBox="0 0 32 32" style={{ width: 32, height: 32, stroke: 'rgba(200,169,106,0.3)', fill: 'none', strokeWidth: 1, margin: '0 auto 12px', display: 'block' }}>
    <rect x="2" y="8" width="28" height="20" rx="2" />
    <circle cx="11" cy="16" r="3" />
    <path d="M2 24l7-6 6 4 5-7 10 9" />
  </svg>
);

/* ─── PAGE ───────────────────────────────────────────── */
export default function Home() {
  const [loaderHidden, setLoaderHidden]   = useState(false);
  const [navScrolled, setNavScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [activeFilter, setActiveFilter]   = useState('all');
  const [openStep, setOpenStep]           = useState<number | null>(0);
  const [formDone, setFormDone]           = useState(false);

  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  /* loader */
  useEffect(() => {
    const t = setTimeout(() => setLoaderHidden(true), 1800);
    return () => clearTimeout(t);
  }, []);

  /* cursor */
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0, sx = 0, sy = 0;
    let raf: number;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = mx + 'px'; dotRef.current.style.top = my + 'px'; }
    };
    const tick = () => {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      sx += (mx - sx) * 0.06; sy += (my - sy) * 0.06;
      if (ringRef.current) { ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px'; }
      if (spotRef.current) { spotRef.current.style.left = sx + 'px'; spotRef.current.style.top = sy + 'px'; }
      raf = requestAnimationFrame(tick);
    };
    document.addEventListener('mousemove', onMove);
    tick();
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  /* cursor hover classes */
  useEffect(() => {
    const addCard = () => document.body.classList.add('hovering-card');
    const delCard = () => document.body.classList.remove('hovering-card');
    const addBtn  = () => document.body.classList.add('hovering-btn');
    const delBtn  = () => document.body.classList.remove('hovering-btn');
    document.querySelectorAll('.portfolio-card,.service-card,.testimonial-card,.h-scroll-card').forEach(el => {
      el.addEventListener('mouseenter', addCard); el.addEventListener('mouseleave', delCard);
    });
    document.querySelectorAll('.btn-primary,.btn-secondary,.btn-cta,.btn-submit,.nav-cta,.filter-btn').forEach(el => {
      el.addEventListener('mouseenter', addBtn); el.addEventListener('mouseleave', delBtn);
    });
  }, []);

  /* nav scroll */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* scroll reveal */
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.manifesto-title').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* count-up */
  useEffect(() => {
    const animate = (el: Element, target: number) => {
      let start = 0;
      const step = (ts: number) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / 1800, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toString();
        if (p < 1) requestAnimationFrame(step); else el.textContent = target.toString();
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animate(e.target, parseInt(e.target.getAttribute('data-target') || '0')); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    document.querySelectorAll('.count-up').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* horizontal scroll drag */
  useEffect(() => {
    const el = document.querySelector('.h-scroll-container') as HTMLElement;
    if (!el) return;
    let down = false, startX = 0, left = 0;
    const onDown = (e: MouseEvent) => { down = true; startX = e.pageX - el.offsetLeft; left = el.scrollLeft; el.style.cursor = 'grabbing'; };
    const onUp   = () => { down = false; el.style.cursor = ''; };
    const onMove = (e: MouseEvent) => { if (!down) return; e.preventDefault(); el.scrollLeft = left - (e.pageX - el.offsetLeft - startX) * 1.5; };
    el.addEventListener('mousedown', onDown); el.addEventListener('mouseleave', onUp);
    el.addEventListener('mouseup', onUp);     el.addEventListener('mousemove', onMove);
    return () => { el.removeEventListener('mousedown', onDown); el.removeEventListener('mouseleave', onUp); el.removeEventListener('mouseup', onUp); el.removeEventListener('mousemove', onMove); };
  }, []);

  /* magnetic buttons */
  useEffect(() => {
    const btns = document.querySelectorAll<HTMLElement>('.btn-primary,.btn-secondary,.btn-cta');
    const onMove = (e: MouseEvent) => {
      const btn = e.currentTarget as HTMLElement;
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
    };
    const onLeave = (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.transform = ''; };
    btns.forEach(b => { b.addEventListener('mousemove', onMove as EventListener); b.addEventListener('mouseleave', onLeave as EventListener); });
    return () => btns.forEach(b => { b.removeEventListener('mousemove', onMove as EventListener); b.removeEventListener('mouseleave', onLeave as EventListener); });
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setFormDone(true); };

  const toggleStep = (i: number) => setOpenStep(prev => prev === i ? null : i);

  const visiblePortfolio = portfolioItems.filter(p => activeFilter === 'all' || p.category === activeFilter);

  return (
    <>
      {/* ── LOADER ───────────────────────────────────── */}
      <div id="loader" className={loaderHidden ? 'hidden' : ''} style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#050505', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loader-logo" style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '0.04em', marginBottom: 40 }}>
          ARPO<span style={{ color: '#C8A96A' }}>.</span>
        </div>
        <div className="loader-bar" style={{ width: 200, height: 1, background: '#1a1a1a', overflow: 'hidden' }}>
          <div className="loader-bar-fill" style={{ height: '100%', background: '#C8A96A' }} />
        </div>
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A8A29A', marginTop: 20 }}>
          Preparing the experience
        </div>
      </div>

      {/* ── CURSOR ───────────────────────────────────── */}
      <div id="cursor-spotlight" ref={spotRef} />
      <div id="cursor-ring"      ref={ringRef} />
      <div id="cursor-dot"       ref={dotRef}  />

      {/* ── GRAIN ────────────────────────────────────── */}
      <div id="grain" />

      {/* ── NAV ──────────────────────────────────────── */}
      <nav id="main-nav" className={navScrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-logo">ARPO <span>Events</span></a>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#portfolio">Events</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#clients">Clients</a>
          <a href="#services">Services</a>
          <a href="#process">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-cta" onClick={e => { e.preventDefault(); scrollTo('contact'); }}>Plan an Event</a>
        <button className="nav-hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE MENU ──────────────────────────────── */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {['Home', 'Portfolio', 'Clients', 'Services', 'Process', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileOpen(false)}>{l}</a>
        ))}
        <a href="#contact" className="nav-cta" style={{ marginTop: 16 }} onClick={() => setMobileOpen(false)}>Plan an Event</a>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* HERO — animated-shader-hero component          */}
      {/* ══════════════════════════════════════════════ */}
      <Hero
        trustBadge={{
          text: 'Brand launches · Corporate events · Private celebrations · Lifestyle experiences',
          icons: ['✦'],
        }}
        headline={{ line1: 'Launch your', line2: 'event into orbit.' }}
        subtitle="ARPO Events creates cinematic, high-touch experiences for brands, companies, and private clients — from intimate gatherings to large-scale productions."
        buttons={{
          primary:   { text: 'Plan an Event',   onClick: () => scrollTo('contact') },
          secondary: { text: 'View Portfolio',  onClick: () => scrollTo('portfolio') },
        }}
      />

      {/* ══════════════════════════════════════════════ */}
      {/* MANIFESTO                                      */}
      {/* ══════════════════════════════════════════════ */}
      <section id="manifesto">
        <div className="manifesto-inner">
          <div className="section-label reveal">Our Philosophy</div>
          <h2 className="manifesto-title" id="manifesto-title">
            <span className="line"><span className="line-inner">We don&apos;t just organize events.</span></span>
            <span className="line"><span className="line-inner">We choreograph</span></span>
            <span className="line" style={{ color: 'var(--gold)', fontStyle: 'italic' }}><span className="line-inner">moments.</span></span>
          </h2>
          <div className="manifesto-rule reveal" />
          <p className="manifesto-body reveal stagger-1">
            Every detail matters — the lighting, the pacing, the guest flow, the emotion in the room. ARPO Events brings together strategy, creativity, logistics, and production to create experiences that people remember long after the night ends.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* SERVICES                                       */}
      {/* ══════════════════════════════════════════════ */}
      <section id="services">
        <div className="container">
          <div className="services-header">
            <div className="section-label reveal">What We Create</div>
            <h2 className="reveal stagger-1">Our Specialties</h2>
          </div>
          <div className="services-grid reveal stagger-2">
            {services.map(s => (
              <div key={s.num} className="service-card">
                <div className="service-card-border" />
                <div className="service-num">{s.num}</div>
                <div className="service-name">{s.name}</div>
                <p className="service-desc">{s.desc}</p>
                <span className="service-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* FEATURED HORIZONTAL SCROLL                     */}
      {/* ══════════════════════════════════════════════ */}
      <section id="featured-scroll">
        <div className="featured-scroll-label">
          <div className="section-label reveal">Featured Moments</div>
        </div>
        <div className="h-scroll-container">
          <div className="h-scroll-track">
            {hScrollCards.map((c, i) => (
              <div key={i} className="h-scroll-card" style={{ background: c.bg }}>
                {/* REPLACE: swap background with real event photo */}
                <div className="h-scroll-card-placeholder">{c.label}</div>
                <div className="h-scroll-card-overlay">
                  <div className="h-scroll-card-type">{c.type}</div>
                  <div className="h-scroll-card-title">{c.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* PORTFOLIO                                      */}
      {/* ══════════════════════════════════════════════ */}
      <section id="portfolio">
        <div className="container">
          <div className="portfolio-header">
            <div className="section-label reveal">Selected Work</div>
            <h2 className="reveal stagger-1">Selected Events</h2>
            <div className="portfolio-filters reveal stagger-2">
              {filters.map(f => (
                <button
                  key={f}
                  className={`filter-btn${activeFilter === f ? ' active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="portfolio-grid">
            {visiblePortfolio.map((p, i) => (
              <div key={p.id} className={`portfolio-card reveal stagger-${i + 1}`}>
                <div className="portfolio-card-img">
                  <div className="portfolio-img-placeholder">
                    {/* REPLACE: swap background + add <img> with real event photo */}
                    <div className="portfolio-img-bg" style={{ background: p.bg }} />
                    <div className="portfolio-img-label">
                      <ImgIcon />
                      Replace: {p.label}
                    </div>
                  </div>
                </div>
                <div className="portfolio-card-overlay">
                  <div className="portfolio-type">{p.type}</div>
                  <div className="portfolio-title">{p.title}</div>
                  <div className="portfolio-year">{p.year}</div>
                  <div className="portfolio-view">View Case Study</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* CASE STUDY                                     */}
      {/* ══════════════════════════════════════════════ */}
      <section id="case-study">
        <div className="container">
          <div className="case-study-inner">
            <div className="case-study-left reveal-left">
              <div className="case-study-eyebrow">Featured Case Study</div>
              <h2 className="case-study-title">From concept<br />to curtain call.</h2>
              <div className="case-study-event-name">— Lumina Brand Launch</div>
              <p className="case-study-desc">
                A full-scale product launch experience designed to move guests from anticipation to reveal, with immersive lighting, curated guest flow, live entertainment, and branded spatial storytelling.
              </p>
              <div className="case-stats">
                <div className="case-stat">
                  <div className="case-stat-number"><span className="count-up" data-target="350">0</span><span>+</span></div>
                  <div className="case-stat-label">Guests welcomed</div>
                </div>
                <div className="case-stat">
                  <div className="case-stat-number"><span className="count-up" data-target="6">0</span></div>
                  <div className="case-stat-label">Weeks of production</div>
                </div>
                <div className="case-stat">
                  <div className="case-stat-number"><span className="count-up" data-target="18">0</span></div>
                  <div className="case-stat-label">Branded touchpoints</div>
                </div>
                <div className="case-stat">
                  <div className="case-stat-number" style={{ fontSize: '1.4rem' }}>Product<br />Launch</div>
                  <div className="case-stat-label">Event type</div>
                </div>
              </div>
            </div>
            <div className="case-study-right reveal-right">
              {/* REPLACE: swap each cs-placeholder with <img src="..." /> */}
              <div className="case-img-block">
                <div className="cs-placeholder" style={{ background: 'linear-gradient(135deg,#1c1614,#0e0e0e)' }}>Replace: Venue overview photo</div>
              </div>
              <div className="case-img-block">
                <div className="cs-placeholder" style={{ background: 'linear-gradient(135deg,#14141c,#0e0e0e)' }}>Replace: Reveal moment photo</div>
              </div>
              <div className="case-img-block">
                <div className="cs-placeholder" style={{ background: 'linear-gradient(135deg,#181614,#0e0e0e)' }}>Replace: Guests / atmosphere photo</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* CLIENTS                                        */}
      {/* ══════════════════════════════════════════════ */}
      <section id="clients">
        <div className="container">
          <div className="clients-header">
            <div className="section-label reveal">Client Roster</div>
            <h2 className="reveal stagger-1">Trusted by brands,<br />teams, and private hosts.</h2>
          </div>
        </div>
        {/* REPLACE: swap client logo text with <img> tags for real logos */}
        <div className="marquee-container">
          <div className="marquee-track">
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="client-logo">
                <div className="client-logo-inner">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════ */}
      {/* PROCESS                                        */}
      {/* ══════════════════════════════════════════════ */}
      <section id="process">
        <div className="container">
          <div className="process-header">
            <div className="section-label reveal">Our Approach</div>
            <h2 className="reveal stagger-1">How We Bring<br />It to Life</h2>
          </div>
          <div className="process-steps reveal stagger-2">
            {processSteps.map((s, i) => (
              <div key={i} className={`process-step${openStep === i ? ' open' : ''}`}>
                <div className="process-step-header" onClick={() => toggleStep(i)}>
                  <div className="process-step-left">
                    <span className="process-step-num">{s.num}</span>
                    <span className="process-step-name">{s.name}</span>
                  </div>
                  <div className="process-step-icon">+</div>
                </div>
                <div className="process-step-body">
                  <p className="process-step-content">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* VALUES                                         */}
      {/* ══════════════════════════════════════════════ */}
      <section id="values">
        <div className="container">
          <div className="values-header">
            <div className="section-label reveal">Our Beliefs</div>
            <h2 className="reveal stagger-1">What We Believe</h2>
          </div>
          <div className="values-list reveal stagger-2">
            {values.map(v => (
              <div key={v.num} className="value-row">
                <div className="value-num">{v.num}</div>
                <div className="value-name">{v.name}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* TESTIMONIALS                                   */}
      {/* ══════════════════════════════════════════════ */}
      <section id="testimonials">
        <div className="container">
          <div className="testimonials-header">
            <div className="section-label reveal">Social Proof</div>
            <h2 className="reveal stagger-1">What Clients<br />Remember</h2>
          </div>
          <div className="testimonials-track">
            {[
              { quote: '"ARPO understood the feeling we wanted and translated it into every detail — from the lighting to the very last moment of the evening."', initials: 'CL', name: 'Client Name',       role: 'Brand / Company',       delay: '' },
              { quote: '"The event felt seamless from start to finish. Our guests still talk about it — and that\'s exactly what we were hoping for."',            initials: 'PC', name: 'Private Client',      role: 'Celebration · 2024',    delay: 'stagger-2' },
              { quote: '"They made a complex production feel effortless. The team was calm, creative, and ahead of every problem before it arrived."',              initials: 'CP', name: 'Corporate Partner',   role: 'Annual Summit · 2024',  delay: 'stagger-4' },
            ].map((t, i) => (
              <div key={i} className={`testimonial-card reveal ${t.delay}`}>
                <div className="testimonial-card-border" />
                {/* REPLACE: add real client name, role, and optionally a photo */}
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-client">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* CTA                                            */}
      {/* ══════════════════════════════════════════════ */}
      <section id="cta">
        <div className="cta-bg" />
        <div className="cta-sweep" />
        <div className="container cta-inner">
          <div className="section-label reveal" style={{ justifyContent: 'center' }}>Get Started</div>
          <h2 className="cta-title reveal stagger-1">
            Let&apos;s create the room<br /><em>everyone remembers.</em>
          </h2>
          <p className="cta-sub reveal stagger-2">
            Tell us what you&apos;re planning. We&apos;ll help shape the concept, experience, and execution.
          </p>
          <button className="btn-cta reveal stagger-3" onClick={() => scrollTo('contact')}>
            Start Planning
          </button>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* CONTACT                                        */}
      {/* ══════════════════════════════════════════════ */}
      <section id="contact">
        <div className="container">
          <div className="contact-inner">
            <div className="contact-left reveal-left">
              <div className="section-label">Get in Touch</div>
              <h2>Let&apos;s talk<br />about your event.</h2>
              <p>Share a few details and we&apos;ll get back to you within 48 hours with initial thoughts and next steps.</p>
              {[
                { icon: '✉', label: 'Email',    value: 'hello@arpoevents.com' },
                { icon: '◎', label: 'Instagram', value: '@arpoevents' },
                { icon: '⌘', label: 'Based in',  value: 'Manila, Philippines' },
              ].map(d => (
                <div key={d.label} className="contact-detail">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <div className="contact-detail-text">
                    <div className="label">{d.label}</div>
                    <div>{d.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-right reveal-right">
              {formDone ? (
                <div className="form-success visible">
                  <div style={{ fontSize: '2rem', marginBottom: 16, color: 'var(--gold)' }}>✓</div>
                  Thank you. We&apos;ll be in touch within 48 hours.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input type="text" id="name" name="name" placeholder="Your name" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" name="email" placeholder="hello@yourcompany.com" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="event-type">Event Type</label>
                    <select id="event-type" name="event-type" required defaultValue="">
                      <option value="" disabled>Select event type</option>
                      {['Brand Launch','Corporate Event','Private Celebration','Wedding / Milestone','Product Activation','Gala Dinner','Conference / Summit','Experiential Marketing','Other'].map(o => (
                        <option key={o} value={o.toLowerCase().replace(/ /g,'-')}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="event-date">Estimated Event Date</label>
                      <input type="date" id="event-date" name="event-date" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="guest-count">Estimated Guest Count</label>
                      <input type="text" id="guest-count" name="guest-count" placeholder="e.g. 50–100" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Tell Us More</label>
                    <textarea id="message" name="message" placeholder="Share your vision, concept, or any details that will help us understand what you're planning..." required />
                  </div>
                  <button type="submit" className="btn-submit">Send Inquiry →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* FOOTER                                         */}
      {/* ══════════════════════════════════════════════ */}
      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">ARPO <span>Events</span></div>
              <div className="footer-tagline">Cinematic events, precisely produced.</div>
            </div>
            <div className="footer-links-grid">
              <div className="footer-col">
                <h4>Services</h4>
                {['Brand Launches','Corporate Events','Private Celebrations','Gala Dinners','Weddings & Milestones'].map(l => (
                  <a key={l} href="#services">{l}</a>
                ))}
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                {[['About','#manifesto'],['Portfolio','#portfolio'],['Process','#process'],['Values','#values'],['Contact','#contact']].map(([l,h]) => (
                  <a key={l} href={h}>{l}</a>
                ))}
              </div>
              <div className="footer-col">
                <h4>Connect</h4>
                <a href="mailto:hello@arpoevents.com">hello@arpoevents.com</a>
                <a href="#">@arpoevents</a>
                <a href="#">Instagram</a>
                <a href="#">Manila, Philippines</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2025 ARPO Events. All rights reserved.</div>
            <button className="back-to-top" onClick={() => scrollTo('main-nav')} style={{ background: 'none', border: 'none' }}>
              Back to top
              <svg viewBox="0 0 16 16"><path d="M8 12V4M4 8l4-4 4 4" /></svg>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
