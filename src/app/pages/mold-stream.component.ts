import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';

type Field = 's' | 'q' | 'c' | 'l' | 'm';
interface Packet { id: number; seq: number; count: number; msgs: string[]; state: 'ok' | 'lost' | 'retx'; }
interface Log { t: string; cls: string; }

const SESSION = 'ARC0000001';
const WORDS = ['C++', 'epoll', 'RESP', 'IDA*', 'LLVM', 'folly', 'UDP', 'TCP', 'STL', 'cache', 'mmap', 'ring', 'seq', 'gap', 'bid', 'ask', 'fill', 'heap'];

/** A small MoldUDP64 sender/receiver you can break on purpose. */
@Component({
  selector: 'app-mold-stream',
  standalone: true,
  template: `
<div class="panel mold">
  <div class="panel-h">
    <span class="dot" [class.off]="paused()"></span>
    <span>moldudp64 · session {{ session }}</span>
    <span class="r">next expected seq <b class="acc">{{ expected() }}</b></span>
  </div>

  <div class="lane" aria-label="Packets on the wire, newest on the right">
    @for (p of lane(); track p.id) {
      <button type="button" class="pkt" [class]="p.state" [class.sel]="p.id === selId()" (click)="select(p)"
        [attr.aria-label]="'Packet ' + p.seq + ', ' + p.count + ' messages, ' + p.state">
        <span class="k">{{ p.state === 'lost' ? 'dropped' : p.state === 'retx' ? 'retransmit' : 'seq' }}</span>
        <span class="v">{{ range(p) }}</span>
        <span class="n">{{ p.count }} msg{{ p.count > 1 ? 's' : '' }}</span>
      </button>
    }
  </div>

  <div class="ctl">
    <button type="button" class="btn" (click)="toggle()">{{ paused() ? '▶ resume' : '❚❚ pause' }}</button>
    <button type="button" class="btn" (click)="drop()" [disabled]="dropArmed()">{{ dropArmed() ? 'next packet will drop…' : '✕ drop a packet' }}</button>
    <span class="muted small">Drop one and watch the receiver spot the gap and ask for it again.</span>
  </div>

  <div class="split">
    <div class="hex" aria-label="Bytes of the selected packet">
      <div class="legend">
        <span class="f-s">session[10]</span><span class="f-q">sequence[8]</span><span class="f-c">count[2]</span><span class="f-l">msg len[2]</span><span class="f-m">payload</span>
      </div>
      @for (r of rows(); track r.off) {
        <div class="hr"><span class="off">{{ r.off }}</span><span class="bytes">@for (b of r.bytes; track $index) {<span [class]="'f-' + b.f">{{ b.h }}</span>}</span><span class="asc">{{ r.ascii }}</span></div>
      }
    </div>
    <div class="log" aria-live="polite">
      @for (l of log(); track $index) { <div [class]="l.cls">{{ l.t }}</div> }
    </div>
  </div>
</div>
`,
  styles: [`
.mold { overflow: hidden; }
.panel-h .dot.off { background: var(--warn); }
.lane { display: flex; gap: 8px; padding: 16px 14px; overflow-x: auto; scrollbar-width: thin; min-height: 92px; }
.pkt {
  flex: none; width: 104px; display: grid; gap: 2px; text-align: left; padding: 8px 10px; border-radius: 6px;
  border: 1px solid var(--line); background: var(--surf2); font: 12px var(--mono); animation: slide .35s ease-out;
}
.pkt .k { color: var(--dim); font-size: 11px; } .pkt .v { font-weight: 600; font-size: 14px; } .pkt .n { color: var(--dim); }
.pkt.lost { opacity: .5; border-style: dashed; text-decoration: line-through; text-decoration-color: var(--err); }
.pkt.lost .k { color: var(--err); text-decoration: none; }
.pkt.retx { border-color: var(--warn); } .pkt.retx .k { color: var(--warn); }
.pkt.sel { outline: 2px solid var(--acc); outline-offset: 1px; }
@keyframes slide { from { transform: translateX(24px); opacity: 0; } }
.ctl { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; padding: 0 14px 14px; }
.ctl .btn { min-height: 40px; }
.ctl .btn[disabled] { opacity: .7; cursor: default; color: var(--warn); }
.small { font-size: 13px; }
.split { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); border-top: 1px solid var(--line); }
@media (max-width: 820px) { .split { grid-template-columns: minmax(0, 1fr); } .log { border-left: 0 !important; border-top: 1px solid var(--line); } }
.hex { padding: 12px 14px; font: 12.5px/1.8 var(--mono); overflow-x: auto; }
.legend { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 11px; margin-bottom: 6px; }
.hr { display: flex; gap: 14px; white-space: pre; }
.off { color: var(--dim); opacity: .7; }
.bytes { display: inline-grid; grid-template-columns: repeat(16, 2.2ch); column-gap: .6ch; }
.asc { color: var(--dim); }
.f-s { color: var(--dim); } .f-q { color: var(--acc); font-weight: 600; } .f-c { color: var(--warn); }
.f-l { color: var(--err); } .f-m { color: var(--ink); }
.log { padding: 12px 14px; font: 12px/1.7 var(--mono); border-left: 1px solid var(--line); height: 210px; overflow-y: auto; display: flex; flex-direction: column-reverse; }
.log .ok { color: var(--dim); } .log .gap { color: var(--err); } .log .fix { color: var(--warn); }
`],
})
export class MoldStreamComponent implements OnInit, OnDestroy {
  readonly session = SESSION;
  readonly lane = signal<Packet[]>([]);
  readonly expected = signal(1);
  readonly paused = signal(false);
  readonly dropArmed = signal(false);
  readonly log = signal<Log[]>([]);
  readonly selId = signal(-1);
  private sent = new Map<number, string>();
  private nextSeq = 1;
  private id = 0;
  private timer?: ReturnType<typeof setInterval>;
  private pending: ReturnType<typeof setTimeout>[] = [];

  readonly selected = computed(() => this.lane().find((p) => p.id === this.selId()) ?? this.lane().at(-1));
  readonly rows = computed(() => {
    const p = this.selected();
    if (!p) return [];
    const bytes: { b: number; f: Field }[] = [];
    for (const ch of SESSION) bytes.push({ b: ch.charCodeAt(0), f: 's' });
    for (let i = 7; i >= 0; i--) bytes.push({ b: Math.floor(p.seq / 256 ** i) % 256, f: 'q' });
    bytes.push({ b: p.count >> 8, f: 'c' }, { b: p.count & 255, f: 'c' });
    for (const m of p.msgs) {
      bytes.push({ b: m.length >> 8, f: 'l' }, { b: m.length & 255, f: 'l' });
      for (const ch of m) bytes.push({ b: ch.charCodeAt(0), f: 'm' });
    }
    const rows = [];
    for (let i = 0; i < bytes.length; i += 16) {
      const chunk = bytes.slice(i, i + 16);
      rows.push({
        off: i.toString(16).padStart(4, '0'),
        bytes: chunk.map((x) => ({ h: x.b.toString(16).padStart(2, '0'), f: x.f })),
        ascii: chunk.map((x) => (x.b >= 32 && x.b < 127 ? String.fromCharCode(x.b) : '.')).join(''),
      });
    }
    return rows;
  });

  ngOnInit() {
    for (let i = 0; i < 5; i++) this.tick();
    this.timer = setInterval(() => !this.paused() && this.tick(), 1400);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
    this.pending.forEach(clearTimeout);
  }

  toggle() { this.paused.update((v) => !v); }
  drop() { this.dropArmed.set(true); if (this.paused()) this.paused.set(false); }
  select(p: Packet) { this.selId.set(p.id); }
  range(p: Packet) { return p.count > 1 ? `${p.seq}–${p.seq + p.count - 1}` : `${p.seq}`; }

  private push(p: Packet) {
    this.lane.update((l) => [...l, p].slice(-12));
  }

  private note(t: string, cls = 'ok') {
    this.log.update((l) => [{ t, cls }, ...l].slice(0, 40));
  }

  private tick() {
    const count = 1 + Math.floor(Math.random() * 3);
    const msgs = Array.from({ length: count }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
    const seq = this.nextSeq;
    msgs.forEach((m, i) => this.sent.set(seq + i, m));
    if (this.sent.size > 400) [...this.sent.keys()].slice(0, 100).forEach((k) => this.sent.delete(k));
    this.nextSeq += count;
    const p: Packet = { id: this.id++, seq, count, msgs, state: 'ok' };

    if (this.dropArmed()) {
      this.dropArmed.set(false);
      p.state = 'lost';
      this.push(p);
      return; // the receiver never sees it
    }
    this.push(p);
    this.receive(p);
  }

  private receive(p: Packet) {
    const want = this.expected();
    if (p.seq > want) {
      const from = want, to = p.seq - 1;
      this.note(`gap: expected ${from}, got ${p.seq}. requesting ${from}–${to}`, 'gap');
      this.pending.push(setTimeout(() => {
        const msgs = [];
        for (let s = from; s <= to; s++) msgs.push(this.sent.get(s) ?? '?');
        this.push({ id: this.id++, seq: from, count: to - from + 1, msgs, state: 'retx' });
        this.note(`recovered ${from}–${to} from the re-request server`, 'fix');
      }, 1100));
    } else {
      this.note(`rx seq ${p.seq}${p.count > 1 ? '–' + (p.seq + p.count - 1) : ''}: ${p.msgs.join(' ')}`);
    }
    this.expected.set(p.seq + p.count);
  }
}
