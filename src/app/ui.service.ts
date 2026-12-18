import { Injectable, signal } from '@angular/core';

export const SCHEMES = [
  'phosphor', 'midnight', 'paper', 'amber', 'cobalt', 'dusk', 'ember', 'ocean', 'neon', 'moss', 'rose', 'mono', 'arctic', 'sand', 'ink',
] as const;
export type Scheme = (typeof SCHEMES)[number];

@Injectable({ providedIn: 'root' })
export class UiService {
  readonly palette = signal(false);
  readonly themes = signal(false);
  readonly paletteSeed = signal('');
  readonly scheme = signal<Scheme>(this.readScheme());

  setScheme(s: Scheme) {
    this.scheme.set(s);
    document.documentElement.dataset['scheme'] = s;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
    try { localStorage.setItem('arc.scheme', s); } catch { /* storage may be blocked */ }
  }

  cycleScheme() {
    const i = SCHEMES.indexOf(this.scheme());
    this.setScheme(SCHEMES[(i + 1) % SCHEMES.length]);
  }

  openPalette(seed = '') {
    this.paletteSeed.set(seed);
    this.palette.set(true);
  }

  private readScheme(): Scheme {
    const s = document.documentElement.dataset['scheme'] as Scheme;
    return SCHEMES.includes(s) ? s : 'phosphor';
  }
}
