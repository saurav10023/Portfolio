import ContactButton from './ContactButton';

const MOON_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png';
const OBJECT_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png';
const LEGO_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png';
const GROUP_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png';

const ABOUT_TEXT =
  'Third-year Computer Science student at BIT Mesra who builds and ships production software, owning each project from requirements to deployment. Now extending a strong engineering foundation into data analysis and machine learning.';

// Concise "at a glance" facts, all from the resume.
const FACTS = [
  {
    label: 'Education',
    accent: '#0d9488',
    value: 'B.Tech, Computer Science',
    detail: 'BIT Mesra · Class of 2028 · 9.11 CGPA',
  },
  {
    label: 'Shipped',
    accent: '#7c3aed',
    value: 'School Cart, BitAttend, Bachpan School',
    detail: 'Three live products serving real users',
  },
  {
    label: 'Exploring',
    accent: '#e11d48',
    value: 'EDA, Feature Engineering, ML',
    detail: 'Building on a DSA and backend base',
  },
];

// Decorative corner art, pinned to the true corners so it never crowds the content.
const CORNER_DECOR = [
  { src: MOON_URL, pos: 'top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8', size: 'w-[64px] sm:w-[96px] md:w-[130px]', mobile: true, float: 'ab-float-a 9s' },
  { src: LEGO_URL, pos: 'top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8', size: 'w-[64px] sm:w-[96px] md:w-[130px]', mobile: true, float: 'ab-float-b 11s' },
  { src: OBJECT_URL, pos: 'bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8', size: 'w-[56px] sm:w-[84px] md:w-[110px]', mobile: false, float: 'ab-float-b 10s' },
  { src: GROUP_URL, pos: 'bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8', size: 'w-[70px] sm:w-[104px] md:w-[140px]', mobile: false, float: 'ab-float-a 12s' },
];

/* Tracks the cursor and exposes --mx / --my for the specular highlight. */
const trackPointer = (e) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="ab-root relative flex flex-col items-center justify-center overflow-hidden bg-[#e9edf3] px-6 py-20 sm:px-10 sm:py-28"
    >
      <style>{`
        .ab-root {
          --ab-ink: #3b4352;
          --ab-ink-2: #667085;
          --ab-ink-3: #98a1b2;
          --ab-lo: rgba(143,157,180,.5);
          --ab-hi: rgba(255,255,255,.95);
          color: var(--ab-ink);
        }

        /* Neumorphic surfaces */
        .ab-raised {
          background: linear-gradient(145deg, #f3f5f9, #e1e6ee);
          border: 1px solid rgba(255,255,255,.75);
          box-shadow: 8px 8px 18px var(--ab-lo), -8px -8px 18px var(--ab-hi);
        }
        .ab-pressed {
          background: linear-gradient(145deg, rgba(212,218,229,.55), rgba(241,244,248,.6));
          border: 1px solid rgba(255,255,255,.45);
          box-shadow: inset 3px 3px 7px rgba(143,157,180,.55), inset -3px -3px 7px var(--ab-hi);
        }

        .ab-title {
          background: linear-gradient(100deg, #2f3745 10%, #566176 55%, #8a94a8 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          padding-bottom: .06em;
        }

        @keyframes ab-float-a { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); } 50% { transform: translate3d(0,-14px,0) rotate(4deg); } }
        @keyframes ab-float-b { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); } 50% { transform: translate3d(0,12px,0) rotate(-4deg); } }
        @media (prefers-reduced-motion: reduce) {
          [style*="ab-"] { animation: none !important; }
        }
      `}</style>

      {/* Soft light pools and a faint dot grid behind the content (plain gradients, no blur filters) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[4%] top-[12%] h-[440px] w-[440px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,.95), rgba(255,255,255,0) 68%)' }}
        />
        <div
          className="absolute bottom-[6%] right-[4%] h-[480px] w-[480px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(148,163,184,.4), rgba(148,163,184,0) 68%)' }}
        />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: 'radial-gradient(rgba(100,116,139,0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
          }}
        />
      </div>

      {/* Ambient corner art: non-interactive, gently floating */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        {CORNER_DECOR.map((item) => (
          <div
            key={item.src + item.pos}
            className={`absolute z-0 opacity-60 md:opacity-70 ${item.size} ${item.pos} ${
              item.mobile ? '' : 'hidden sm:block'
            }`}
          >
            <img
              src={item.src}
              alt=""
              loading="lazy"
              className="h-auto w-full drop-shadow-[6px_8px_10px_rgba(143,157,180,0.55)]"
              style={{ animation: `${item.float} ease-in-out infinite` }}
            />
          </div>
        ))}
      </div>

      {/* Content lane */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-10 sm:gap-12">
        <div className="flex flex-col items-center gap-6">
          <span className="ab-pressed inline-block rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.4em] text-[color:var(--ab-ink-2)] sm:text-xs">
            Introduction
          </span>
          <h2
            className="ab-title text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 10vw, 130px)' }}
          >
            About me
          </h2>
        </div>

        <p
          className="max-w-[560px] text-center font-medium leading-relaxed text-[color:var(--ab-ink-2)]"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.25rem)' }}
        >
          {ABOUT_TEXT}
        </p>

        {/* One raised card holding three pressed-in fact wells */}
        <div className="w-full">
          <div
            onPointerMove={trackPointer}
            className="ab-raised group/glass relative overflow-hidden rounded-[28px] sm:rounded-[36px]"
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
              style={{
                background:
                  'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.7), transparent 60%)',
              }}
            />

            <ul className="relative flex flex-col gap-3 p-3 sm:gap-4 sm:p-4">
              {FACTS.map((fact) => (
                <li
                  key={fact.label}
                  className="ab-pressed group/row flex flex-col gap-1.5 rounded-[20px] px-5 py-4 sm:flex-row sm:items-center sm:gap-8 sm:rounded-[26px] sm:px-7 sm:py-5"
                >
                  <span className="flex w-28 flex-shrink-0 items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[color:var(--ab-ink-3)] sm:text-[11px]">
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover/row:scale-150"
                      style={{ backgroundColor: fact.accent }}
                    />
                    {fact.label}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[color:var(--ab-ink)] sm:text-lg">{fact.value}</p>
                    <p className="text-xs font-medium text-[color:var(--ab-ink-2)] sm:text-sm">{fact.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactButton />
      </div>
    </section>
  );
};

export default AboutSection;
