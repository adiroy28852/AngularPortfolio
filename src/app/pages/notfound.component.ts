import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-notfound',
  standalone: true,
  imports: [RouterLink],
  template: `
<div class="nf">
  <pre class="mono"><span class="muted">$ cd {{ path }}</span>
<span class="err">bash: cd: {{ path }}: No such file or directory</span>
<span class="muted">$ ./find-page</span>
<span class="err">Segmentation fault (core dumped)</span></pre>
  <h1 class="page-title">404</h1>
  <p class="lede">That page doesn't exist. It may have moved when the site was rebuilt.</p>
  <div class="cta"><a class="btn pri" routerLink="/">cd ~</a><a class="btn" routerLink="/projects">ls projects</a></div>
</div>
`,
  styles: [`
.nf { min-height: 50dvh; display: grid; align-content: center; }
pre { font-size: 14px; line-height: 1.8; white-space: pre-wrap; overflow-wrap: anywhere; margin: 0 0 24px; }
.err { color: var(--err); }
`],
})
export class NotFoundComponent {
  readonly path = inject(Router).url;
}
