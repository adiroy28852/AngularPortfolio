import { Component } from '@angular/core';
import { CP, LINKS } from '../data';

@Component({
  selector: 'app-cp',
  standalone: true,
  template: `
<div class="kicker"><span class="p">~/cp</span><span>$ cat /proc/cp</span></div>
<h1 class="page-title">Competitive programming</h1>
<p class="lede">It started as interview prep on LeetCode during college and turned into the part of programming I enjoy most. These days I compete on LeetCode, Codeforces, AtCoder and CodeChef as <span class="mono acc">adiroy2</span> (<span class="mono acc">adiroyc</span> on CodeChef).</p>

<div class="big">
  @for (s of cp.stats; track s.k) {
    @if (s.href) {
      <a class="panel cell" [href]="s.href" target="_blank" rel="noopener"><span class="k mono">{{ s.k }} ↗</span><b>{{ s.v }}</b><span class="muted">{{ s.sub }}</span></a>
    } @else {
      <div class="panel cell"><span class="k mono">{{ s.k }}</span><b>{{ s.v }}</b><span class="muted">{{ s.sub }}</span></div>
    }
  }
</div>

<section class="section">
  <h2>Best contest finishes <small>global rank, lower is better</small></h2>
  <div class="panel ranks">
    @for (r of cp.ranks; track r.contest) {
      <div class="rr">
        <span class="c">{{ r.contest }}</span>
        <span class="bar" aria-hidden="true"><i [style.width.%]="100 - r.rank / 10"></i></span>
        <span class="n mono">#{{ r.rank }}</span>
      </div>
    }
  </div>
</section>

<section class="section">
  <h2>Profiles</h2>
  <div class="profiles">
    @for (l of profiles; track l.label) {
      <a class="btn" [href]="l.href" target="_blank" rel="noopener">{{ l.label }} <span class="muted">/{{ l.handle }}</span> ↗</a>
    }
  </div>
</section>
`,
  styles: [`
.big { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; margin-top: 32px; }
.cell { display: grid; gap: 6px; padding: 20px; text-decoration: none; }
a.cell:hover { border-color: var(--acc); color: var(--ink); }
.cell .k { font-size: 12px; color: var(--dim); }
.cell b { font: 700 clamp(30px, 4vw, 42px)/1 var(--head); color: var(--acc); }
.ranks { padding: 8px 0; }
.rr { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) 6ch; gap: 16px; align-items: center; padding: 10px 16px; }
@media (max-width: 600px) { .rr { grid-template-columns: minmax(0, 1fr) 6ch; } .bar { grid-column: 1 / -1; order: 3; } }
.bar { height: 8px; background: var(--surf2); border-radius: 4px; overflow: hidden; }
.bar i { display: block; height: 100%; background: var(--acc); border-radius: 4px; }
.n { text-align: right; font-weight: 600; }
.profiles { display: flex; flex-wrap: wrap; gap: 10px; }
`],
})
export class CpComponent {
  readonly cp = CP;
  readonly profiles = [LINKS['leetcode'], LINKS['codeforces'], LINKS['atcoder'], LINKS['codechef'], LINKS['github']];
}
