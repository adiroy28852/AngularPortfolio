import { Component } from '@angular/core';
import { EDUCATION, TOOLBOX, WORK } from '../data';

@Component({
  selector: 'app-work',
  standalone: true,
  template: `
<div class="kicker"><span class="p">~/work</span><span>$ git log --reverse=false</span></div>
<h1 class="page-title">Work &amp; education</h1>
<p class="lede">Full-stack by trade, systems by choice. At work I build across the whole stack, from Angular front ends to Node.js and Spring Boot services on AWS; the C++ lives in my projects and upstream pull requests.</p>

<section class="section">
  <h2>Work <small>HEAD → main</small></h2>
  <ol class="log">
    @for (w of work; track w.title) {
      <li>
        <span class="node" aria-hidden="true"></span>
        <div class="when mono">{{ w.when }}</div>
        <h3>{{ w.title }} <span class="org">&#64; {{ w.org }}</span></h3>
        <p>{{ w.text }}</p>
        @if (w.points.length) {
          <ul class="pts">@for (p of w.points; track p) { <li>{{ p }}</li> }</ul>
        }
        @if (w.stack.length) {
          <div class="panel stack">
            @for (g of w.stack; track g[0]) {
              <div class="sr"><span class="sk mono">{{ g[0] }}</span><span class="chips">@for (t of g[1]; track t) { <span class="chip">{{ t }}</span> }</span></div>
            }
          </div>
        }
        @if (w.tags.length) {
          <div class="chips">@for (t of w.tags; track t) { <span class="chip">{{ t }}</span> }</div>
        }
      </li>
    }
  </ol>
</section>

<section class="section">
  <h2>Education</h2>
  <div class="panel edu">
    @for (e of edu; track e.when) {
      <div class="er">
        <span class="when mono">{{ e.when }}</span>
        <span><b>{{ e.what }}</b><br><span class="muted">{{ e.where }}</span></span>
        <span class="score mono">{{ e.score }}</span>
      </div>
    }
  </div>
</section>

<section class="section">
  <h2>Toolbox <small>$ cat ~/.toolbox</small></h2>
  <div class="tools">
    @for (g of groups; track g[0]) {
      <div class="panel tg">
        <div class="panel-h"><span>{{ g[0] }}</span></div>
        <div class="chips pad">@for (t of g[1]; track t) { <span class="chip">{{ t }}</span> }</div>
      </div>
    }
  </div>
</section>
`,
  styles: [`
.log { list-style: none; margin: 0; padding: 0 0 0 28px; position: relative; }
.log::before { content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: var(--line); }
.log li { position: relative; padding-bottom: 36px; }
.node { position: absolute; left: -27px; top: 4px; width: 14px; height: 14px; border-radius: 50%; border: 3px solid var(--acc); background: var(--bg); }
.log li:first-child .node { background: var(--acc); }
.when { font-size: 12px; color: var(--dim); margin-bottom: 6px; }
.log h3 { font-size: clamp(22px, 3vw, 28px); margin-bottom: 8px; }
.org { color: var(--acc); }
.log p { color: var(--dim); max-width: 64ch; }
.pts { margin: 10px 0 14px; padding-left: 20px; color: var(--dim); max-width: 70ch; }
.pts li { margin-bottom: 4px; } .pts li::marker { color: var(--acc); }
.stack { overflow: hidden; max-width: 760px; }
.sr { display: grid; grid-template-columns: 9ch minmax(0, 1fr); gap: 12px; padding: 10px 14px; align-items: baseline; }
.sr + .sr { border-top: 1px solid var(--line); }
.sk { font-size: 12px; color: var(--acc); }
@media (max-width: 560px) { .sr { grid-template-columns: minmax(0, 1fr); gap: 6px; } }
.edu { overflow: hidden; }
.er { display: grid; grid-template-columns: 6ch minmax(0, 1fr) auto; gap: 16px; padding: 16px; align-items: baseline; }
.er + .er { border-top: 1px solid var(--line); }
.score { color: var(--acc); font-weight: 600; }
.tools { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 12px; }
.pad { padding: 14px; }
`],
})
export class WorkComponent {
  readonly work = WORK;
  readonly edu = EDUCATION;
  readonly groups = Object.entries(TOOLBOX);
}
