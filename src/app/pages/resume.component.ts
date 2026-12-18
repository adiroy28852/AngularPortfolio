import { Component } from '@angular/core';
import { LINKS, PROFILE, RESUME } from '../data';

@Component({
  selector: 'app-resume',
  standalone: true,
  template: `
<div class="kicker"><span class="p">~/resume</span><span>$ less AdityaRoyChowdhury.pdf</span></div>
<div class="head">
  <div>
    <h1 class="page-title">Resume</h1>
    <p class="lede">The same resume I send out, readable here. Updated {{ r.updated }}.</p>
  </div>
  <div class="acts">
    <a class="btn pri" [href]="r.pdf" download="AdityaRoyChowdhury.pdf">↓ Download PDF</a>
    <a class="btn" [href]="r.pdf" target="_blank" rel="noopener">Open PDF ↗</a>
  </div>
</div>

<article class="panel doc">
  <header class="dh">
    <h2>{{ p.name }}</h2>
    <p class="mono contact">
      <a [href]="l['email'].href">{{ p.email }}</a> ·
      <a [href]="l['linkedin'].href" target="_blank" rel="noopener">LinkedIn ↗</a> ·
      <a [href]="l['github'].href" target="_blank" rel="noopener">github/{{ l['github'].handle }} ↗</a>
    </p>
  </header>

  <section>
    <h3>Experience</h3>
    @for (x of r.experience; track x.org) {
      <div class="org">{{ x.org }}</div>
      @for (role of x.roles; track role.title) {
        <div class="row"><b>{{ role.title }}</b><span class="when mono">{{ role.when }}</span></div>
        <ul>@for (pt of role.points; track $index) { <li>{{ pt }}</li> }</ul>
      }
    }
  </section>

  <section>
    <h3>Open source</h3>
    @for (o of r.openSource; track o.name) {
      <div class="row"><b>{{ o.name }} <span class="muted">({{ o.lang }})</span></b><a class="mono sm" [href]="o.href" target="_blank" rel="noopener">pull requests ↗</a></div>
      <ul>@for (pt of o.points; track $index) { <li>{{ pt }}</li> }</ul>
    }
  </section>

  <section>
    <h3>Projects</h3>
    @for (o of r.projects; track o.name) {
      <div class="row"><b>{{ o.name }} <span class="muted">({{ o.lang }})</span></b><a class="mono sm" [href]="o.href" target="_blank" rel="noopener">GitHub ↗</a></div>
      <ul>@for (pt of o.points; track $index) { <li>{{ pt }}</li> }</ul>
    }
  </section>

  <section>
    <h3>Achievements</h3>
    <ul>@for (a of r.achievements; track $index) { <li>{{ a }}</li> }</ul>
  </section>

  <section>
    <h3>Skills</h3>
    <dl>@for (s of r.skills; track s[0]) { <dt class="mono">{{ s[0] }}</dt><dd>{{ s[1] }}</dd> }</dl>
  </section>

  <section>
    <h3>Education</h3>
    <div class="row"><b>{{ r.education.school }}</b><span class="when mono">{{ r.education.when }}</span></div>
    <p class="muted">{{ r.education.degree }} · {{ r.education.place }}</p>
  </section>
</article>
`,
  styles: [`
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
.acts { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 1em; }
.doc { margin-top: 20px; padding: clamp(18px, 4vw, 40px); max-width: 900px; }
.dh h2 { font-size: clamp(26px, 4vw, 36px); }
.contact { font-size: 13px; color: var(--dim); margin: 8px 0 0; }
section { margin-top: 28px; }
h3 { font: 600 13px var(--mono); color: var(--acc); letter-spacing: .06em; text-transform: uppercase; padding-bottom: 6px; border-bottom: 1px solid var(--line); margin-bottom: 12px; }
.org { font: 600 17px var(--head); margin-bottom: 6px; }
.row { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-top: 10px; }
.when, .sm { font-size: 12px; color: var(--dim); white-space: nowrap; }
ul { margin: 6px 0 0; padding-left: 20px; }
li { margin-bottom: 5px; color: var(--ink); opacity: .92; } li::marker { color: var(--acc); }
dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 6px 18px; margin: 0; }
dt { font-size: 13px; color: var(--dim); } dd { margin: 0; }
@media (max-width: 560px) { dl { grid-template-columns: minmax(0, 1fr); } dd { margin-bottom: 8px; } }
`],
})
export class ResumeComponent {
  readonly r = RESUME;
  readonly p = PROFILE;
  readonly l = LINKS;
}
