import ContactButton from './ContactButton';

const ASSET_BASE =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7';

const ABOUT_TEXT =
  'I’m a third-year Computer Science student at BIT Mesra who builds and ships web and mobile apps that real people use, owning each project from requirements to deployment. I’m now learning machine learning, starting with supervised methods.';

// All content below comes from the resume (14 Dec 2026). Update numbers and ratings here.
const STATS = [
  { value: '500+', label: 'DSA problems solved' },
  { value: '9.11', label: 'CGPA out of 10' },
  { value: '50+', label: 'REST endpoints in School Cart' },
  { value: '3', label: 'Live products shipped' },
];

const WORK = [
  {
    kind: 'Paid freelance · May – Jul 2026',
    title: 'Bachpan – The Little Kingdom',
    text: 'Official school website with a secure admin portal, fee payment, admissions and careers. I still maintain it.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: 'https://bachpangumla.com',
  },
  {
    kind: 'E-commerce · for Skool Box',
    title: 'School Cart',
    text: 'Production MERN store processing real transactions, with OTP login, verified Razorpay payments and atomic stock updates.',
    stack: ['React', 'Node.js', 'MongoDB', 'Razorpay'],
    url: 'https://skool-box.vercel.app',
  },
  {
    kind: 'Android and web',
    title: 'BitAttend',
    text: 'College attendance and timetables, with holiday-aware forecasting, a skip simulator and AI import from images.',
    stack: ['React Native', 'React', 'Node.js', 'MongoDB'],
    url: 'https://one-campus-snowy.vercel.app',
  },
];

const SKILLS = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript'] },
  { group: 'Frontend & mobile', items: ['React', 'React Native', 'React Navigation', 'Context API', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { group: 'Backend & data', items: ['Node.js', 'Express', 'REST APIs', 'MVC', 'JWT', 'bcrypt', 'Role-based access', 'MongoDB', 'Mongoose', 'AsyncStorage'] },
  { group: 'Fundamentals', items: ['DSA', 'OOP', 'Operating Systems', 'DBMS'] },
  { group: 'Machine learning (learning)', items: ['EDA', 'Supervised learning', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'scikit-learn'] },
  { group: 'Tools & platforms', items: ['Git', 'GitHub', 'Razorpay', 'Cloudinary', 'Nodemailer', 'Vercel', 'Render'] },
];

const RATINGS = [
  { site: 'LeetCode', rating: '1635', url: 'https://leetcode.com/u/codebot216/' },
  { site: 'CodeChef', rating: '1451', note: '2-Star', url: 'https://www.codechef.com/users/codebot216' },
  { site: 'Codeforces', rating: '1126', url: 'https://codeforces.com/profile/sauravsonu216' },
];

const SOCIALS = [
  { name: 'GitHub', url: 'https://github.com/saurav10023' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kumar-saurav-821aa53a7' },
];

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9edf3]';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Chips = ({ items, label }) => (
  <ul aria-label={label} className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="ab-pressed rounded-full px-3 py-1 text-xs font-semibold text-[color:var(--ab-ink)]">
        {item}
      </li>
    ))}
  </ul>
);

const Heading = ({ children }) => (
  <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[color:var(--ab-ink-3)]">{children}</h3>
);

// Decorative corner art. Small on phones so it never crowds the content.
const CORNER_DECOR = [
  { file: 'moon_icon.11395d36.png', pos: 'top-3 left-3 md:top-8 md:left-8', size: 'w-12 sm:w-20 lg:w-[130px]', float: 'ab-float-a', time: '9s' },
  { file: 'lego_icon-1.703bb594.png', pos: 'top-3 right-3 md:top-8 md:right-8', size: 'w-12 sm:w-20 lg:w-[130px]', float: 'ab-float-b', time: '11s' },
  { file: 'p59_1.4659672e.png', pos: 'bottom-6 left-6 md:bottom-8 md:left-8', size: 'w-[110px] hidden xl:block', float: 'ab-float-b', time: '10s' },
  { file: 'Group_134-1.2e04f3ce.png', pos: 'bottom-6 right-6 md:bottom-8 md:right-8', size: 'w-[140px] hidden xl:block', float: 'ab-float-a', time: '12s' },
];

/* Tracks the mouse and exposes --mx / --my for the card highlight. */
const trackPointer = (e) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const AboutSection = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="ab-root relative flex flex-col items-center justify-center overflow-hidden bg-[#e9edf3] px-5 py-20 sm:px-8 sm:py-28"
  >
    <style>{`
      .ab-root {
        --ab-ink: #252c3a;
        --ab-ink-2: #465064;
        --ab-ink-3: #586276;
        --ab-lo: rgba(143,157,180,.45);
        --ab-hi: rgba(255,255,255,.95);
        color: var(--ab-ink);
      }

      .ab-raised {
        background: linear-gradient(145deg, #f7f8fb, #e4e8ef);
        border: 1px solid rgba(255,255,255,.85);
        box-shadow: 8px 10px 22px var(--ab-lo), -8px -8px 18px var(--ab-hi);
      }
      .ab-pressed {
        background: linear-gradient(145deg, rgba(212,218,229,.55), rgba(241,244,248,.6));
        border: 1px solid rgba(255,255,255,.45);
        box-shadow: inset 3px 3px 7px rgba(143,157,180,.5), inset -3px -3px 7px var(--ab-hi);
      }

      .ab-title {
        background: linear-gradient(100deg, #1f2633 10%, #34445a 55%, #0f766e 100%);
        -webkit-background-clip: text; background-clip: text;
        -webkit-text-fill-color: transparent; color: transparent;
      }

      /* One column on phones; three equal cards once there is room for them */
      .ab-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; width: 100%; }
      @media (min-width: 900px) {
        .ab-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }
      }

      .ab-card { transition: transform .25s ease; }
      .ab-glow { opacity: 0; transition: opacity .4s ease; }
      @media (hover: hover) {
        .ab-card:hover { transform: translateY(-4px); }
        .ab-card:hover .ab-glow { opacity: 1; }
      }

      @keyframes ab-float-a { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); } 50% { transform: translate3d(0,-10px,0) rotate(4deg); } }
      @keyframes ab-float-b { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); } 50% { transform: translate3d(0,10px,0) rotate(-4deg); } }
      @media (prefers-reduced-motion: reduce) {
        .ab-float, .ab-card { animation: none !important; transition: none !important; }
      }
    `}</style>

    {/* Soft light pools and a faint dot grid */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute left-[4%] top-[12%] h-[440px] w-[440px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,.95), rgba(255,255,255,0) 68%)' }}
      />
      <div
        className="absolute bottom-[6%] right-[4%] h-[480px] w-[480px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(20,184,166,.16), rgba(20,184,166,0) 68%)' }}
      />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(rgba(100,116,139,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
        }}
      />
    </div>

    {/* Corner art */}
    <div aria-hidden="true" className="pointer-events-none select-none">
      {CORNER_DECOR.map((item) => (
        <div key={item.file} className={`absolute opacity-70 ${item.size} ${item.pos}`}>
          <img
            src={`${ASSET_BASE}/${item.file}`}
            alt=""
            loading="lazy"
            className="ab-float h-auto w-full drop-shadow-[6px_8px_10px_rgba(143,157,180,0.55)]"
            style={{ animation: `${item.float} ${item.time} ease-in-out infinite` }}
          />
        </div>
      ))}
    </div>

    <div className="relative z-10 flex w-full flex-col items-center gap-10 sm:gap-12">
      <header className="flex flex-col items-center gap-5 text-center">
        <p className="ab-pressed rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--ab-ink-2)] sm:text-xs">
          Introduction
        </p>
        <h2
          id="about-title"
          className="ab-title pb-[0.06em] font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 9vw, 6.5rem)' }}
        >
          About me
        </h2>
        <p
          className="max-w-[44rem] font-medium leading-relaxed text-[color:var(--ab-ink-2)]"
          style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}
        >
          {ABOUT_TEXT}
        </p>
      </header>

      <div className="w-full max-w-[68rem]">
        {/* Key numbers */}
        <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="ab-raised flex flex-col-reverse justify-end rounded-3xl px-4 py-5 text-center">
              <dt className="mt-1 text-xs font-semibold text-[color:var(--ab-ink-2)] sm:text-sm">{stat.label}</dt>
              <dd className="ab-title text-3xl font-black sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {/* Work */}
        <div className="mt-12">
          <Heading>What I’ve shipped</Heading>
          <ul className="ab-grid">
            {WORK.map((job) => (
              <li
                key={job.title}
                onPointerMove={trackPointer}
                className="ab-card ab-raised relative flex flex-col gap-3 overflow-hidden rounded-[28px] p-6"
              >
                <div
                  aria-hidden="true"
                  className="ab-glow pointer-events-none absolute inset-0"
                  style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.8), transparent 65%)' }}
                />
                <p className="relative text-xs font-bold text-teal-800">{job.kind}</p>
                <h4 className="relative text-xl font-bold leading-snug">{job.title}</h4>
                <p className="relative text-sm leading-relaxed text-[color:var(--ab-ink-2)]">{job.text}</p>
                <div className="relative mt-auto pt-2">
                  <Chips items={job.stack} label={`${job.title} tech stack`} />
                </div>
                <a
                  href={job.url}
                  {...external}
                  aria-label={`Visit ${job.title} live site (opens in a new tab)`}
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-lg text-sm font-bold underline-offset-4 hover:underline ${focusRing}`}
                >
                  Visit live site <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills */}
        <div className="mt-12">
          <Heading>Skills</Heading>
          <div className="ab-raised grid gap-x-10 gap-y-6 rounded-[28px] p-6 sm:p-8 md:grid-cols-2">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <h4 className="mb-2.5 text-sm font-bold">{s.group}</h4>
                <Chips items={s.items} label={s.group} />
              </div>
            ))}
          </div>
        </div>

        {/* Education and problem solving */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col">
            <Heading>Education</Heading>
            <div className="ab-raised flex-1 rounded-[28px] p-6 sm:p-7">
              <h4 className="text-xl font-bold leading-snug">Birla Institute of Technology, Mesra</h4>
              <p className="mt-2 text-sm font-semibold">B.Tech, Computer Science and Engineering</p>
              <p className="mt-1 text-sm text-[color:var(--ab-ink-2)]">Aug 2024 – Jun 2028 (expected) · CGPA 9.11/10</p>
              <p className="ab-pressed mt-5 rounded-2xl px-4 py-3 text-sm font-semibold">
                G.P. Birla Scholarship, awarded twice for academic excellence
              </p>
            </div>
          </div>
          <div className="flex flex-col">
            <Heading>Problem solving</Heading>
            <ul className="ab-raised flex flex-1 flex-col justify-center gap-3 rounded-[28px] p-4 sm:p-5">
              {RATINGS.map((r) => (
                <li key={r.site}>
                  <a
                    href={r.url}
                    {...external}
                    aria-label={`${r.site} rating ${r.rating} (opens in a new tab)`}
                    className={`ab-pressed flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 ${focusRing}`}
                  >
                    <span className="text-sm font-bold">
                      {r.site}
                      {r.note && <span className="ml-2 text-xs font-semibold text-[color:var(--ab-ink-3)]">{r.note}</span>}
                    </span>
                    <span className="font-mono text-lg font-bold text-teal-800">
                      {r.rating} <span aria-hidden="true">&#8599;</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <ContactButton />
        {SOCIALS.map((link) => (
          <a
            key={link.name}
            href={link.url}
            {...external}
            className={`ab-raised inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-bold ${focusRing}`}
          >
            {link.name} <span aria-hidden="true">&#8599;</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;