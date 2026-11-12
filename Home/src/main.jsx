import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Moon, Search, Sun, X } from 'lucide-react';
import templateData from './data/templates.json';
import './styles.css';

const templates = templateData.map((t, i) => ({ ...t, order: i }));
const hasLink = (v) => /^https?:\/\//i.test(v || '');

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch {
      return 'light';
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

/** Layar pembuka: "Festina lente" muncul huruf demi huruf, lalu tirai naik.
 *  Klik atau tombol apa pun untuk melewati. */
const QUOTE = 'Festina lente';

function Splash() {
  const [stage, setStage] = useState(() => {
    try {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    } catch {}
    return 'show';
  });

  useEffect(() => {
    if (stage === 'done') return;
    const skip = () => setStage((s) => (s === 'show' ? 'leave' : s));
    const t1 = setTimeout(skip, 1900);
    window.addEventListener('keydown', skip);
    return () => { clearTimeout(t1); window.removeEventListener('keydown', skip); };
  }, []);

  useEffect(() => {
    if (stage !== 'leave') return;
    const t = setTimeout(() => setStage('done'), 800);
    return () => clearTimeout(t);
  }, [stage]);

  // Tahan animasi halaman sampai tirai naik.
  useEffect(() => {
    document.documentElement.classList.toggle('splashing', stage === 'show');
  }, [stage]);

  if (stage === 'done') return null;
  return (
    <div className={`splash ${stage === 'leave' ? 'leave' : ''}`} onClick={() => setStage('leave')} role="presentation">
      <div className="splash-inner">
        <p className="splash-quote" aria-label={QUOTE}>
          {QUOTE.split('').map((ch, i) => (
            <span key={i} style={{ '--d': `${i * 45}ms` }} aria-hidden="true">{ch === ' ' ? ' ' : ch}</span>
          ))}
        </p>
        <p className="splash-sub">bergegaslah perlahan · 7Smarts</p>
        <span className="splash-line" />
      </div>
    </div>
  );
}

function Links({ t, size = 'sm' }) {
  return (
    <div className="links">
      {hasLink(t.livePreview) && (
        <a className={`btn btn-primary ${size}`} href={t.livePreview} target="_blank" rel="noopener noreferrer">
          Preview <ArrowUpRight size={14} />
        </a>
      )}
      {hasLink(t.github) && (
        <a className={`btn btn-outline ${size}`} href={t.github} target="_blank" rel="noopener noreferrer">
          <Github size={14} /> Source
        </a>
      )}
    </div>
  );
}

/** Kartu muncul saat masuk layar; sorot cahaya mengikuti posisi kursor. */
function Card({ t, onOpen, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const spot = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} className="card" onPointerMove={spot} style={{ '--accent': t.accent, '--i': index % 2 }}>
      <button className="card-shot" onClick={() => onOpen(t)} aria-label={`Lihat ${t.name}`}>
        <img src={t.image} alt={`Tampilan ${t.name}`} loading="lazy" />
      </button>
      <div className="card-body">
        <div className="card-title">
          <h3>{t.name}</h3>
          <span className="badge">{t.category}</span>
        </div>
        <p>{t.description}</p>
        <div className="card-foot">
          <span className="meta"><i />{t.pages} halaman</span>
          <Links t={t} />
        </div>
      </div>
    </article>
  );
}

function Preview({ t, onClose, onSelect }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!t) return;
    const el = ref.current;
    if (!el.open) el.showModal();
    return () => el.close();
  }, [Boolean(t)]);
  if (!t) return null;
  const move = (n) => onSelect(templates[(t.order + n + templates.length) % templates.length]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dlg-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}
    >
      <header className="dlg-head">
        <div>
          <h2 id="dlg-title">{t.name}</h2>
          <p>{t.tagline}</p>
        </div>
        <div className="dlg-tools">
          <button className="icon-btn" onClick={() => move(-1)} aria-label="Sebelumnya"><ChevronLeft size={16} /></button>
          <button className="icon-btn" onClick={() => move(1)} aria-label="Berikutnya"><ChevronRight size={16} /></button>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup" autoFocus><X size={16} /></button>
        </div>
      </header>
      <img className="dlg-shot" key={t.id} src={t.image} alt={`Tampilan lengkap ${t.name}`} />
      <footer className="dlg-foot">
        <ul className="tags">{t.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <Links t={t} size="md" />
      </footer>
    </dialog>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const search = useRef(null);

  const categories = ['Semua', ...new Set(templates.map((t) => t.category))];
  const shown = useMemo(
    () =>
      templates.filter(
        (t) =>
          (category === 'Semua' || t.category === category) &&
          `${t.name} ${t.description} ${t.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query, category],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !selected && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        search.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <>
      <Splash />
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#" className="logo"><span className="logo-mark">7</span>7Smarts</a>
          <div className="nav-right">
            <a href="https://github.com/programmerseven17-ship-it" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub"><Github size={16} /></a>
            <button className="icon-btn theme-btn" onClick={toggleTheme} aria-label="Ganti tema">
              <span key={theme} className="theme-icon">{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section className="intro" aria-labelledby="intro-title">
          <span className="eyebrow">{templates.length} template · gratis untuk tim</span>
          <h1 id="intro-title">Template dashboard 7Smarts</h1>
          <p>Fondasi siap pakai dari proyek nyata. Lihat preview, ambil source code, lalu mulai bangun.</p>
        </section>

        <div className="toolbar">
          <div className="tabs" role="group" aria-label="Kategori" style={{ '--n': categories.length, '--active': categories.indexOf(category) }}>
            <span className="tab-indicator" aria-hidden="true" />
            {categories.map((c) => (
              <button key={c} className={category === c ? 'on' : ''} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <label className="search">
            <Search size={15} />
            <input ref={search} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari template..." aria-label="Cari template" />
            <kbd>/</kbd>
          </label>
        </div>

        <section className="grid" key={`${category}-${query}`}>
          {shown.map((t, i) => <Card key={t.id} t={t} index={i} onOpen={setSelected} />)}
        </section>
        {!shown.length && <p className="empty">Tidak ada template yang cocok.</p>}
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} 7Smarts</span>
        <a href="https://github.com/programmerseven17-ship-it" target="_blank" rel="noopener noreferrer">GitHub</a>
      </footer>

      <Preview t={selected} onClose={() => setSelected(null)} onSelect={setSelected} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
