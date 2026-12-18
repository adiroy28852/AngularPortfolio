// Everything the site says about Aditya lives here, so edits never touch layout code.

export interface Link { label: string; href: string; handle: string; }
export interface Project {
  name: string; lang: string; kind: 'systems' | 'ml' | 'tools';
  blurb: string; points: string[]; href?: string; stack: string[];
}

export const PROFILE = {
  name: 'Aditya Roy Chowdhury',
  handle: 'adiroy2',
  role: 'Software engineer · systems & C++',
  place: 'Noida, India',
  now: 'Software Engineer at Biz2x (joined Aug 2024)',
  pitch:
    'I like building the boring-sounding parts of computing from scratch, a key-value store, a wire protocol, an order book, just to see how they really work underneath.',
  email: 'adityaroy2.ar.ar@gmail.com',
};

export const LINKS: Record<string, Link> = {
  github:   { label: 'GitHub',     handle: 'adiroy28852', href: 'https://github.com/adiroy28852' },
  linkedin: { label: 'LinkedIn',   handle: 'aditya-roy-chowdhury', href: 'https://www.linkedin.com/in/aditya-roy-chowdhury-a248931b2/' },
  leetcode: { label: 'LeetCode',   handle: 'adiroy2', href: 'https://leetcode.com/u/adiroy2/' },
  codeforces:{ label: 'Codeforces', handle: 'adiroy2', href: 'https://codeforces.com/profile/adiroy2' },
  atcoder:  { label: 'AtCoder',    handle: 'adiroy2', href: 'https://atcoder.jp/users/adiroy2' },
  codechef: { label: 'CodeChef',   handle: 'adiroyc', href: 'https://www.codechef.com/users/adiroyc' },
  x:        { label: 'X / Twitter', handle: 'adiroy2', href: 'https://x.com/adiroy2' },
  email:    { label: 'Email',      handle: 'adityaroy2.ar.ar@gmail.com', href: 'mailto:adityaroy2.ar.ar@gmail.com' },
};

export const UPSTREAM = [
  {
    repo: 'llvm/llvm-project',
    what: 'Fixed double rounding in wide-integer to bfloat conversion expansion (#234750) and an incorrect shl(sext x, 0) fold in GlobalISel, plus Clang constexpr (#223064) and debug-info (#224660) fixes',
    state: 'C++',
    href: 'https://github.com/llvm/llvm-project/pulls?q=is%3Apr+author%3Aadiroy28852',
  },
  {
    repo: 'facebook/folly',
    what: 'Fixed a Subprocess.cpp build failure under clang with glibc 2.40+ fortify (#2757), plus CMake and sysfs topology fixes',
    state: 'C++',
    href: 'https://github.com/facebook/folly/pulls?q=is%3Apr+author%3Aadiroy28852',
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'mini-redis', lang: 'C++17', kind: 'systems',
    blurb: 'A Redis-compatible in-memory key-value store, written from scratch.',
    points: [
      'Raw TCP sockets with edge-triggered epoll and non-blocking I/O, serving many clients on one thread',
      'Speaks the RESP wire protocol, so netcat or redis-cli can talk to it',
      'SET / GET / EX / TTL / INCR / DEL / KEYS with LRU eviction',
      'Layered middleware through Strategy, Decorator and Composite patterns',
    ],
    stack: ['C++17', 'epoll', 'RESP', 'CMake'],
    href: 'https://github.com/adiroy28852/mini-redis',
  },
  {
    name: 'moldUDP64', lang: 'C++', kind: 'systems',
    blurb: 'An implementation of Nasdaq’s MoldUDP64 transport protocol.',
    points: ['The packet stream animating on the home page is laid out the way MoldUDP64 frames it: session, sequence number, message count, then length-prefixed messages.'],
    stack: ['C++', 'UDP', 'market data'],
    href: 'https://github.com/adiroy28852/moldUDP64',
  },
  {
    name: 'order-book', lang: 'C++20', kind: 'systems',
    blurb: 'A limit order book and matching engine with FIFO price-time priority.',
    points: [
      'Limit and market orders, multi-level partial fills, cancel by ID',
      'Orders owned through unique_ptr in a hash-map index; price levels hold non-owning FIFO queues in sorted maps',
      '33 deterministic tests and an invariant checker for order placement and level totals',
    ],
    stack: ['C++20', 'matching engine', 'CMake'],
    href: 'https://github.com/adiroy28852/order-book',
  },
  {
    name: 'RubiksCubeSolver', lang: 'C++', kind: 'systems',
    blurb: 'A 3×3 cube solver with three cube models and four search strategies.',
    points: [
      '1D, 3D and bitboard representations of the cube',
      'DFS, BFS and IDDFS solvers, plus Korf’s IDA*',
      'IDA* guided by a corner pattern database stored through depth 8',
      'Solves 13-move scrambles in under 10 seconds',
    ],
    stack: ['C++', 'IDA*', 'pattern DBs'],
    href: 'https://github.com/adiroy28852/RubiksCubeSolver',
  },
  {
    name: 'droidcp', lang: 'Python', kind: 'tools',
    blurb: 'A two-pane terminal file manager for copying files between a Mac and an Android phone over USB.',
    points: ['Mac on the left, phone on the right; select on either side and press c to copy across'],
    stack: ['Python', 'adb', 'TUI'],
    href: 'https://github.com/adiroy28852/macAndroidTransfer',
  },
  {
    name: 'macGames', lang: 'Shell', kind: 'tools',
    blurb: 'Getting Windows-native games to run on a Mac, for free.',
    points: [],
    stack: ['Shell'],
    href: 'https://github.com/adiroy28852/macGames',
  },
  {
    name: '2048.cpp', lang: 'C++', kind: 'tools',
    blurb: 'A simple console 2048.',
    points: [],
    stack: ['C++'],
    href: 'https://github.com/adiroy28852/2048.cpp',
  },
  {
    name: 'deep-hedging', lang: 'Python', kind: 'ml',
    blurb: 'Deep hedging with GANs, inspired by the Adversarial Deep Hedging paper.',
    points: [],
    stack: ['Python', 'GANs', 'Jupyter'],
    href: 'https://github.com/adiroy28852/Deep-hedging-using-GAN-et-al.-',
  },
  {
    name: 'osteosarcoma-detection', lang: 'Python', kind: 'ml',
    blurb: 'Detecting osteosarcoma in histology images with classical ML.',
    points: [
      'GLCM feature extraction with CellProfiler, thousands of images in 10–12 s',
      'XGBoost on entropy, ASM, contrast and similar features: 90%+ accuracy',
      'Compared against a multi-class SVM baseline at 53%',
    ],
    stack: ['Python', 'XGBoost', 'SVM'],
    href: 'https://github.com/adiroy28852/Minor-Project-1',
  },
  {
    name: 'pic-tale', lang: 'Python', kind: 'ml',
    blurb: 'Bridging images and text in both directions.',
    points: [
      'Stable Diffusion img2img pipeline through the Hugging Face API',
      'Image-to-text with YOLO segmentation and a CLIP interrogator',
      'An LLM turns the extracted words into simple sentences',
    ],
    stack: ['Python', 'Stable Diffusion', 'YOLO', 'CLIP'],
  },
];

export const WORK = [
  {
    when: 'Aug 2024 – now', title: 'Software Engineer', org: 'Biz2x',
    text: 'Software Engineer since Apr 2026, after starting as an Associate Software Engineer in Aug 2024. Full-stack work across the product, from the Angular screens down to the services, queues and databases behind them.',
    points: [
      'Front ends in Angular and TypeScript',
      'Backend services and REST APIs in Node.js / Express and Java / Spring Boot, with Python / FastAPI where it fits',
      'Event-driven processing on AWS with Lambda, SQS and SNS, files on S3, monitoring in CloudWatch',
      'Data in MySQL and MongoDB, including query and index tuning, with Redis for caching',
      'LLM features built on Amazon Bedrock with retrieval-augmented generation',
    ],
    stack: [
      ['frontend', ['Angular', 'TypeScript', 'JavaScript', 'HTML / CSS']],
      ['backend', ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Python', 'FastAPI', 'REST', 'microservices']],
      ['data', ['MySQL', 'MongoDB', 'Redis']],
      ['cloud', ['AWS Lambda', 'S3', 'SQS', 'SNS', 'CloudWatch']],
      ['ai', ['Amazon Bedrock', 'RAG']],
    ] as [string, string[]][],
    tags: [] as string[],
  },
  {
    when: 'Hackathon', title: 'Incentive Orchestrator', org: 'hackathon build',
    text: 'A real-time bounty engine for sales agents.',
    points: [] as string[],
    stack: [] as [string, string[]][],
    tags: ['Angular 17', 'NestJS on ECS Fargate', 'Lambda', 'SQS FIFO', 'AppSync', 'ElastiCache Redis', 'Bedrock'],
  },
];

export const EDUCATION = [
  { when: '2024', what: 'B.Tech, Electronics & Communication', where: 'Jaypee Institute of Information Technology', score: '7 CGPA' },
];

export const CP = {
  stats: [
    { k: 'LeetCode', v: 'Guardian', sub: 'top 1% by contest rating', href: LINKS['leetcode'].href },
    { k: 'Codeforces', v: 'Specialist', sub: 'peak rating 1500', href: LINKS['codeforces'].href },
    { k: 'CodeChef', v: '3★', sub: 'contest rating', href: LINKS['codechef'].href },
    { k: 'AtCoder', v: 'Cyan', sub: 'contest rating', href: LINKS['atcoder'].href },
    { k: 'Meta Hacker Cup', v: 'Round 2', sub: 'qualified' },
    { k: 'Solved', v: '2000+', sub: 'problems on LeetCode, Codeforces, AtCoder and CodeChef' },
    { k: 'HackerEarth', v: '1763', sub: 'peak rating' },
  ],
  ranks: [
    { contest: 'LeetCode Weekly 402', rank: 379 },
    { contest: 'LeetCode Weekly 401', rank: 482 },
    { contest: 'LeetCode Biweekly 115', rank: 895 },
    { contest: 'HackerEarth September Circuits ’23', rank: 88 },
    { contest: 'HackerEarth March Easy ’23', rank: 93 },
  ],
};

export const SPOKEN = [
  ['English', 'native'], ['Hindi', 'native'], ['Bangla', 'fluent'], ['French', 'elementary']
];

export const TOOLBOX = {
  'systems': ['C++17/20', 'STL', 'Linux', 'epoll / sockets', 'CMake', 'gdb'],
  'full stack': ['TypeScript', 'Angular', 'Node.js', 'Express.js', 'Java', 'Spring Boot', 'FastAPI'],
  'data / ml': ['Python', 'Pandas', 'NumPy', 'XGBoost', 'R', 'MATLAB'],
  'data / cloud': ['MySQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Git'],
};

// The resume, as on the PDF in src/assets (Dec 2026), minus the phone number.
export const RESUME = {
  pdf: 'assets/AdityaRoyChowdhury.pdf',
  updated: 'Dec 2026',
  experience: [
    {
      org: 'Biz2x Platform Pvt Ltd',
      roles: [
        {
          title: 'Software Engineer', when: 'Apr 2026 – present',
          points: [
            'Own a partner-facing lending API: fixed duplicate leads from concurrent requests, built webhook fan-out and SQS-driven ElasticSearch sync, completed the Regional API Gateway migration.',
            'Built contract-team round-robin assignment and fixed its production incidents (Lambda timeouts, unassigned leads, dropped emails); led the RCA for a 28-minute mail-service outage.',
            'Built debt-analysis features for a Bank Statement Analyzer across backend, orchestrator and UI.',
            'Extended the partner-bank loan feed with credit-policy and pricing versions; fixed a journal imbalance and missing documents on resend.',
          ],
        },
        {
          title: 'Associate Software Engineer', when: 'Aug 2024 – Mar 2026',
          points: [
            'Cut a payments API’s response time by 63% (13.2s → 4.9s) by profiling and rewriting MySQL queries; fixed connection-pool leaks across 4+ serverless services (up to 203 idle connections each).',
            'Built event-driven underwriter allocation on Lambda + SQS FIFO, replacing manual case assignment.',
            'Built a partner-bank loan integration and queue-based generation of compliance PDFs.',
            'Extended the partner integration API (API Gateway, Cognito): two-way case-notes sync, an input-length security fix, and callbacks for 123 partners.',
            'Built APIs for an AI voice agent: outbound calls, transcripts, and application-status tools over MCP.',
            'Built per-channel DND/mute across Marketo, SendGrid and Twilio so muted leads are never contacted, while transactional emails bypass DND across 3 services.',
            'Migrated Twilio and email crons from PHP to Node.js; restored 265 blocked customer accounts via RCA and data fixes.',
          ],
        },
      ],
    },
  ],
  openSource: [
    {
      name: 'LLVM', lang: 'C++', href: 'https://github.com/llvm/llvm-project/pulls?q=is%3Apr+author%3Aadiroy28852',
      points: [
        'CodeGen: fixed double rounding in wide-integer → bfloat conversion expansion (#234750).',
        'GlobalISel: fixed an incorrect shl(sext x, 0) fold; also Clang constexpr (#223064) and debug-info (#224660) fixes.',
      ],
    },
    {
      name: 'Meta folly', lang: 'C++, CMake', href: 'https://github.com/facebook/folly/pulls?q=is%3Apr+author%3Aadiroy28852',
      points: ['Fixed a Subprocess.cpp build failure under clang + glibc ≥ 2.40 fortify (#2757); CMake and sysfs topology fixes.'],
    },
  ],
  projects: [
    {
      name: 'Limit Order Book & Matching Engine', lang: 'C++20', href: 'https://github.com/adiroy28852/order-book',
      points: [
        'Built a matching engine with FIFO price-time priority: limit/market orders, multi-level partial fills, cancel by ID.',
        'Orders owned via unique_ptr in a hash-map index; price levels hold non-owning FIFO queues in sorted maps.',
        'Wrote 33 deterministic tests and an invariant checker for order placement and level aggregates.',
      ],
    },
    {
      name: 'Mini-Redis: In-Memory Key-Value Store', lang: 'C++17, CMake', href: 'https://github.com/adiroy28852/mini-redis',
      points: [
        'Built a Redis-compatible KV store implementing the RESP protocol over raw TCP sockets with edge-triggered epoll and non-blocking I/O, serving concurrent clients on a single thread.',
        '11 commands incl. EXPIRE/TTL/INCR; pluggable O(1) LRU eviction (Strategy) and a Decorator logging layer.',
      ],
    },
    {
      name: 'Rubik’s Cube Solver', lang: 'C++, CMake', href: 'https://github.com/adiroy28852/RubiksCubeSolver',
      points: [
        'Modelled the cube as 1D, 3D and bitboard structures; BFS/DFS/IDDFS solve 8-move scrambles in under 3 s.',
        'Implemented Korf’s IDA* with a corner pattern database (42 MiB); solves 13-move scrambles in under 10 s.',
      ],
    },
  ],
  achievements: [
    'Solved 2000+ DSA problems across LeetCode, Codeforces, AtCoder, CodeChef',
    'Guardian on LeetCode (top 1%), 3★ on CodeChef, Specialist on Codeforces (peak 1500), Cyan on AtCoder; qualified Meta Hacker Cup Round 2',
  ],
  skills: [
    ['Languages', 'C++17/20, Python, Java, JavaScript'],
    ['Systems & Tooling', 'Linux, CMake, Git, Docker, Postman, Cursor, Claude'],
    ['Frameworks & Data', 'Node.js, Express.js, Angular, FastAPI, Spring Boot, MySQL, MongoDB, Redis'],
    ['Cloud', 'AWS (Lambda, S3, SQS, SNS, CloudWatch, Bedrock)'],
  ],
  education: { school: 'Jaypee Institute of Information Technology', place: 'Noida, Uttar Pradesh', degree: 'B.Tech, Electronics and Communication Engineering', when: '2020 – 2024' },
};
