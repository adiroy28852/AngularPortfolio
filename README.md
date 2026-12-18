# ARC · portfolio

My personal portfolio, rebuilt as an engineer's workstation: tmux-style sessions, a command palette, vim keys, fifteen colour schemes and a live MoldUDP64 packet-stream demo.

Live: [https://angular-portfolio-app-omega.vercel.app/](https://angular-portfolio-app-omega.vercel.app/)

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build in dist/
```

## Getting around

| Key | Does |
| --- | --- |
| `ctrl/⌘ + k` or `:` | command palette (`help` lists every command) |
| `1`–`7` | switch session: home, projects, work, cp, about, contact, resume |
| `j` / `k`, `↵` | move through projects, open the inspector |
| `/` | filter projects |
| `gg` / `G` | top / bottom |
| `t` | cycle colour scheme (or pick one from the ◐ menu) |

## Where things live

- `src/app/data.ts`: every word the site says about me. Edit content here, not in templates.
- `src/app/commands.ts`: the command palette's commands.
- `src/app/pages/`: one standalone component per session, plus `mold-stream.component.ts` for the packet demo.
- `src/styles.css`: design tokens and the fifteen colour schemes.

Built with Angular 17 (standalone components, signals), no UI libraries. `vercel.json` rewrites deep links to `index.html`.
