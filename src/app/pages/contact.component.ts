import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINKS, PROFILE, RESUME } from '../data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink],
  template: `
<div class="kicker"><span class="p">~/contact</span><span>$ ssh aditya</span></div>
<h1 class="big">Let's build something<br>close to the metal<span class="acc">.</span></h1>
<p class="lede">Want to talk about C++, systems or something you're building? Email or LinkedIn is the quickest way to reach me.</p>

<div class="mail panel">
  <span class="mono muted">$ mail</span>
  <a class="addr mono" [href]="links['email'].href">{{ p.email }}</a>
  <button type="button" class="btn" (click)="copy()">{{ copied() ? 'copied ✓' : 'copy' }}</button>
</div>

<p class="cv mono"><span class="muted">$ cat resume</span> → <a routerLink="/resume">read it here</a> or <a [href]="pdf" download="AdityaRoyChowdhury.pdf">download the PDF</a></p>

<div class="grid">
  @for (l of list; track l.label) {
    <a class="panel tile" [href]="l.href" target="_blank" rel="noopener">
      <span class="mono muted">{{ l.label }}</span>
      <b class="mono">{{ l.handle }}</b>
      <span class="go" aria-hidden="true">↗</span>
    </a>
  }
</div>
`,
  styles: [`
.big { font-size: clamp(38px, 7vw, 80px); font-weight: 700; letter-spacing: -.03em; line-height: 1; margin-bottom: 20px; }
.mail { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; padding: 18px 20px; margin: 32px 0 16px; }
.addr { font-size: clamp(15px, 2.4vw, 22px); font-weight: 600; color: var(--acc); overflow-wrap: anywhere; flex: 1; }
.cv { font-size: 14px; margin: 0 0 20px; } .cv a { color: var(--acc); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 12px; }
.tile { position: relative; display: grid; gap: 6px; padding: 18px 20px; text-decoration: none; }
.tile:hover { border-color: var(--acc); color: var(--ink); }
.tile b { font-size: 15px; overflow-wrap: anywhere; }
.go { position: absolute; top: 16px; right: 18px; color: var(--dim); }
.tile:hover .go { color: var(--acc); }
`],
})
export class ContactComponent {
  readonly pdf = RESUME.pdf;
  readonly p = PROFILE;
  readonly links = LINKS;
  readonly list = [LINKS['linkedin'], LINKS['github'], LINKS['x'], LINKS['leetcode']];
  readonly copied = signal(false);
  copy() {
    navigator.clipboard?.writeText(this.p.email).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    }).catch(() => {});
  }
}
