import { Component, ElementRef, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PROJECTS, Project, UPSTREAM } from '../data';
import { UiService } from '../ui.service';

const KINDS = ['all', 'systems', 'tools', 'ml'] as const;

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  template: `
<div class="kicker"><span class="p">~/projects</span><span>$ ls -la</span></div>
<h1 class="page-title">Things I've built</h1>
<p class="lede">Mostly C++, mostly from scratch. Use <kbd>j</kbd> <kbd>k</kbd> to move, <kbd>↵</kbd> to inspect, <kbd>/</kbd> to filter.</p>

<div class="bar">
  <div class="kinds" role="tablist" aria-label="Filter by kind">
    @for (k of kinds; track k) {
      <button type="button" role="tab" [attr.aria-selected]="kind() === k" [class.on]="kind() === k" (click)="kind.set(k); cur.set(0)">{{ k }}</button>
    }
  </div>
  <label class="find"><span>/</span><input id="filter" #f [value]="q()" (input)="q.set(f.value); cur.set(0)" (keydown.escape)="f.blur()" (keydown.enter)="f.blur(); openCur()" placeholder="filter" spellcheck="false" aria-label="Filter projects" /></label>
</div>

<div class="panel ls" role="list">
  <div class="lh mono" aria-hidden="true"><span>mode</span><span>lang</span><span>name</span><span class="hs">what</span></div>
  @for (p of list(); track p.name; let i = $index) {
    <button type="button" class="row" role="listitem" [class.cur]="i === cur()" (click)="cur.set(i); open(p)" [attr.data-i]="i">
      <span class="perm mono">{{ p.kind === 'systems' ? 'drwxr-xr-x' : '-rw-r--r--' }}</span>
      <span class="lang mono">{{ p.lang }}</span>
      <span class="nm mono">{{ p.name }}{{ p.kind === 'systems' ? '/' : '' }}</span>
      <span class="what">{{ p.blurb }}</span>
    </button>
  } @empty {
    <div class="empty mono">ls: no match for "{{ q() }}"</div>
  }
</div>

<section class="section">
  <h2>Upstream <small>$ git log --graph --author=adiroy28852</small></h2>
  <div class="graph">
    @for (u of upstream; track u.repo) {
      <a class="commit" [href]="u.href" target="_blank" rel="noopener">
        <span class="node" aria-hidden="true"></span>
        <span class="body">
          <span class="repo mono">{{ u.repo }} <span class="state">{{ u.state }}</span></span>
          <span>{{ u.what }}</span>
        </span>
        <span class="go mono">view ↗</span>
      </a>
    }
  </div>
</section>

@if (sel(); as p) {
  <div class="sheet-veil" (click)="close()" role="presentation"></div>
  <aside class="sheet panel" role="dialog" [attr.aria-label]="p.name + ' details'">
    <div class="panel-h"><span class="dot"></span><span>inspect · {{ p.name }}</span><button type="button" class="r x" (click)="close()" aria-label="Close">esc ✕</button></div>
    <div class="in">
      <div class="kicker"><span class="p">{{ p.lang }}</span><span>· {{ p.kind }}</span></div>
      <h2>{{ p.name }}</h2>
      <p class="lede">{{ p.blurb }}</p>
      @if (p.points.length) {
        <ul class="pts">@for (pt of p.points; track pt) { <li>{{ pt }}</li> }</ul>
      }
      @if (p.name === 'moldUDP64') {
        <p><a routerLink="/" fragment="wire" (click)="close()">See the live packet stream on the home page →</a></p>
      }
      <div class="chips">@for (s of p.stack; track s) { <span class="chip">{{ s }}</span> }</div>
      <div class="cta">
        @if (p.href) { <a class="btn pri" [href]="p.href" target="_blank" rel="noopener">Source on GitHub ↗</a> }
        @else { <span class="muted mono small">source not public</span> }
      </div>
    </div>
  </aside>
}
`,
  styles: [`
.bar { display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap; margin: 24px 0 12px; }
.kinds { display: flex; gap: 4px; flex-wrap: wrap; }
.kinds button { font: 13px var(--mono); padding: 8px 12px; min-height: 40px; border-radius: 6px; border: 1px solid var(--line); background: none; color: var(--dim); }
.kinds button.on { background: var(--acc); color: var(--acc-ink); border-color: var(--acc); }
.find { display: flex; align-items: center; gap: 8px; border: 1px solid var(--line); border-radius: 6px; padding: 0 12px; background: var(--surf); font: 14px var(--mono); color: var(--acc); }
.find input { background: none; border: 0; outline: 0; color: var(--ink); font: 16px var(--mono); height: 40px; width: 180px; }
.find:focus-within { border-color: var(--acc); }
.ls { overflow: hidden; }
.lh, .row { display: grid; grid-template-columns: 11ch 8ch minmax(0, 22ch) minmax(0, 1fr); gap: 16px; align-items: baseline; padding: 12px 16px; }
.lh { font-size: 11px; color: var(--dim); border-bottom: 1px solid var(--line); padding-block: 8px; }
.row { width: 100%; text-align: left; background: none; border: 0; border-bottom: 1px solid var(--line); font-size: 15px; scroll-margin: 90px; }
.row:last-child { border-bottom: 0; }
.row:hover, .row.cur { background: var(--sel); }
.row.cur .nm { color: var(--acc); }
.row.cur .perm::before { content: '▶ '; color: var(--acc); margin-left: -2ch; }
.perm, .lang { font-size: 12px; color: var(--dim); }
.nm { font-weight: 600; }
.what { color: var(--dim); }
@media (max-width: 760px) {
  .lh { display: none; }
  .row { grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; }
  .row .perm { display: none; } .row .lang { order: 2; } .row .nm { order: 1; } .row .what { order: 3; grid-column: 1 / -1; font-size: 14px; }
}
.empty { padding: 20px 16px; color: var(--dim); }
.graph { position: relative; padding-left: 26px; }
.graph::before { content: ''; position: absolute; left: 7px; top: 14px; bottom: 14px; width: 2px; background: var(--line); }
.commit { position: relative; display: flex; gap: 16px; align-items: center; padding: 14px 16px; margin-bottom: 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--surf); text-decoration: none; }
.commit:hover { border-color: var(--acc); color: var(--ink); }
.node { position: absolute; left: -25px; width: 14px; height: 14px; border-radius: 50%; background: var(--bg); border: 3px solid var(--acc); }
.body { display: grid; gap: 2px; flex: 1; }
.repo { font-weight: 600; }
.state { font-size: 11px; font-weight: 500; color: var(--acc-ink); background: var(--acc); padding: 1px 6px; border-radius: 3px; margin-left: 6px; vertical-align: 2px; }
.go { font-size: 12px; color: var(--dim); }
.sheet-veil { position: fixed; inset: 0; z-index: 30; background: color-mix(in srgb, var(--bg) 50%, transparent); }
.sheet { position: fixed; z-index: 31; top: 64px; right: 16px; bottom: 40px; width: min(520px, calc(100% - 32px)); overflow-y: auto; box-shadow: 0 24px 80px rgba(0,0,0,.4); animation: in .2s ease-out; }
@media (max-width: 600px) { .sheet { top: auto; left: 0; right: 0; bottom: 0; width: 100%; max-height: 82dvh; border-radius: 12px 12px 0 0; animation-name: up; } }
@keyframes in { from { transform: translateX(30px); opacity: 0; } }
@keyframes up { from { transform: translateY(40px); opacity: 0; } }
.sheet .in { padding: 22px; }
.sheet h2 { font-size: 34px; margin-bottom: 10px; }
.x { background: none; border: 0; font: 12px var(--mono); color: var(--dim); min-height: 32px; }
.x:hover { color: var(--ink); }
.pts { padding-left: 18px; margin: 0 0 18px; } .pts li { margin-bottom: 6px; } .pts li::marker { color: var(--acc); content: '› '; }
.small { font-size: 13px; }
`],
})
export class ProjectsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly ui = inject(UiService);
  readonly kinds = KINDS;
  readonly upstream = UPSTREAM;
  readonly kind = signal<(typeof KINDS)[number]>('all');
  readonly q = signal('');
  readonly cur = signal(0);
  readonly sel = signal<Project | null>(null);
  readonly list = computed(() => {
    const q = this.q().trim().toLowerCase();
    return PROJECTS.filter((p) => (this.kind() === 'all' || p.kind === this.kind()) &&
      (!q || [p.name, p.lang, p.blurb, ...p.stack].join(' ').toLowerCase().includes(q)));
  });

  ngOnInit() {
    this.route.queryParamMap.subscribe((m) => {
      const name = m.get('p');
      const p = PROJECTS.find((x) => x.name === name) ?? null;
      this.sel.set(p);
      if (p) {
        this.kind.set('all'); this.q.set('');
        this.cur.set(Math.max(0, this.list().indexOf(p)));
      }
    });
  }

  open(p: Project) { this.router.navigate([], { queryParams: { p: p.name } }); }
  openCur() { const p = this.list()[this.cur()]; if (p) this.open(p); }
  close() { this.router.navigate([], { queryParams: {} }); }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement;
    if (this.ui.palette() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (e.key === 'Escape' && this.sel()) { this.close(); return; }
    if (this.sel()) return;
    const n = this.list().length;
    if (!n) return;
    if (e.key === 'j' || e.key === 'ArrowDown') { e.preventDefault(); this.move(Math.min(n - 1, this.cur() + 1)); }
    else if (e.key === 'k' || e.key === 'ArrowUp') { e.preventDefault(); this.move(Math.max(0, this.cur() - 1)); }
    else if (e.key === 'Enter' && (t === document.body || !t.closest('a,button'))) { e.preventDefault(); this.openCur(); }
  }

  private move(i: number) {
    this.cur.set(i);
    setTimeout(() => this.host.nativeElement.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }
}
