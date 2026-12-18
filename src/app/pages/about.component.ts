import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SPOKEN } from '../data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
<div class="kicker"><span class="p">~/about</span><span>$ man aditya</span></div>
<div class="man">
  <div class="body">
    <h1 class="page-title">About me</h1>
    <h2 class="mh">NAME</h2>
    <p>aditya: software engineer from Noida, India, who likes to know how things work underneath.</p>

    <h2 class="mh">DESCRIPTION</h2>
    <p>I studied Electronics and Communication at JIIT, where data structures and algorithms pulled me into software. LeetCode started as job prep and became competitive programming on Codeforces and AtCoder too.</p>
    <p>Today I work as a full-stack engineer on Angular, Node.js and Spring Boot, and spend my own time going lower: a Redis clone over raw sockets, Nasdaq's MoldUDP64 protocol, an order book, and pull requests to LLVM and folly.</p>

    <h2 class="mh">SEE ALSO</h2>
    <p class="mono"><a routerLink="/projects">projects(1)</a>, <a routerLink="/cp">cp(7)</a>, <a routerLink="/contact">contact(2)</a></p>
  </div>

  <aside class="side">
    <div class="panel langs">
      <div class="panel-h"><span>locale -a</span></div>
      @for (l of spoken; track l[0]) {
        <div class="lr"><span>{{ l[0] }}</span><span class="mono muted">{{ l[1] }}</span></div>
      }
    </div>
  </aside>
</div>
`,
  styles: [`
.man { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 260px); gap: clamp(24px, 5vw, 64px); }
@media (max-width: 820px) { .man { grid-template-columns: minmax(0, 1fr); } }
.body { max-width: 68ch; }
.mh { font: 600 13px var(--mono); color: var(--acc); letter-spacing: .04em; margin: 28px 0 10px; }
.body p, .body li { color: var(--ink); opacity: .92; }
.body ul { padding-left: 20px; } .body li { margin-bottom: 6px; } .body li::marker { color: var(--acc); }
.side { display: grid; gap: 12px; align-content: start; }
.lr { display: flex; justify-content: space-between; padding: 8px 14px; font-size: 14px; }
.lr + .lr { border-top: 1px solid var(--line); }
`],
})
export class AboutComponent {
  readonly spoken = SPOKEN;
}
