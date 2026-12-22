import { useCallback, useRef, useState } from 'react';
import { projects } from '../data/projects';

const COUNT = projects.length;
const pad = (n) => String(n).padStart(2, '0');

/* Darkens an accent so it stays readable on the light surface */
const tone = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const dark = [31, 41, 55];
  return `rgb(${c.map((v, i) => Math.round(v * 0.62 + dark[i] * 0.38)).join(',')})`;
};

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9edf3]';

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

const Icon = ({ d, className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={d} />
  </svg>
);

const IconButton = ({ label, onClick, d }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`pj-raised-sm pj-press grid h-9 w-9 place-items-center rounded-full text-[color:var(--pj-ink-2)] hover:text-[color:var(--pj-ink)] ${focusRing}`}
  >
    <Icon d={d} />
  </button>
);

const StatusPill = ({ status }) => (
  <span className="pj-pressed inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-[color:var(--pj-ink-2)]">
    <span
      className={`h-2 w-2 rounded-full ${status.state === 'live' ? 'pj-live bg-teal-600' : 'bg-amber-600'}`}
    />
    {status.label}
  </span>
);

const DemoButton = ({ project }) =>
  project.liveUrl ? (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.name} live demo (opens in a new tab)`}
      className={`pj-demo group/demo inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white ${focusRing}`}
    >
      Live demo
      <Icon
        d="M7 17L17 7M9 7h8v8"
        className="h-4 w-4 transition-transform duration-200 group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5"
      />
    </a>
  ) : (
    <span
      aria-disabled="true"
      className="pj-pressed inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[color:var(--pj-ink-3)]"
    >
      Demo coming soon
    </span>
  );

const GhostButton = ({ onClick, children, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`pj-ghost inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[color:var(--pj-ink)] ${focusRing} ${className}`}
  >
    {children}
  </button>
);

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

const Gallery = ({ project }) => {
  const images = project.images;
  const total = images.length;
  const [idx, setIdx] = useState(0);
  const swipe = useRef(null);

  const step = useCallback((d) => setIdx((i) => (i + d + total) % total), [total]);

  const onUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  return (
    <div className="pj-pressed relative flex flex-col rounded-[24px] p-2 sm:rounded-[30px] sm:p-3">
      <div
        onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
        onPointerUp={onUp}
        onPointerCancel={() => (swipe.current = null)}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#dfe4ec] sm:aspect-[16/10] sm:rounded-[22px] lg:aspect-auto lg:min-h-[390px] lg:flex-1"
        style={{
          touchAction: 'pan-y',
          ...(project.galleryBg ? { background: project.galleryBg } : {}),
        }}
      >
        <img
          src={images[idx]}
          alt={`${project.name}, screenshot ${idx + 1} of ${total}`}
          loading="eager"
          decoding="async"
          draggable={false}
          className="h-full w-full select-none object-contain"
        />
        <div
          className={`pointer-events-none absolute inset-0 rounded-[inherit] ${
            project.galleryBg
              ? 'shadow-[inset_0_0_24px_rgba(15,18,51,0.45)]'
              : 'shadow-[inset_3px_3px_9px_rgba(100,116,139,0.3),inset_-3px_-3px_8px_rgba(255,255,255,0.65)]'
          }`}
        />
      </div>

      {total > 1 && (
        <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-3 sm:gap-3">
          <div className="pj-thumbs flex min-w-0 flex-1 gap-2 overflow-x-auto p-1">
            {images.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Show screenshot ${i + 1} of ${total}`}
                aria-pressed={i === idx}
                className={`h-8 w-10 shrink-0 overflow-hidden rounded-[10px] transition-shadow duration-200 sm:h-9 sm:w-12 ${focusRing}`}
                style={{
                  boxShadow:
                    i === idx
                      ? `0 0 0 2px ${tone(project.accent)}, 3px 3px 8px rgba(143,157,180,0.5)`
                      : '3px 3px 7px rgba(143,157,180,0.4), -3px -3px 7px rgba(255,255,255,0.9)',
                  opacity: i === idx ? 1 : 0.65,
                }}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 text-xs font-bold tabular-nums text-[color:var(--pj-ink-3)]" aria-live="polite">
              {idx + 1} / {total}
            </span>
            <IconButton label="Previous screenshot" onClick={() => step(-1)} d="M15 18l-6-6 6-6" />
            <IconButton label="Next screenshot" onClick={() => step(1)} d="M9 18l6-6-6-6" />
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Project Card                                                        */
/* ------------------------------------------------------------------ */

const ProjectCard = ({ project, index }) => {
  const [view, setView] = useState('overview'); // 'overview' | 'details'
  const accent = tone(project.accent);
  const isDetails = view === 'details';

  return (
    <article
      id={`project-${project.number}`}
      aria-label={`Project ${index + 1} of ${COUNT}: ${project.name}`}
      className="pj-raised scroll-mt-24 overflow-hidden rounded-[32px] p-4 sm:rounded-[40px] sm:p-6 lg:p-8"
      style={{
        backgroundImage: isDetails
          ? `radial-gradient(46% 38% at 94% 8%, ${project.accent}2a, transparent 70%), linear-gradient(145deg, #f3f5f9, #e1e6ee)`
          : `radial-gradient(46% 38% at 6% 94%, ${project.accent}26, transparent 70%), linear-gradient(145deg, #f3f5f9, #e1e6ee)`,
      }}
    >
      {/* Top bar: project counter + quick mode switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
        <div className="flex items-center gap-3">
          <span className="pj-pressed rounded-full px-3 py-1 text-xs font-bold tabular-nums text-[color:var(--pj-ink)]">
            {pad(index + 1)} <span className="text-[color:var(--pj-ink-3)]">/ {pad(COUNT)}</span>
          </span>
          <span className="text-xs font-semibold text-[color:var(--pj-ink-2)]">{project.kind}</span>
          <StatusPill status={project.status} />
        </div>

        <div
          role="tablist"
          aria-label={`${project.name} view`}
          className="pj-pressed inline-flex items-center gap-1 rounded-full p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isDetails}
            onClick={() => setView('overview')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${focusRing} ${
              !isDetails
                ? 'pj-raised-sm text-[color:var(--pj-ink)]'
                : 'text-[color:var(--pj-ink-2)] hover:text-[color:var(--pj-ink)]'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isDetails}
            onClick={() => setView('details')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${focusRing} ${
              isDetails
                ? 'pj-raised-sm text-[color:var(--pj-ink)]'
                : 'text-[color:var(--pj-ink-2)] hover:text-[color:var(--pj-ink)]'
            }`}
          >
            How it&rsquo;s built
          </button>
        </div>
      </div>

      {!isDetails ? (
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-7">
          <Gallery project={project} />

          <div className="flex flex-col justify-between gap-5 px-1 lg:py-2">
            <div className="flex flex-col gap-3">
              <span
                className="hidden select-none font-black leading-none tabular-nums lg:block"
                style={{
                  fontSize: 'clamp(3.5rem, 6vw, 5.5rem)',
                  color: 'transparent',
                  WebkitTextStroke: `1.5px ${accent}`,
                  opacity: 0.8,
                }}
                aria-hidden="true"
              >
                {project.number}
              </span>
              <h3 className="text-2xl font-extrabold leading-[1.08] tracking-tight text-[color:var(--pj-ink)] sm:text-3xl xl:text-4xl">
                {project.name}
              </h3>
              <p className="max-w-[52ch] text-sm font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="pj-raised-sm rounded-full px-3 py-1.5 text-xs font-semibold text-[color:var(--pj-ink)]">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-3">
                <DemoButton project={project} />
                <GhostButton onClick={() => setView('details')}>
                  How it&rsquo;s built
                  <Icon d="M9 18l6-6-6-6" />
                </GhostButton>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-extrabold leading-[1.08] tracking-tight text-[color:var(--pj-ink)] sm:text-3xl xl:text-4xl">
              {project.name}
            </h3>
          </div>

          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-8">
            {/* Story, facts, stack */}
            <div className="flex flex-col gap-4">
              <p className="text-sm font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
                {project.overview}
              </p>
              <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {project.facts.map((f) => (
                  <div key={f.label} className="pj-pressed rounded-2xl px-3.5 py-3">
                    <dt className="text-[11px] font-semibold text-[color:var(--pj-ink-3)]">{f.label}</dt>
                    <dd className="mt-0.5 text-xs font-bold leading-snug text-[color:var(--pj-ink)] sm:text-sm">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t} className="pj-raised-sm rounded-full px-3 py-1.5 text-xs font-semibold text-[color:var(--pj-ink)]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li
                  key={h.title}
                  className="pj-raised-sm flex gap-3 rounded-2xl p-3.5 sm:p-4"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: accent }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[color:var(--pj-ink)]">{h.title}</h4>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-[13px]">
                      {h.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <DemoButton project={project} />
            <GhostButton onClick={() => setView('overview')}>
              <Icon d="M15 18l-6-6 6-6" />
              Back to screenshots
            </GhostButton>
          </div>
        </div>
      )}
    </article>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const ProjectsSection = () => {
  return (
    <section id="projects" className="pj-root relative z-10 bg-[#e9edf3] px-4 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28">
      <style>{`
        .pj-root {
          --pj-ink: #333b4a;
          --pj-ink-2: #5d6779;
          --pj-ink-3: #7a8497;
          --pj-lo: rgba(143,157,180,.5);
          --pj-hi: rgba(255,255,255,.95);
          color: var(--pj-ink);
        }

        /* Neumorphic surfaces */
        .pj-raised {
          background: linear-gradient(145deg, #f3f5f9, #e1e6ee);
          border: 1px solid rgba(255,255,255,.75);
          box-shadow: 10px 12px 28px -6px var(--pj-lo), -8px -8px 20px var(--pj-hi);
        }
        .pj-raised-sm {
          background: linear-gradient(145deg, #f3f5f9, #e1e6ee);
          border: 1px solid rgba(255,255,255,.75);
          box-shadow: 3px 3px 8px var(--pj-lo), -3px -3px 8px var(--pj-hi);
        }
        .pj-pressed {
          background: linear-gradient(145deg, rgba(212,218,229,.55), rgba(241,244,248,.6));
          border: 1px solid rgba(255,255,255,.45);
          box-shadow: inset 3px 3px 7px rgba(143,157,180,.55), inset -3px -3px 7px var(--pj-hi);
        }
        .pj-press { transition: box-shadow .2s ease, color .2s ease, transform .15s ease; }
        .pj-press:active { transform: scale(.96); box-shadow: inset 3px 3px 6px var(--pj-lo), inset -3px -3px 6px var(--pj-hi); }

        .pj-ghost {
          background: linear-gradient(145deg, rgba(244,246,250,.85), rgba(228,232,240,.6));
          border: 1px solid rgba(255,255,255,.9);
          box-shadow: 4px 4px 10px rgba(143,157,180,.45), -4px -4px 10px rgba(255,255,255,.95);
          transition: transform .2s ease, box-shadow .2s ease;
        }
        @media (hover: hover) { .pj-ghost:hover { transform: translateY(-2px); } }
        .pj-ghost:active { transform: scale(.97); box-shadow: inset 3px 3px 7px var(--pj-lo), inset -3px -3px 7px var(--pj-hi); }

        .pj-demo {
          background: linear-gradient(145deg, #7b8496, #4f586a);
          border: 1px solid rgba(255,255,255,.45);
          box-shadow: 6px 7px 16px -4px rgba(71,82,102,.6), -4px -4px 10px rgba(255,255,255,.9), inset 0 1px 0 rgba(255,255,255,.3);
          transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
        }
        @media (hover: hover) { .pj-demo:hover { transform: translateY(-2px); filter: brightness(1.06); } }
        .pj-demo:active { transform: scale(.97); box-shadow: inset 3px 3px 7px rgba(30,38,54,.5), inset -2px -2px 5px rgba(255,255,255,.2); }

        .pj-title {
          background: linear-gradient(100deg, #2b3340 10%, #4f5a70 55%, #7c869b 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
        }
        .pj-thumbs { scrollbar-width: none; }
        .pj-thumbs::-webkit-scrollbar { display: none; }

        .pj-live { animation: pj-pulse 1.8s ease-out infinite; }
        @keyframes pj-pulse { 0% { box-shadow: 0 0 0 0 rgba(13,148,136,.45); } 100% { box-shadow: 0 0 0 8px rgba(13,148,136,0); } }
        @media (prefers-reduced-motion: reduce) {
          .pj-live { animation: none; }
        }
      `}</style>

      {/* Heading + quick jump links */}
      <div className="relative mx-auto max-w-6xl pb-10 text-center sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] max-w-full -translate-x-1/2"
          style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,0))' }}
        />
        <h2
          className="pj-title relative font-black tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 150px)', lineHeight: 1, paddingBottom: '0.08em' }}
        >
          Projects
        </h2>
        <p className="relative mx-auto mt-4 max-w-[48ch] text-sm font-medium leading-relaxed text-[color:var(--pj-ink-2)] sm:text-base">
          Four products I&rsquo;ve built and shipped. Browse screenshots or switch any card to see
          how it was made.
        </p>

        {/* Quick project jump bar */}
        <nav aria-label="Jump to project" className="relative mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {projects.map((p) => (
            <a
              key={p.number}
              href={`#project-${p.number}`}
              className={`pj-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[color:var(--pj-ink)] sm:text-[13px] ${focusRing}`}
            >
              <span className="tabular-nums text-[color:var(--pj-ink-3)]">{p.number}</span>
              <span>{p.name}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Stacked project cards */}
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 sm:gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
