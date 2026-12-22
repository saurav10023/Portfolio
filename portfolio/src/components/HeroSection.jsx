import { useEffect, useRef } from 'react';
import ContactButton from './ContactButton';
import Navbar from './Navbar';
import myimage from '../assets/myimage.png';

/* Coding profiles. Each card opens the live profile in a new tab. */
const PROFILES = [
  { name: 'LeetCode', handle: 'codebot216', mark: 'LC', url: 'https://leetcode.com/u/codebot216/' },
  { name: 'Codeforces', handle: 'sauravsonu216', mark: 'CF', url: 'https://codeforces.com/profile/sauravsonu216' },
  { name: 'CodeChef', handle: 'codebot216', mark: 'CC', url: 'https://www.codechef.com/users/codebot216' },
];

const TAGLINE = ['Build', 'Ship', 'Scale'];
const BADGE_TEXT = 'Clean code. Real products.';

/* Floating badges. `depth` is the pointer-shift amount (mouse only). */
const ICONS = [
  {
    label: 'Full-stack development',
    pos: 'top-[8%] -left-[7%]',
    depth: 14,
    path: (
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
  },
  {
    label: 'Databases',
    pos: 'bottom-[18%] -left-[8%]',
    depth: 18,
    path: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>
    ),
  },
  {
    label: 'Data and machine learning',
    pos: 'top-[18%] -right-[7%]',
    depth: 20,
    path: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  },
];

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9edf3]';

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Icon = ({ children, className, strokeWidth = 1.8 }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const HeroSection = () => {
  const stageRef = useRef(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const setTilt = (px, py) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
    el.style.setProperty('--px', px.toFixed(3));
    el.style.setProperty('--py', py.toFixed(3));
  };

  /* Pointer tilt. Mouse only, so phones never run it. */
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion() || !stageRef.current) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!stageRef.current) return;
      const r = stageRef.current.getBoundingClientRect();
      setTilt((clientX - r.left) / r.width - 0.5, (clientY - r.top) / r.height - 0.5);
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    setTilt(0, 0);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hr-root relative flex min-h-screen flex-col overflow-hidden bg-[#e9edf3]"
    >
      <style>{`
        .hr-root {
          --hr-ink: #252c3a;
          --hr-ink-2: #465064;
          --hr-ink-3: #586276;
          --hr-accent: #0f766e;
          --hr-lo: rgba(143,157,180,.5);
          --hr-hi: rgba(255,255,255,.95);
          color: var(--hr-ink);
        }
        @supports (min-height: 100svh) { .hr-root { min-height: 100svh; } }

        /* ---------- Layout: one column first ---------- */
        .hr-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas: "media" "copy";
          align-content: center;
          align-items: center;
          gap: 2rem;
          width: 100%;
          max-width: 80rem;
          margin: 0 auto;
          flex: 1;
          padding: 5.5rem 1.25rem 3rem;
        }
        .hr-copy { grid-area: copy; display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }
        .hr-media { grid-area: media; display: flex; flex-direction: column; align-items: center; }
        .hr-portrait { width: clamp(180px, 58vw, 270px); }
        .hr-name { font-size: clamp(3.25rem, 17vw, 6rem); }
        .hr-actions, .hr-profiles { width: 100%; max-width: 35rem; }
        .hr-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; }

        /* Tablet portrait */
        @media (min-width: 640px) {
          .hr-grid { padding: 6.5rem 2rem 4rem; gap: 2.5rem; }
          .hr-portrait { width: clamp(270px, 42vw, 340px); }
        }

        /* Two columns: laptops, desktops and any landscape screen from 640px */
        @media (min-width: 1024px), (min-width: 640px) and (orientation: landscape) {
          .hr-grid {
            grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
            grid-template-areas: "copy media";
            gap: clamp(2rem, 5vw, 5rem);
            padding: 5.5rem clamp(1.5rem, 4vw, 3rem) 3rem;
          }
          .hr-copy { align-items: flex-start; text-align: left; }
          .hr-actions { justify-content: flex-start; }
          .hr-portrait { width: min(100% - 3rem, 440px, 56vh); min-width: 200px; }
          .hr-name { font-size: clamp(3.5rem, min(8.5vw, 15vh), 7.5rem); }
        }

        /* Large monitors */
        @media (min-width: 1536px) and (min-height: 850px) {
          .hr-grid { max-width: 90rem; }
          .hr-portrait { width: min(100% - 3rem, 520px, 56vh); }
          .hr-copy { zoom: 1.12; }
        }

        /* Short screens (phones held sideways) */
        @media (orientation: landscape) and (max-height: 540px) {
          .hr-grid { padding-top: 5rem; padding-bottom: 2.5rem; }
        }

        /* ---------- Surfaces ---------- */
        .hr-raised, .hr-card {
          background: linear-gradient(145deg, #f7f8fb, #e4e8ef);
          border: 1px solid rgba(255,255,255,.85);
        }
        .hr-raised { box-shadow: 14px 18px 36px rgba(143,157,180,.45), -10px -10px 26px var(--hr-hi); }
        .hr-card { box-shadow: 5px 5px 12px rgba(143,157,180,.42), -5px -5px 12px var(--hr-hi); }
        .hr-pressed {
          background: linear-gradient(145deg, rgba(212,218,229,.55), rgba(241,244,248,.6));
          border: 1px solid rgba(255,255,255,.45);
          box-shadow: inset 3px 3px 7px rgba(143,157,180,.5), inset -3px -3px 7px var(--hr-hi);
        }
        .hr-lift { transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
        @media (hover: hover) {
          .hr-lift:hover { transform: translateY(-3px); border-color: rgba(15,118,110,.35); }
          .hr-lift:hover .hr-arrow { transform: translate(2px, -2px); color: var(--hr-accent); }
        }
        .hr-lift:active {
          transform: scale(.98);
          box-shadow: inset 3px 3px 7px var(--hr-lo), inset -3px -3px 7px var(--hr-hi);
        }
        .hr-arrow { transition: transform .2s ease, color .2s ease; }

        .hr-name {
          background: linear-gradient(100deg, #1f2633 10%, #34445a 55%, #0f766e 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
        }

        /* ---------- Profile cards: size to their column, not the screen ---------- */
        .hr-profiles { container-type: inline-size; }
        .hr-list { display: grid; grid-template-columns: minmax(0, 1fr); gap: .75rem; }
        .hr-profile { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .75rem; padding: .75rem .875rem; text-align: left; }
        @container (min-width: 370px) {
          .hr-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .hr-profile { grid-template-columns: minmax(0, 1fr) auto; row-gap: .625rem; column-gap: .25rem; padding: .75rem; }
          .hr-profile-text { grid-column: 1 / -1; grid-row: 2; }
          .hr-profile .hr-arrow { grid-column: 2; grid-row: 1; align-self: start; }
        }

        /* Light pools */
        .hr-pool { position: absolute; border-radius: 9999px; }
        .hr-pool-a { background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(255,255,255,0) 68%); }
        .hr-pool-b { background: radial-gradient(circle, rgba(20,184,166,.16) 0%, rgba(20,184,166,0) 68%); }

        .hr-pulse { animation: hr-pulse 1.8s ease-out infinite; }
        @keyframes hr-pulse { 0% { box-shadow: 0 0 0 0 rgba(13,148,136,.45); } 100% { box-shadow: 0 0 0 8px rgba(13,148,136,0); } }

        @media (prefers-reduced-motion: reduce) {
          .hr-root *, .hr-root *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* Background light pools and dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hr-pool hr-pool-a -left-40 top-[10%] h-[480px] w-[480px] md:h-[640px] md:w-[640px]" />
        <div className="hr-pool hr-pool-b -right-40 bottom-[8%] h-[480px] w-[480px] md:h-[680px] md:w-[680px]" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: 'radial-gradient(rgba(100,116,139,0.18) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      {/* Navbar stays outside every transformed layer so `fixed` keeps working */}
      <Navbar />

      <div className="hr-grid relative z-10">
        {/* ---------------- Copy ---------------- */}
        <div className="hr-copy gap-5">
          <p className="hr-pressed inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-[color:var(--hr-ink-2)] sm:text-[13px]">
            <span aria-hidden="true" className="hr-pulse h-2 w-2 shrink-0 rounded-full bg-teal-600" />
            CS &rsquo;28 at BIT Mesra &middot; 9.11 CGPA
          </p>

          <h1 id="hero-title" className="font-extrabold leading-[0.95] tracking-tight">
            <span className="block text-2xl font-semibold text-[color:var(--hr-ink-2)] sm:text-3xl">
              Hi, I&rsquo;m
            </span>
            <span className="hr-name block pb-[0.08em] pr-[0.04em]">Saurav</span>
          </h1>

          <p className="text-lg font-bold leading-snug tracking-tight [text-wrap:balance] text-[color:var(--hr-ink)] sm:text-xl">
            Full-stack engineer &middot; Mobile &amp; AI developer
          </p>

          <p className="max-w-[32rem] text-[15px] leading-relaxed text-[color:var(--hr-ink-2)] sm:text-base lg:text-lg">
            I build fast, secure, production-grade web and mobile apps end to end, and I&rsquo;m
            now adding data analysis and machine learning.
          </p>

          <div className="hr-actions">
            <ContactButton />
            <a
              href="#projects"
              className={`hr-card hr-lift group/btn inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-[color:var(--hr-ink)] ${focusRing}`}
            >
              View my work
              <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-y-0.5">
                &darr;
              </span>
            </a>
          </div>

          {/* Coding profiles */}
          <div className="hr-profiles mt-1">
            <p className="mb-3 text-sm font-semibold text-[color:var(--hr-ink-2)]">
              Find me solving problems on
            </p>
            <ul className="hr-list">
              {PROFILES.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} profile, ${p.handle} (opens in a new tab)`}
                    className={`hr-card hr-lift hr-profile h-full rounded-2xl ${focusRing}`}
                  >
                    <span className="hr-pressed flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-bold text-teal-800">
                      {p.mark}
                    </span>
                    <span className="hr-profile-text min-w-0">
                      <span className="block text-sm font-bold leading-tight text-[color:var(--hr-ink)]">
                        {p.name}
                      </span>
                      <span className="block break-all text-[11px] leading-snug text-[color:var(--hr-ink-3)]">
                        @{p.handle}
                      </span>
                    </span>
                    <span className="hr-arrow text-[color:var(--hr-ink-3)]">
                      <Icon className="h-4 w-4" strokeWidth={2}>
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </Icon>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------------- Portrait ---------------- */}
        <div className="hr-media">
          <div
            ref={stageRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="hr-portrait relative"
            style={{ perspective: '1400px', '--rx': '0deg', '--ry': '0deg', '--px': '0', '--py': '0' }}
          >
            <div className="relative w-full" style={{ aspectRatio: '4 / 5' }}>
              {/* Offset backing plate for depth */}
              <div
                aria-hidden="true"
                className="hr-pressed absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] sm:translate-x-4 sm:translate-y-4 sm:rounded-[44px]"
              />

              <div
                className="group/card absolute inset-0 transition-transform duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d', transform: 'rotateX(var(--rx)) rotateY(var(--ry))' }}
              >
                <div className="hr-raised absolute inset-0 rounded-[32px] p-2 sm:rounded-[44px] sm:p-2.5">
                  <div className="relative h-full w-full overflow-hidden rounded-[24px] sm:rounded-[35px]">
                    <img
                      src={myimage}
                      alt="Kumar Saurav, full-stack developer"
                      width="440"
                      height="550"
                      decoding="async"
                      className="h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
                      style={{ objectPosition: '50% 22%' }}
                      draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/5" />
                  </div>
                </div>
              </div>

              {/* Floating icon badges, shown on every screen */}
              {ICONS.map((ic) => (
                <div
                  key={ic.label}
                  className={`absolute ${ic.pos}`}
                  style={{
                    transform: `translate3d(calc(var(--px) * ${ic.depth}px), calc(var(--py) * ${ic.depth}px), 0)`,
                    transition: 'transform 300ms ease-out',
                  }}
                >
                  <div
                    className="hr-card flex h-9 w-9 items-center justify-center rounded-full text-teal-800 sm:h-11 sm:w-11"
                    title={ic.label}
                    role="img"
                    aria-label={ic.label}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5">{ic.path}</Icon>
                  </div>
                </div>
              ))}

              {/* Badge */}
              <div
                className="hr-card absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-3.5 sm:gap-3 sm:pr-5"
              >
                <span className="hr-pressed flex h-7 w-7 items-center justify-center rounded-full text-teal-700 sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4">
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
                  </Icon>
                </span>
                <span className="text-[10px] font-bold tracking-wide text-[color:var(--hr-ink)] min-[380px]:text-[11px] sm:text-xs">
                  {BADGE_TEXT}
                </span>
              </div>
            </div>

            {/* Tagline */}
            <ul
              aria-label="Build, ship, scale"
              className="mt-9 flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--hr-ink-3)] sm:text-xs"
            >
              {TAGLINE.map((word, i) => (
                <li key={word} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-teal-600" />}
                  {word}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;