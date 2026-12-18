import { LINKS, PROFILE, PROJECTS, UPSTREAM } from './data';
import { SCHEMES } from './ui.service';

export interface Line { text: string; cls?: 'ok' | 'warn' | 'err' | 'muted'; }
export interface Suggestion { cmd: string; desc: string; }

export const SESSIONS = [
  { key: '1', path: '/', name: 'home', dir: '~' },
  { key: '2', path: '/projects', name: 'projects', dir: '~/projects' },
  { key: '3', path: '/work', name: 'work', dir: '~/work' },
  { key: '4', path: '/cp', name: 'cp', dir: '~/cp' },
  { key: '5', path: '/about', name: 'about', dir: '~/about' },
  { key: '6', path: '/contact', name: 'contact', dir: '~/contact' },
  { key: '7', path: '/resume', name: 'resume', dir: '~/resume' },
];

const EXTERNAL: Record<string, string> = {
  github: LINKS['github'].href, linkedin: LINKS['linkedin'].href, leetcode: LINKS['leetcode'].href,
  codeforces: LINKS['codeforces'].href, atcoder: LINKS['atcoder'].href, x: LINKS['x'].href,
  llvm: UPSTREAM[0].href, folly: UPSTREAM[1].href,
};

export function suggestions(): Suggestion[] {
  return [
    ...SESSIONS.map((s) => ({ cmd: `goto ${s.name}`, desc: `switch to session ${s.key}` })),
    ...PROJECTS.map((p) => ({ cmd: `open ${p.name}`, desc: `inspect · ${p.lang}` })),
    ...Object.keys(EXTERNAL).map((k) => ({ cmd: `open ${k}`, desc: 'new tab ↗' })),
    ...SCHEMES.map((s) => ({ cmd: `theme ${s}`, desc: 'colour scheme' })),
    { cmd: 'copy email', desc: 'copy address to clipboard' },
    { cmd: 'tree', desc: 'the site as a filesystem' },
    { cmd: 'whoami', desc: '' },
    { cmd: 'uname -a', desc: '' },
    { cmd: 'sudo hire-me', desc: '' },
    { cmd: 'help', desc: 'everything you can type' },
    { cmd: 'clear', desc: 'clear output' },
  ];
}

export type Effect =
  | { kind: 'route'; path: string; query?: Record<string, string> }
  | { kind: 'href'; href: string }
  | { kind: 'theme'; scheme?: (typeof SCHEMES)[number] }
  | { kind: 'copy'; text: string }
  | { kind: 'clear' }
  | { kind: 'close' };

export interface Result { lines: Line[]; effects: Effect[]; }

export function run(input: string, uptime: string): Result {
  const raw = input.trim();
  const [cmd, ...rest] = raw.split(/\s+/);
  const arg = rest.join(' ').toLowerCase();
  const out = (lines: Line[], effects: Effect[] = []): Result => ({ lines, effects });

  switch ((cmd || '').toLowerCase()) {
    case '': return out([]);
    case 'help': case '?': case 'man':
      if (arg === 'aditya') return out([{ text: 'Opening the manual page…', cls: 'ok' }], [{ kind: 'route', path: '/about' }, { kind: 'close' }]);
      return out([
        { text: 'goto <home|projects|work|cp|about|contact|resume>   (or press 1–7)' },
        { text: 'open <project|github|linkedin|leetcode|llvm|folly|…>' },
        { text: `theme <name>   ${SCHEMES.length} schemes: ${SCHEMES.join(', ')}` },
        { text: 'theme          no argument cycles (or press t)', cls: 'muted' },
        { text: 'copy email · tree · whoami · uname -a · clear' },
        { text: 'keys: ctrl/⌘+k or : palette · j/k move · gg/G top/bottom · esc close', cls: 'muted' },
      ]);
    case 'goto': case 'cd': {
      const target = arg.replace(/^~\/?/, '').replace(/\/$/, '') || 'home';
      const s = SESSIONS.find((x) => x.name === target || x.key === target || (target === '..' && x.name === 'home'));
      if (!s) return out([{ text: `cd: ${arg}: No such file or directory`, cls: 'err' }]);
      return out([], [{ kind: 'route', path: s.path }, { kind: 'close' }]);
    }
    case 'ls':
      return out([{ text: SESSIONS.map((s) => s.name + '/').join('   ') }, { text: 'README.md   resume.pdf → not here yet', cls: 'muted' }]);
    case 'open': {
      const p = PROJECTS.find((x) => x.name.toLowerCase() === arg);
      if (p) return out([], [{ kind: 'route', path: '/projects', query: { p: p.name } }, { kind: 'close' }]);
      if (EXTERNAL[arg]) return out([{ text: `opening ${arg} in a new tab ↗`, cls: 'ok' }], [{ kind: 'href', href: EXTERNAL[arg] }]);
      return out([{ text: `open: ${arg || '(nothing)'}: not found. Try "help".`, cls: 'err' }]);
    }
    case 'theme': case 'colo': case 'colorscheme': {
      const s = SCHEMES.find((x) => x === arg);
      if (arg && !s) return out([{ text: `E185: Cannot find color scheme '${arg}'`, cls: 'err' }]);
      return out([{ text: s ? `colorscheme ${s}` : 'cycling colour scheme', cls: 'ok' }], [{ kind: 'theme', scheme: s }]);
    }
    case 'copy':
      return out([{ text: `${PROFILE.email} copied`, cls: 'ok' }], [{ kind: 'copy', text: PROFILE.email }]);
    case 'whoami':
      return out([{ text: `${PROFILE.handle}: ${PROFILE.name}. ${PROFILE.role}. ${PROFILE.place}.` }]);
    case 'uname':
      return out([{ text: `ARC 2.0.0 #1 SMP angular-17 x86_64 · up ${uptime}` }]);
    case 'tree':
      return out([
        { text: '~' },
        { text: '├── projects/' },
        ...PROJECTS.map((p, i) => ({ text: `│   ${i === PROJECTS.length - 1 ? '└──' : '├──'} ${p.name}/` })),
        { text: '├── upstream/' },
        ...UPSTREAM.map((u, i) => ({ text: `│   ${i === UPSTREAM.length - 1 ? '└──' : '├──'} ${u.repo}` })),
        { text: '├── work/' },
        { text: '├── cp/' },
        { text: '├── about/' },
        { text: '├── contact/' },
        { text: '└── resume/AdityaRoyChowdhury.pdf' },
        { text: 'try: open mini-redis', cls: 'muted' },
      ]);
    case 'sudo':
      if (arg === 'hire-me' || arg === 'hire me')
        return out([
          { text: '[sudo] password for recruiter: ••••••••', cls: 'muted' },
          { text: 'recruiter is in the sudoers file. This incident will be reported… to Aditya.', cls: 'ok' },
        ], [{ kind: 'route', path: '/contact' }]);
      return out([{ text: 'recruiter is not in the sudoers file. Try "sudo hire-me".', cls: 'warn' }]);
    case 'rm':
      return out([{ text: 'rm: refusing to remove that. Nice try.', cls: 'warn' }]);
    case 'vim': case 'vi': case 'nvim':
      return out([{ text: "You're already in it. :q to leave.", cls: 'muted' }]);
    case 'exit': case 'q': case ':q': case 'quit':
      return out([], [{ kind: 'close' }]);
    case 'clear':
      return out([], [{ kind: 'clear' }]);
    default:
      return out([{ text: `${cmd}: command not found. Type "help".`, cls: 'err' }]);
  }
}
