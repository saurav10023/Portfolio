// src/data/services.js
// status: 'live' = shipped in production, 'learning' = currently building skills

export const skillTabs = [
  { id: 'all', label: 'All Skills' },
  { id: 'web', label: 'Web & Backend' },
  { id: 'mobile-ai', label: 'Mobile & AI' },
  { id: 'data-ml', label: 'Data & ML' },
];

export const services = [
  {
    number: '01',
    category: 'web',
    name: 'Full-Stack Web Development',
    description:
      'End-to-end MERN applications, built independently from requirements to production deployment and post-launch maintenance.',
    highlights: [
      'School Cart & BitAttend: live platforms serving real users',
      'Modular MVC architecture for clean, scalable code',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: '#5EEAD4',
    status: 'live',
  },
  {
    number: '02',
    category: 'web',
    name: 'Responsive Websites',
    description:
      'Fast, accessible, pixel-clean websites for schools, businesses and institutions that look right on mobile, tablet and desktop.',
    highlights: [
      'Bachpan School website live for admissions and parent inquiries',
      'Cross-browser testing and edge-case debugging',
    ],
    stack: ['React.js', 'TailwindCSS', 'HTML5', 'CSS3'],
    accent: '#38BDF8',
    status: 'live',
  },
  {
    number: '03',
    category: 'web',
    name: 'REST API & Backend Design',
    description:
      'Secure, well-structured backends with proper authentication, role-based access, conflict guards and thoroughly tested endpoints.',
    highlights: [
      '50+ RESTful endpoints across Routes, Controllers and Middleware',
      'JWT rotation, Firebase OTP, CR role verification & audit history',
    ],
    stack: ['JWT', 'bcrypt', 'Firebase', 'Postman'],
    accent: '#A78BFA',
    status: 'live',
  },
  {
    number: '04',
    category: 'web',
    name: 'Payments & E-Commerce',
    description:
      'Checkout flows you can trust: payments, refunds and inventory that stay consistent even when orders fail or get cancelled.',
    highlights: [
      'Razorpay with server-side signature verification, plus COD',
      'Automated refunds and atomic per-size stock adjustments',
    ],
    stack: ['Razorpay', 'Mongoose', 'Nodemailer', 'jsPDF'],
    accent: '#FBBF24',
    status: 'live',
  },
  {
    number: '05',
    category: 'mobile-ai',
    name: 'Cross-Platform Mobile Apps',
    description:
      'Native Android and iOS apps alongside unified React web parity, sharing clean state, caching and responsive design systems.',
    highlights: [
      'BitAttend: Android, iOS & Web app with Smoked Obsidian & Soft Clay UI',
      'Offline-friendly TTL + AsyncStorage cache with inflight deduplication',
    ],
    stack: ['React Native', 'React Navigation', 'AsyncStorage', 'Lucide Icons'],
    accent: '#818CF8',
    status: 'live',
  },
  {
    number: '06',
    category: 'mobile-ai',
    name: 'AI & Vision Workflows',
    description:
      'Integrating multimodal AI into practical user flows with structured extraction, editable draft validation and reliable fallbacks.',
    highlights: [
      'Gemini Vision OCR extracting timetables & holidays from photos',
      'Interactive draft review gates & bulk text-parser fallbacks',
    ],
    stack: ['Gemini Vision API', 'OCR Parsing', 'REST APIs', 'Draft Validation'],
    accent: '#34D399',
    status: 'live',
  },
  {
    number: '07',
    category: 'data-ml',
    name: 'EDA & Data Analysis',
    description:
      'Turning raw, messy datasets into clear insight: cleaning, profiling, visualising and finding the patterns that matter.',
    highlights: [
      'Data cleaning, missing-value and outlier handling',
      'Statistical summaries and visual storytelling',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    accent: '#A3E635',
    status: 'learning',
  },
  {
    number: '08',
    category: 'data-ml',
    name: 'Feature Engineering & ML',
    description:
      'Building the features and baseline models that make predictions work, grounded in strong DSA and CS fundamentals.',
    highlights: [
      'Feature creation, encoding and scaling pipelines',
      'Model training, evaluation and iteration',
    ],
    stack: ['Python', 'Scikit-learn', 'Feature Engineering', 'ML'],
    accent: '#FB7185',
    status: 'learning',
  },
];