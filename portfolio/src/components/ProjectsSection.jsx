import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';

const COUNT = projects.length;

/* Darkens an accent so it stays readable on the light surface */
const tone = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const dark = [31, 41, 55];
  return `rgb(${c.map((v, i) => Math.round(v * 0.62 + dark[i] * 0.38)).join(',')})`;
};

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/* Centres a child inside a horizontal scroller without moving the page */
const centerChild = (box, child) => {
  if (!box || !child) return;
  const b = box.getBoundingClientRect();
  const c = child.getBoundingClientRect();
  box.scrollBy({ left: c.left - b.left - (b.width - c.width) / 2, behavior: scrollBehavior() });
};

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

const PATHS = {
  prev: 'M15 18l-6-6 6-6',
  next: 'M9 18l6-6-6-6',
  down: 'M6 9l6 6 6-6',
  external: 'M7 17L17 7M9 7h8v8',
  expand: 'M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7',
  close: 'M6 6l12 12M18 6L6 18',
};

const Icon = ({ name, className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
);

const IconButton = ({ label, onClick, icon, className = '' }) => (
  <button type="button" onClick={onClick} aria-label={label} className={`pj-btn pj-icon ${className}`}>
    <Icon name={icon} />
  </button>
);

/* ------------------------------------------------------------------ */
/* Swipeable track: follows the finger, then settles                   */
/* ------------------------------------------------------------------ */

const Track = ({ images, name, idx, onChange, onTap, fit = '' }) => {
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);
  const total = images.length;

  const reset = () => {
    start.current = null;
    setDrag(0);
    setDragging(false);
  };

  const onDown = (e) => {
    if (e.button !== 0) return;
    start.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, axis: null };
  };

  const onMove = (e) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      s.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (s.axis === 'x') {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }
    }
    if (s.axis !== 'x') return;
    const atEdge = (idx === 0 && dx > 0) || (idx === total - 1 && dx < 0);
    setDrag(atEdge ? dx * 0.3 : dx);
  };

  const onUp = (e) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (!s.axis) onTap?.();
    else if (s.axis === 'x') {
      const fast = Math.abs(dx) / Math.max(e.timeStamp - s.t, 1) > 0.4;
      const far = Math.abs(dx) > e.currentTarget.clientWidth * 0.2;
      if (fast || far) onChange(Math.min(total - 1, Math.max(0, idx + (dx < 0 ? 1 : -1))));
    }
    reset();
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') onChange((idx + 1) % total);
    else if (e.key === 'ArrowLeft') onChange((idx - 1 + total) % total);
    else if ((e.key === 'Enter' || e.key === ' ') && onTap) onTap();
    else return;
    e.preventDefault();
  };

  return (
    <div
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${name} screenshots. Use arrow keys to browse${onTap ? ', Enter for full screen' : ''}.`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={reset}
      onKeyDown={onKey}
      className={`pj-focus h-full w-full overflow-hidden ${onTap ? 'cursor-zoom-in' : ''}`}
      style={{ touchAction: 'pan-y pinch-zoom' }}
    >
      <div
        className="pj-track flex h-full"
        style={{
          transform: `translate3d(calc(${-idx * 100}% + ${drag}px), 0, 0)`,
          transition: dragging ? 'none' : undefined,
        }}
      >
        {images.map((src, i) => (
          <div key={src} className="h-full w-full shrink-0" aria-hidden={i !== idx}>
            <img
              src={src}
              alt={`${name}, screenshot ${i + 1} of ${total}`}
              loading={Math.abs(i - idx) <= 1 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className={`h-full w-full select-none object-contain ${fit}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Full-screen viewer                                                  */
/* ------------------------------------------------------------------ */

const Lightbox = ({ project, idx, onChange, onClose }) => {
  const ref = useRef(null);
  const total = project.images.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} aria-label={`${project.name} full-screen screenshots`} className="pj-lightbox">
      <div className="flex h-full flex-col gap-3 p-3 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-white">
          <p className="min-w-0 truncate text-sm font-bold">
            {project.name} <span className="ml-2 tabular-nums opacity-70">{idx + 1} / {total}</span>
          </p>
          <IconButton label="Close full screen" icon="close" onClick={() => ref.current.close()} />
        </div>
        <div className="min-h-0 flex-1">
          <Track images={project.images} name={project.name} idx={idx} onChange={onChange} />
        </div>
        {total > 1 && (
          <div className="flex justify-center gap-4">
            <IconButton label="Previous screenshot" icon="prev" onClick={() => onChange((idx - 1 + total) % total)} />
            <IconButton label="Next screenshot" icon="next" onClick={() => onChange((idx + 1) % total)} />
          </div>
        )}
      </div>
    </dialog>
  );
};

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

const Gallery = ({ project }) => {
  const images = project.images;
  const total = images.length;
  const [idx, setIdx] = useState(0);
  const [full, setFull] = useState(false);
  const thumbs = useRef(null);

  useEffect(() => {
    centerChild(thumbs.current, thumbs.current?.children[idx]);
  }, [idx]);

  const close = useCallback(() => setFull(false), []);

  if (!total) return null;

  return (
    <div className="min-w-0">
      <div className="pj-pressed rounded-[22px] p-2 sm:rounded-[28px] sm:p-2.5">
        <div
          className="group relative aspect-[4/3] overflow-hidden rounded-[15px] sm:aspect-[16/10] sm:rounded-[20px]"
          style={{
            background:
              project.galleryBg ||
              `linear-gradient(150deg, ${project.accent}30, ${project.accent}0d 55%, #dfe4ec)`,
          }}
        >
          <Track images={images} name={project.name} idx={idx} onChange={setIdx} onTap={() => setFull(true)} />

          <IconButton label="View full screen" icon="expand" onClick={() => setFull(true)} className="pj-float absolute right-2.5 top-2.5" />
          {total > 1 && (
            <>
              <IconButton label="Previous screenshot" icon="prev" onClick={() => setIdx((idx - 1 + total) % total)} className="pj-float pj-arrow absolute left-2.5 top-1/2 -mt-5" />
              <IconButton label="Next screenshot" icon="next" onClick={() => setIdx((idx + 1) % total)} className="pj-float pj-arrow absolute right-2.5 top-1/2 -mt-5" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-slate-900/70 px-2.5 py-1 text-xs font-bold tabular-nums text-white" aria-live="polite">
                {idx + 1} / {total}
              </span>
            </>
          )}
        </div>
      </div>

      {total > 1 && (
        <div ref={thumbs} className="pj-noscroll mt-2 flex gap-2.5 overflow-x-auto p-1.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show screenshot ${i + 1} of ${total}`}
              aria-current={i === idx}
              className="pj-focus pj-thumb h-11 w-16 shrink-0 overflow-hidden rounded-xl"
              style={{ '--pj-ring': tone(project.accent) }}
            >
              <img src={src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {full && <Lightbox project={project} idx={idx} onChange={setIdx} onClose={close} />}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Project card                                                        */
/* ------------------------------------------------------------------ */

const ProjectCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const accent = tone(project.accent);
  const flip = index % 2 === 1; // alternate sides on desktop
  const panelId = `project-${project.number}-details`;
  const live = project.status.state === 'live';

  return (
    <article
      id={`project-${project.number}`}
      data-project={project.number}
      aria-labelledby={`project-${project.number}-title`}
      className="pj-raised pj-card rounded-[30px] p-4 sm:rounded-[40px] sm:p-6 lg:p-8"
    >
      <div
        className={`grid gap-x-9 gap-y-4 lg:grid-rows-[auto_1fr] ${
          flip
            ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]'
            : 'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]'
        }`}
      >
        <header className={`px-1 lg:row-start-1 lg:pt-2 ${flip ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[color:var(--pj-ink-2)]">
            <span className="inline-flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${live ? 'pj-live bg-teal-600' : 'bg-amber-600'}`} />
              {project.status.label}
            </span>
            <span>{project.kind}</span>
          </div>
          <h3 id={`project-${project.number}-title`} className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
            {project.name}
          </h3>
          <span className="mt-3 block h-1 w-12 rounded-full" style={{ background: accent }} aria-hidden="true" />
        </header>

        <div className={`lg:row-span-2 lg:row-start-1 lg:self-center ${flip ? 'lg:col-start-2' : 'lg:col-start-1'}`}>
          <Gallery project={project} />
        </div>

        <div className={`flex flex-col gap-5 px-1 lg:row-start-2 ${flip ? 'lg:col-start-1' : 'lg:col-start-2'}`}>
          <p className="max-w-[55ch] text-[15px] font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
            {project.summary}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Built with">
            {project.stack.map((t) => (
              <li key={t} className="pj-pressed rounded-full px-3 py-1.5 text-xs font-semibold">{t}</li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="pj-btn pj-demo" aria-label={`Open ${project.name} live demo (opens in a new tab)`}>
                Live demo <Icon name="external" />
              </a>
            ) : (
              <span className="pj-pressed inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-[color:var(--pj-ink-2)]">
                Demo coming soon
              </span>
            )}
            <button type="button" className="pj-btn" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
              {open ? 'Hide build details' : 'How it’s built'}
              <Icon name="down" className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Details open below the screenshots, so nothing gets swapped out */}
      <div id={panelId} className={`pj-panel ${open ? 'is-open' : ''}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-6 px-1 pb-2 pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-9">
            <div className="flex flex-col gap-4">
              <p className="max-w-[65ch] text-sm font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
                {project.overview}
              </p>
              <dl className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3">
                {project.facts.map((f) => (
                  <div key={f.label} className="pj-pressed rounded-2xl px-3.5 py-3">
                    <dt className="text-xs font-semibold text-[color:var(--pj-ink-2)]">{f.label}</dt>
                    <dd className="mt-1 text-sm font-bold leading-snug">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="grid content-start gap-x-6 gap-y-5 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h.title} className="border-l-[3px] pl-3.5" style={{ borderColor: accent }}>
                  <h4 className="text-sm font-bold">{h.title}</h4>
                  <p className="mt-1 text-[13px] font-medium leading-relaxed text-[color:var(--pj-ink-2)]">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const ProjectsSection = () => {
  const [active, setActive] = useState(projects[0]?.number);
  const list = useRef(null);
  const nav = useRef(null);

  /* Highlight whichever project is crossing the middle of the screen */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.project)),
      { rootMargin: '-45% 0px -54% 0px' }
    );
    list.current.querySelectorAll('[data-project]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    centerChild(nav.current, nav.current?.querySelector('[aria-current="true"]'));
  }, [active]);

  const jump = (e, number) => {
    e.preventDefault();
    document.getElementById(`project-${number}`)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };

  return (
    <section id="projects" className="pj-root relative z-10 bg-[#e9edf3] px-3 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28">
      <style>{`
        .pj-root {
          /* Height of your fixed site navbar. Set to 0px if you have none. */
          --pj-top: 4.5rem;
          --pj-ink: #2b3342;
          --pj-ink-2: #505a6e;
          --pj-lo: rgba(143,157,180,.5);
          --pj-hi: rgba(255,255,255,.95);
          color: var(--pj-ink);
        }
        .pj-raised {
          background: linear-gradient(145deg, #f3f5f9, #e1e6ee);
          border: 1px solid rgba(255,255,255,.75);
          box-shadow: 10px 12px 28px -6px var(--pj-lo), -8px -8px 20px var(--pj-hi);
        }
        .pj-pressed {
          background: linear-gradient(145deg, rgba(212,218,229,.55), rgba(241,244,248,.6));
          box-shadow: inset 3px 3px 7px rgba(143,157,180,.45), inset -3px -3px 7px var(--pj-hi);
        }
        .pj-card { scroll-margin-top: calc(var(--pj-top) + 4.5rem); }

        .pj-focus:focus, .pj-btn:focus { outline: none; }
        .pj-focus:focus-visible, .pj-btn:focus-visible { outline: 2px solid #475569; outline-offset: 2px; }
        .pj-focus[role="group"]:focus-visible { outline-offset: -3px; }

        .pj-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
          min-height: 2.75rem; padding: 0 1.4rem; border-radius: 999px;
          font-size: .875rem; font-weight: 700; color: var(--pj-ink);
          background: linear-gradient(145deg, #f5f7fa, #e3e8ef);
          box-shadow: 3px 3px 9px var(--pj-lo), -3px -3px 9px var(--pj-hi);
          transition: transform .2s ease, box-shadow .2s ease, opacity .2s ease, filter .2s ease;
        }
        .pj-btn:active { transform: scale(.97); }
        .pj-demo { color: #fff; background: linear-gradient(145deg, #5d6880, #333b4d); }
        .pj-icon { width: 2.5rem; height: 2.5rem; min-height: 0; padding: 0; flex-shrink: 0; }
        .pj-float { box-shadow: 0 3px 10px rgba(15,23,42,.25); }
        @media (hover: hover) {
          .pj-btn:hover { filter: brightness(1.05); transform: translateY(-1px); }
          .pj-arrow { opacity: 0; }
          .group:hover .pj-arrow, .group:focus-within .pj-arrow { opacity: 1; }
        }
        @media (hover: none) { .pj-arrow { display: none; } }

        .pj-track { transition: transform .45s cubic-bezier(.22,.8,.24,1); }
        .pj-thumb { opacity: .6; transition: opacity .25s ease, box-shadow .25s ease; box-shadow: 2px 2px 6px var(--pj-lo); }
        .pj-thumb:hover { opacity: .9; }
        .pj-thumb[aria-current="true"] { opacity: 1; box-shadow: 0 0 0 2px var(--pj-ring); }
        .pj-noscroll { scrollbar-width: none; }
        .pj-noscroll::-webkit-scrollbar { display: none; }

        .pj-panel {
          display: grid; grid-template-rows: 0fr; visibility: hidden; opacity: 0;
          transition: grid-template-rows .45s cubic-bezier(.22,.8,.24,1), opacity .3s ease, visibility 0s linear .45s;
        }
        .pj-panel.is-open {
          grid-template-rows: 1fr; visibility: visible; opacity: 1;
          transition: grid-template-rows .45s cubic-bezier(.22,.8,.24,1), opacity .4s ease .05s;
        }

        .pj-lightbox {
          width: 100vw; height: 100vh; height: 100dvh; max-width: none; max-height: none;
          margin: 0; padding: 0; border: 0; background: rgba(17,22,34,.97);
        }
        .pj-lightbox[open] { animation: pj-fade .25s ease; }
        .pj-lightbox .pj-btn { box-shadow: none; }
        .pj-lightbox .pj-btn:focus-visible, .pj-lightbox .pj-focus:focus-visible { outline-color: #fff; }
        @keyframes pj-fade { from { opacity: 0; } }

        .pj-title {
          background: linear-gradient(100deg, #2b3340 10%, #4f5a70 60%, #737d93 100%);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .pj-live { animation: pj-pulse 1.8s ease-out infinite; }
        @keyframes pj-pulse { 0% { box-shadow: 0 0 0 0 rgba(13,148,136,.45); } 100% { box-shadow: 0 0 0 8px rgba(13,148,136,0); } }
        @media (prefers-reduced-motion: reduce) {
          .pj-root *, .pj-root *::before { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl pb-6 text-center">
        <h2 className="pj-title font-black tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 9rem)', lineHeight: 1, paddingBottom: '0.08em' }}>
          Projects
        </h2>
        <p className="mx-auto mt-3 max-w-[48ch] text-[15px] font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
          {COUNT} products I&rsquo;ve built and shipped. Swipe through the screenshots, or open any project to see how it was made.
        </p>
      </div>

      {/* Stays on screen while you scroll through the projects */}
      <nav aria-label="Jump to project" className="sticky z-20 mb-6 flex justify-center py-2 sm:mb-8" style={{ top: 'var(--pj-top)' }}>
        <div ref={nav} className="pj-noscroll flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/80 bg-[#e9edf3]/90 p-1.5 shadow-[0_8px_24px_-8px_rgba(71,85,105,.4)] backdrop-blur-md">
          {projects.map((p) => {
            const on = String(p.number) === String(active);
            return (
              <a
                key={p.number}
                href={`#project-${p.number}`}
                onClick={(e) => jump(e, p.number)}
                aria-current={on}
                className={`pj-focus shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors duration-300 ${
                  on ? 'bg-[#333b4d] text-white' : 'text-[color:var(--pj-ink-2)] hover:bg-white/70'
                }`}
              >
                {p.name}
              </a>
            );
          })}
        </div>
      </nav>

      <div ref={list} className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-12">
        {projects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;