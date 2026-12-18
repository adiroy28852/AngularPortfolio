import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINKS, PROFILE, UPSTREAM } from '../data';
import { UiService } from '../ui.service';
import { MoldStreamComponent } from './mold-stream.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MoldStreamComponent],
  template: `
<section class="hero">
  <div class="intro">
    <div class="kicker"><span class="p">ARC</span><span>/ session 01</span><span>· {{ p.place }}</span></div>
    <h1>Aditya Roy<br>Chowdhury<span class="acc">.</span></h1>
    <p class="tag">Systems &amp; C++ engineer. I build things from the bottom up.</p>
    <p class="lede">{{ p.pitch }}</p>
    <p class="day mono">by day → software engineer &#64; Biz2x, full-stack on Angular, Node and Spring Boot</p>
    <div class="cta">
      <a class="btn pri" routerLink="/projects">Explore projects</a>
      <a class="btn" routerLink="/resume">Resume</a>
      <a class="btn" [href]="links['github'].href" target="_blank" rel="noopener">GitHub ↗</a>
      <button class="btn ghost" type="button" (click)="ui.openPalette()">or press <kbd>:</kbd></button>
    </div>
  </div>

  <aside class="panel procs" aria-label="Main projects">
    <div class="panel-h"><span class="dot"></span><span>active processes</span><span class="r">{{ procs.length }} running</span></div>
    <ol>
      @for (x of procs; track x.name; let i = $index) {
        <li>
          <a routerLink="/projects" [queryParams]="{ p: x.name }">
            <span class="i">{{ (i + 1).toString().padStart(2, '0') }}</span>
            <span class="nm">{{ x.name }}<small>{{ x.focus }}</small></span>
            <span class="st" aria-hidden="true">●</span>
          </a>
        </li>
      }
    </ol>
    <div class="panel-h up"><span>upstream</span></div>
    <ul>
      @for (u of upstream; track u.repo) {
        <li><a [href]="u.href" target="_blank" rel="noopener"><span class="nm">{{ u.repo }}<small>{{ u.what }}</small></span><span class="pr">PR ↗</span></a></li>
      }
    </ul>
  </aside>
</section>

<section class="stats" aria-label="At a glance">
  @for (s of stats; track s.k) {
    <div><b>{{ s.v }}</b><span>{{ s.k }}</span></div>
  }
</section>

<section class="section" id="wire">
  <h2>On the wire <small>moldudp64 · live, in your browser</small></h2>
  <p class="lede">MoldUDP64 is Nasdaq's way of shipping market data over UDP: packets carry sequence numbers, and a receiver that notices a gap asks for the missing messages again. This is a toy sender and receiver built on that framing. Click a packet to see its bytes.</p>
  <app-mold-stream />
</section>

<section class="section two">
  <div class="panel half">
    <div class="panel-h"><span>~/work</span></div>
    <div class="pad">
      <h3>Ships product by day</h3>
      <p class="muted">Software Engineer at Biz2x since April 2026 (Associate Software Engineer from August 2024), building full-stack on Angular, Node.js and Spring Boot.</p>
      <a routerLink="/work">git log → work &amp; education</a>
    </div>
  </div>
  <div class="panel half">
    <div class="panel-h"><span>~/cp</span></div>
    <div class="pad">
      <h3>Solves problems for fun</h3>
      <p class="muted">Guardian on LeetCode, Specialist on Codeforces, and more than 2000 problems solved across platforms.</p>
      <a routerLink="/cp">cat /proc/cp → ratings &amp; contests</a>
    </div>
  </div>
</section>
`,
  styles: [`
.hero { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: clamp(24px, 5vw, 64px); align-items: center; min-height: calc(100dvh - 200px); }
@media (max-width: 900px) { .hero { grid-template-columns: minmax(0, 1fr); min-height: 0; } }
h1 { font-size: clamp(46px, 8.4vw, 96px); font-weight: 700; letter-spacing: -.035em; line-height: .95; margin-bottom: 22px; }
.tag { font: 600 clamp(19px, 2.4vw, 24px)/1.3 var(--head); margin-bottom: 14px; }
.day { font-size: 13px; color: var(--dim); margin-top: 6px; }
.btn.ghost { background: none; border-color: transparent; color: var(--dim); }
.btn.ghost:hover { color: var(--ink); }
.procs ol, .procs ul { list-style: none; margin: 0; padding: 6px; }
.procs a { display: flex; align-items: center; gap: 14px; padding: 12px 10px; border-radius: 6px; text-decoration: none; }
.procs a:hover { background: var(--sel); color: var(--ink); }
.procs a:hover .nm { color: var(--acc); }
.procs .i { font: 12px var(--mono); color: var(--dim); }
.procs .nm { display: grid; font: 600 16px var(--mono); flex: 1; }
.procs .nm small { font: 400 12px var(--mono); color: var(--dim); margin-top: 2px; }
.procs .st { color: var(--acc); font-size: 10px; animation: pulse 2.4s ease-in-out infinite; }
.procs li:nth-child(2) .st { animation-delay: .6s; } .procs li:nth-child(3) .st { animation-delay: 1.2s; } .procs li:nth-child(4) .st { animation-delay: 1.8s; }
.procs .pr { font: 12px var(--mono); color: var(--dim); }
.procs .up { border-top: 1px solid var(--line); }
@keyframes pulse { 50% { opacity: .25; } }
.stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-block: 1px solid var(--line); margin-top: clamp(32px, 6vw, 64px); }
.stats div { padding: 22px 16px; display: grid; gap: 4px; }
.stats div + div { border-left: 1px solid var(--line); }
.stats b { font: 700 clamp(24px, 3.4vw, 38px)/1 var(--head); color: var(--acc); }
.stats span { font: 12px var(--mono); color: var(--dim); }
@media (max-width: 640px) { .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } .stats div:nth-child(3) { border-left: 0; } .stats div:nth-child(n+3) { border-top: 1px solid var(--line); } }
.section .lede { margin-bottom: 20px; }
.two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; }
.pad { padding: 20px; }
.pad h3 { font-size: 24px; margin-bottom: 10px; }
.pad a { font: 13px var(--mono); color: var(--acc); }
`],
})
export class HomeComponent {
  readonly ui = inject(UiService);
  readonly p = PROFILE;
  readonly links = LINKS;
  readonly upstream = UPSTREAM;
  readonly procs = [
    { name: 'mini-redis', focus: 'tcp · epoll · resp' },
    { name: 'moldUDP64', focus: 'binary protocol · udp' },
    { name: 'order-book', focus: 'c++' },
    { name: 'RubiksCubeSolver', focus: 'ida* · pattern databases' },
  ];
  readonly stats = [
    { v: 'LLVM', k: 'and folly, upstream PRs' },
    { v: 'Guardian', k: 'LeetCode, top 1%' },
    { v: 'Specialist', k: 'Codeforces' },
    { v: '2000+', k: 'problems solved' },
  ];
}
