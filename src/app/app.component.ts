import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Line, SESSIONS, run, suggestions } from './commands';
import { SCHEMES, Scheme, UiService } from './ui.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
<div class="shell">
  <header class="topbar">
    <div class="in">
      <a class="brand" routerLink="/" aria-label="Home"><span>ARC<b>.</b></span></a>
      <nav class="sessions" aria-label="Sections">
        @for (s of sessions; track s.key) {
          <a [routerLink]="s.path" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: s.path === '/' }"><span>{{ s.key }}:</span>{{ s.name }}</a>
        }
      </nav>
      <div class="themes">
        <button class="tb-btn" (click)="ui.themes.set(!ui.themes())" title="Colour scheme (t cycles)" aria-label="Choose colour scheme" aria-haspopup="true" [attr.aria-expanded]="ui.themes()">◐ <span class="hide-s">{{ ui.scheme() }}</span></button>
        @if (ui.themes()) {
          <div class="theme-menu" role="menu" aria-label="Colour schemes">
            <div class="tm-h mono">:colorscheme <span>{{ schemes.length }}</span></div>
            <div class="tm-grid">
              @for (s of schemes; track s) {
                <button role="menuitemradio" type="button" [attr.aria-checked]="ui.scheme() === s" [class.on]="ui.scheme() === s" (click)="pick(s)">
                  <span class="sw" [attr.data-scheme]="s" aria-hidden="true"><i></i><i></i><i></i></span>{{ s }}
                </button>
              }
            </div>
            <div class="tm-f mono">t cycles · esc closes</div>
          </div>
        }
      </div>
      <button class="tb-btn" (click)="ui.openPalette()" aria-label="Open command palette"><kbd>{{ mod }}K</kbd></button>
    </div>
  </header>

  <main id="main"><router-outlet /></main>

  <footer class="status" aria-label="Status line">
    <span class="mode" [class.cmd]="ui.palette()">{{ ui.palette() ? 'COMMAND' : 'NORMAL' }}</span>
    <span class="seg">{{ dir() }}</span>
    <span class="seg hide-s">C++ · Linux · networking</span>
    <span class="grow"></span>
    <span class="seg r hide-s">{{ ui.scheme() }}</span>
    <span class="seg r hide-s">up {{ uptime() }}</span>
    <span class="seg r">{{ clock() }} IST</span>
  </footer>
</div>

@if (ui.palette()) {
  <div class="veil" (click)="close()" role="presentation">
    <div class="palette" role="dialog" aria-label="Command palette" (click)="$event.stopPropagation()">
      <div class="row">
        <b>:</b>
        <input #box [value]="query()" (input)="query.set(box.value); hl.set(0)" (keydown)="key($event)"
          placeholder="type a command, or help" spellcheck="false" autocomplete="off" aria-label="Command" />
      </div>
      @if (matches().length) {
        <ul role="listbox">
          @for (m of matches(); track m.cmd; let i = $index) {
            <li><button type="button" [class.hl]="i === hl()" (mouseenter)="hl.set(i)" (click)="exec(m.cmd)">{{ m.cmd }}<small>{{ m.desc }}</small></button></li>
          }
        </ul>
      }
      @if (out().length) {
        <div class="out" aria-live="polite">
          @for (l of out(); track $index) { <div [class]="l.cls ?? ''">{{ l.text }}</div> }
        </div>
      }
      <div class="hint"><span><kbd>↑</kbd><kbd>↓</kbd> pick</span><span><kbd>↵</kbd> run</span><span><kbd>tab</kbd> complete</span><span><kbd>esc</kbd> close</span></div>
    </div>
  </div>
}
`,
})
export class AppComponent implements OnInit, OnDestroy {
  readonly ui = inject(UiService);
  private readonly router = inject(Router);
  readonly sessions = SESSIONS;
  readonly schemes = SCHEMES;
  readonly mod = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'ctrl+';

  readonly query = signal('');
  readonly hl = signal(0);
  readonly out = signal<Line[]>([]);
  readonly path = signal('/');
  readonly dir = computed(() => {
    const p = this.path().split(/[?#]/)[0];
    const s = SESSIONS.find((x) => x.path === p);
    return s ? s.dir : '~' + p;
  });
  private readonly started = Date.now();
  readonly uptime = signal('00:00');
  readonly clock = signal('');
  private all = suggestions();
  readonly matches = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.all.filter((s) => s.cmd.startsWith('goto') || s.cmd === 'help' || s.cmd === 'tree').slice(0, 8);
    const words = q.split(/\s+/);
    return this.all.filter((s) => words.every((w) => s.cmd.includes(w))).slice(0, 8);
  });

  @ViewChild('box') box?: ElementRef<HTMLInputElement>;
  private timer?: ReturnType<typeof setInterval>;
  private lastG = 0;

  constructor() {
    effect(() => {
      if (this.ui.palette()) {
        this.query.set(this.ui.paletteSeed());
        this.hl.set(0);
        setTimeout(() => this.box?.nativeElement.focus());
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => this.path.set((e as NavigationEnd).urlAfterRedirects));
    const tick = () => {
      const s = Math.floor((Date.now() - this.started) / 1000);
      const m = Math.floor(s / 60);
      this.uptime.set(m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}m` : `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`);
      this.clock.set(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()));
    };
    tick();
    this.timer = setInterval(tick, 1000);
  }

  ngOnDestroy() { clearInterval(this.timer); }

  close() { this.ui.palette.set(false); }

  pick(s: Scheme) { this.ui.setScheme(s); this.ui.themes.set(false); }

  @HostListener('document:click', ['$event'])
  outside(e: MouseEvent) {
    if (this.ui.themes() && !(e.target as HTMLElement).closest('.themes')) this.ui.themes.set(false);
  }

  key(e: KeyboardEvent) {
    const n = this.matches().length;
    if (e.key === 'ArrowDown') { e.preventDefault(); this.hl.set(n ? (this.hl() + 1) % n : 0); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.hl.set(n ? (this.hl() - 1 + n) % n : 0); }
    else if (e.key === 'Tab') { e.preventDefault(); const m = this.matches()[this.hl()]; if (m) this.query.set(m.cmd); }
    else if (e.key === 'Escape') { e.preventDefault(); this.close(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const typed = this.query().trim();
      const m = this.matches()[this.hl()];
      // Run what was typed when it is a whole command; otherwise take the highlighted suggestion.
      this.exec(!typed || !this.isComplete(typed) ? (m ? m.cmd : typed) : typed);
    }
  }

  private isComplete(t: string) {
    return /^(whoami|help|clear|tree|ls|exit|uname|sudo\s+\S+|theme|copy\s+\S+|cd\s+\S+|man\s+\S+)$/i.test(t) || this.all.some((s) => s.cmd === t);
  }

  exec(cmd: string) {
    const r = run(cmd, this.uptime());
    this.query.set('');
    this.hl.set(0);
    let lines = [...this.out(), ...(cmd ? [{ text: `: ${cmd}`, cls: 'muted' as const }] : []), ...r.lines].slice(-40);
    for (const fx of r.effects) {
      switch (fx.kind) {
        case 'route': this.router.navigate([fx.path], { queryParams: fx.query }); break;
        case 'href': window.open(fx.href, '_blank', 'noopener'); break;
        case 'theme': fx.scheme ? this.ui.setScheme(fx.scheme) : this.ui.cycleScheme(); break;
        case 'copy': navigator.clipboard?.writeText(fx.text).catch(() => {
          lines = [...lines, { text: `couldn't reach the clipboard; the address is ${fx.text}`, cls: 'warn' }];
          this.out.set(lines);
        }); break;
        case 'clear': lines = []; break;
        case 'close': this.close(); lines = []; break;
      }
    }
    this.out.set(lines);
    this.box?.nativeElement.focus();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); this.ui.palette() ? this.close() : this.ui.openPalette(); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape' && this.ui.themes()) { this.ui.themes.set(false); return; }
    if (e.key === 'Escape' && this.ui.palette()) { this.close(); return; }
    if (this.ui.palette()) return;
    if (e.key === '/') {
      e.preventDefault();
      const f = document.getElementById('filter');
      f ? f.focus() : this.ui.openPalette('open ');
      return;
    }
    if (e.key === ':') { e.preventDefault(); this.ui.openPalette(); return; }
    const s = SESSIONS.find((x) => x.key === e.key);
    if (s) { this.router.navigate([s.path]); return; }
    if (e.key === 't') { this.ui.cycleScheme(); return; }
    if (e.key === 'G') { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); return; }
    if (e.key === 'g') {
      const now = Date.now();
      if (now - this.lastG < 400) { window.scrollTo({ top: 0, behavior: 'smooth' }); this.lastG = 0; } else this.lastG = now;
    }
  }
}
