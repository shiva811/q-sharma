
import React, { useState, useEffect, useRef } from 'react';
import { EXPERIENCES, EDUCATION, PUBLICATIONS, SKILLS, RECOMMENDATIONS } from './data';
import shivaPhoto from './shiva.jpeg';

const GOOGLE_SCHOLAR_PROFILE_URL = 'https://scholar.google.com/citations?user=sl84B4oAAAAJ&hl=en';

const TerminalTyper: React.FC<{
  phrases: string[];
  typingMs?: number;
  deletingMs?: number;
  holdMs?: number;
}> = ({ phrases, typingMs = 55, deletingMs = 28, holdMs = 850 }) => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!phrases.length) return;

    // Accessibility: respect reduced motion by rendering a static first phrase.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
      setText(phrases[0] ?? '');
      return;
    }

    const full = phrases[phraseIdx] ?? '';
    const doneTyping = !isDeleting && text === full;
    const doneDeleting = isDeleting && text === '';

    const nextDelay = doneTyping ? holdMs : isDeleting ? deletingMs : typingMs;

    const t = window.setTimeout(() => {
      if (doneTyping) {
        setIsDeleting(true);
        return;
      }

      if (doneDeleting) {
        setIsDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
        return;
      }

      const next = isDeleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1);
      setText(next);
    }, nextDelay);

    return () => window.clearTimeout(t);
  }, [phrases, phraseIdx, text, isDeleting, typingMs, deletingMs, holdMs]);

  return (
    <span className="inline-flex items-center gap-2 align-baseline ml-2 px-3 py-1 rounded-lg bg-black/30 border border-emerald-400/20 text-emerald-200 mono text-base md:text-xl">
      <span className="text-emerald-300/80">$</span>
      <span aria-live="polite">{text}</span>
      <span aria-hidden="true" className="w-[10px] h-[18px] md:h-[22px] bg-emerald-200/70 rounded-sm animate-pulse"></span>
    </span>
  );
};

const MatrixRain: React.FC<{ paused?: boolean }> = ({ paused = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pausedRef = useRef<boolean>(paused);
  const stepRef = useRef<((ts: number) => void) | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 16;
    // Roman letters/digits + a bit of Japanese Katakana for style
    const chars =
      '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワ';

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let lastFrameTs = 0;
    const targetFps = 24; // slower / more cinematic
    const frameMs = 1000 / targetFps;
    const dropStep = 0.75; // < 1 = slower fall speed

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(1, Math.floor(width / fontSize));
      drops = Array.from({ length: columns }, () => Math.random() * (height / fontSize));
    };

    const draw = (ts: number) => {
      if (ts - lastFrameTs < frameMs) {
        rafRef.current = window.requestAnimationFrame(draw);
        return;
      }
      lastFrameTs = ts;

      // Trail fade (lower alpha = longer trails)
      ctx.fillStyle = 'rgba(2, 6, 23, 0.08)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      // Neon glow
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(16, 185, 129, 0.55)';
      ctx.fillStyle = 'rgba(16, 185, 129, 0.78)'; // emerald-ish

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        // Draw a brighter "head" for each column
        ctx.fillStyle = 'rgba(209, 250, 229, 0.92)'; // near-white mint
        ctx.shadowBlur = 16;
        ctx.shadowColor = 'rgba(16, 185, 129, 0.75)';
        ctx.fillText(text, x, y);

        // Restore softer glow for trailing characters (next frames)
        ctx.fillStyle = 'rgba(16, 185, 129, 0.78)';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(16, 185, 129, 0.55)';

        if (y > height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += dropStep;
      }

      // Reset shadows so we don't accidentally affect other canvas drawings
      ctx.shadowBlur = 0;

      rafRef.current = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    stepRef.current = draw;
    initializedRef.current = true;
    if (!pausedRef.current) {
      rafRef.current = window.requestAnimationFrame(draw);
    }

    return () => {
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
    if (!initializedRef.current) return;
    const step = stepRef.current;
    if (!step) return;

    if (paused) {
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    // resume
    if (rafRef.current == null) {
      rafRef.current = window.requestAnimationFrame(step);
    }
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen"
    />
  );
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [matrixPaused, setMatrixPaused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'publications', 'education', 'recommendations'];
      const scrollPos = window.scrollY + 150;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-emerald-400/30 relative overflow-hidden">
      <MatrixRain paused={matrixPaused} />
      <div aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none scanlines"></div>
      <div aria-hidden="true" className="fixed inset-0 z-[2] pointer-events-none vignette"></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center font-bold text-white shadow-lg shadow-emerald-500/20">S</div>
            <span className="font-bold text-lg tracking-tight hidden sm:block uppercase">Shivam Sharma</span>
          </div>
          <div className="flex space-x-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            {['home', 'experience', 'publications', 'education'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`hover:text-emerald-300 transition-colors ${activeSection === item ? 'text-emerald-300' : ''}`}
              >
                {item}
              </a>
            ))}
          </div>
          <a 
            href="mailto:shivam.sharma15@gmail.com"
            className="hidden md:block bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-xs font-bold transition-all shadow-lg shadow-emerald-500/20 uppercase tracking-widest"
          >
            Contact
          </a>
        </nav>

        <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        
        {/* Hero */}
        <section id="home" className="min-h-[70vh] flex flex-col justify-center items-center text-center space-y-10 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-400/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="space-y-6">
            <div className="mx-auto w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden ring-1 ring-white/10 shadow-xl shadow-emerald-500/10">
              <img
                src={shivaPhoto}
                alt="Shivam Sharma"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              <span className="block text-white opacity-90">SHIVAM</span>
              <span className="block text-gradient">SHARMA</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed">
              Pioneering <span className="text-white font-medium underline underline-offset-8 decoration-emerald-400/40">AI/Machine Learning</span> for
              <TerminalTyper
                phrases={['Financial Optimization', 'Prediction Markets', 'Sports Betting']}
              />
            </p>
          </div>
          <div className="flex space-x-6 pt-4">
             <a href="https://scholar.google.com/citations?user=sl84B4oAAAAJ&hl=en" target="_blank" className="p-4 glass rounded-2xl hover:bg-emerald-500 hover:text-white transition-all transform hover:-translate-y-1"><i className="fas fa-graduation-cap text-2xl"></i></a>
             <a href="https://www.youtube.com/@mathedelic5778" target="_blank" className="p-4 glass rounded-2xl hover:bg-red-500 hover:text-white transition-all transform hover:-translate-y-1"><i className="fab fa-youtube text-2xl"></i></a>
             <a href="https://shivamathsharma.com/" target="_blank" className="p-4 glass rounded-2xl hover:bg-white hover:text-black transition-all transform hover:-translate-y-1"><i className="fas fa-globe text-2xl"></i></a>
             <a href="mailto:shivam.sharma15@gmail.com" className="p-4 glass rounded-2xl hover:bg-emerald-500 hover:text-white transition-all transform hover:-translate-y-1"><i className="fas fa-envelope text-2xl"></i></a>
          </div>
        </section>

        {/* Professional Experience */}
        <section id="experience" className="py-24 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
            <div className="space-y-2">
              <h2 className="text-emerald-400 uppercase tracking-[0.4em] text-xs font-black">History</h2>
              <h3 className="text-4xl font-black text-white">Full Career Timeline</h3>
            </div>
            <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">{EXPERIENCES.length} Roles Cataloged</p>
          </div>

          <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
            {EXPERIENCES.map((exp, idx) => (
              <div key={exp.id} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}>
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-800 bg-slate-950 text-emerald-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-[10px] font-bold">{EXPERIENCES.length - idx}</span>
                </div>
                <div
                  onMouseEnter={() => setMatrixPaused(true)}
                  onMouseLeave={() => setMatrixPaused(false)}
                  className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 md:p-8 rounded-3xl hover:border-emerald-400/30 transition-all duration-500 shadow-xl group-hover:bg-emerald-400/[0.04]"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                    <span className="mono text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">{exp.period}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{exp.location}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-1 leading-tight">{exp.role}</h4>
                  <p className="text-emerald-300 font-bold text-sm mb-4 uppercase tracking-tighter">{exp.company}</p>
                  <ul className="space-y-3">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-emerald-400 mt-2 shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="py-24 space-y-12">
          <div className="space-y-2 border-b border-white/5 pb-8">
            <h2 className="text-emerald-400 uppercase tracking-[0.4em] text-xs font-black">Scholarly Work</h2>
            <h3 className="text-4xl font-black text-white">Papers & Contributions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PUBLICATIONS.map((pub, idx) => (
              <a
                key={idx}
                href={pub.link ?? GOOGLE_SCHOLAR_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={pub.link ? `Open: ${pub.title}` : `Open Google Scholar profile (for: ${pub.title})`}
                onMouseEnter={() => setMatrixPaused(true)}
                onMouseLeave={() => setMatrixPaused(false)}
                className="glass p-8 rounded-3xl group flex flex-col justify-between hover:translate-y-[-4px] transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="mono text-xs text-emerald-400 font-bold">{pub.year}</span>
                    <span className={`text-[10px] uppercase font-black px-3 py-1 rounded tracking-widest ${
                      pub.type === 'Reviewer' ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-400/10 text-emerald-300'
                    }`}>
                      {pub.type}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-100 mb-2 leading-tight group-hover:text-emerald-300 transition-colors">{pub.title}</h4>
                  {pub.journal && <p className="text-sm text-slate-400 italic mb-4">{pub.journal}</p>}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2 group-hover:gap-4 transition-all pt-4 border-t border-white/5">
                  {pub.link ? 'View Document' : 'View on Google Scholar'} <i className="fas fa-arrow-right"></i>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills Matrix */}
        <section className="py-24 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-1 space-y-6">
            <h3 className="text-3xl font-black text-white">Technical Proficiency</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Rigorous academic training and industrial research at the intersection of mathematics, quantum logic, and finance.</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SKILLS.map((skill, i) => (
              <div key={i} className="glass p-8 rounded-[2rem] space-y-4">
                <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-500">{skill.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, idx) => (
                    <span key={idx} className="px-3 py-1 rounded bg-white/5 border border-white/5 text-slate-300 text-xs font-bold hover:border-emerald-400/50 transition-all cursor-default uppercase">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-24 space-y-12">
          <div className="space-y-2 border-b border-white/5 pb-8">
            <h2 className="text-emerald-400 uppercase tracking-[0.4em] text-xs font-black">Academic Path</h2>
            <h3 className="text-4xl font-black text-white">Education & Certification</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EDUCATION.map((edu, i) => (
              <div
                key={i}
                onMouseEnter={() => setMatrixPaused(true)}
                onMouseLeave={() => setMatrixPaused(false)}
                className="glass p-8 rounded-3xl flex flex-col justify-between group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-400/10 rounded-bl-full group-hover:bg-emerald-400/15 transition-all"></div>
                <div>
                  <span className="mono text-xs text-emerald-400 font-bold mb-4 block">{edu.period}</span>
                  <h4 className="font-bold text-white mb-2 leading-tight">{edu.degree}</h4>
                  <p className="text-sm text-slate-500 mb-4">
                    {edu.institution}
                    {edu.country ? ` • ${edu.country}` : ''}
                  </p>
                </div>
                {edu.details && <p className="text-[10px] text-slate-500 italic border-t border-white/5 pt-4 leading-relaxed">{edu.details}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section id="recommendations" className="py-24 space-y-12">
          <div className="space-y-2 border-b border-white/5 pb-8">
            <h2 className="text-emerald-400 uppercase tracking-[0.4em] text-xs font-black">Testimonials</h2>
            <h3 className="text-4xl font-black text-white">References</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECOMMENDATIONS.map((rec, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:bg-white/[0.02] transition-all">
                <div className="w-12 h-12 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-300 mb-6">
                  <i className="fas fa-user-tie"></i>
                </div>
                <h4 className="font-bold text-white text-lg">{rec.name}</h4>
                <p className="text-sm text-slate-500 mb-4">{rec.title}</p>
                <a href={`mailto:${rec.email}`} className="text-xs font-bold text-emerald-400 flex items-center gap-2 hover:underline">
                  <i className="fas fa-envelope"></i> {rec.email}
                </a>
              </div>
            ))}
          </div>
        </section>

        </main>

        {/* Footer */}
        <footer className="py-20 border-t border-white/5 bg-slate-950/50">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-center md:text-left space-y-2">
              <h2 className="text-2xl font-black tracking-tighter text-white">S. SHARMA</h2>
              <p className="text-[10px] mono text-slate-500 uppercase tracking-widest">Las Vegas, NV • PhD Candidate</p>
            </div>
            <div className="flex gap-4">
              <a href="https://scholar.google.com/citations?user=sl84B4oAAAAJ" className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-emerald-500 transition-all"><i className="fas fa-graduation-cap"></i></a>
              <a href="https://www.youtube.com/@mathedelic5778" className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-red-500 transition-all"><i className="fab fa-youtube"></i></a>
              <a href="https://shivamathsharma.com/" className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:bg-white hover:text-black transition-all"><i className="fas fa-globe"></i></a>
            </div>
            <div className="text-center md:text-right">
              <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] mb-1">© {new Date().getFullYear()} Shivam Sharma</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter underline decoration-emerald-400/40 underline-offset-4">Quantitative & Quantum Engineering Portfolio</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
