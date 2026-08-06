import { useEffect, useState } from 'react'
import {
  Button, Reveal, SectionHead, Chip, FilePanel, Terminal,
  Benefits, BlueprintCard, Icon,
} from './ui'
import { useCarousel, usePerView, useCountUp, prefersReduced } from '../hooks'
import * as D from '../data'

/* ══════════════ 2 · HERO ══════════════ */
export function Hero({ onOpenFile }) {
  const [playing, setPlaying] = useState(false)
  useEffect(() => { if (!prefersReduced()) setPlaying(true) }, [])

  return (
    <section className="fo-hero" aria-labelledby="hero-title">
      <div className="fo-hero__grid" aria-hidden="true" />
      <div className="fo-container fo-hero__inner">
        <div className="fo-hero__copy">
          <Reveal as="p" className="fo-chip fo-chip--hero">
            Works with Claude Code, Cursor &amp; any coding AI
          </Reveal>

          <Reveal as="h1" delay="1" className="fo-display-l" id="hero-title">
            Stop explaining your project <span className="fo-accent">to AI.</span>
          </Reveal>

          <Reveal as="p" delay="2" className="fo-lead fo-hero__sub">
            Design the feature once, on screen. Download one file. Paste it into
            Claude Code — it reads your project and builds it.
          </Reveal>

          <Reveal delay="3" className="fo-hero__actions">
            <Button href="#library" raised>Browse 200 blueprints</Button>
            <Button as="button" type="button" variant="ghost"
                    className="fo-btn--on-dark" onClick={onOpenFile}>
              See an example file
            </Button>
          </Reveal>

          <Reveal as="ul" delay="4" className="fo-hero__assure">
            <li>No signup to browse</li>
            <li>Works with any stack</li>
            <li>We never see your code</li>
          </Reveal>

          <Reveal delay="4" className="fo-hero__strip">
            <span>Maps to</span>
            <span><b>Next.js</b> · <b>Vite</b> · <b>Nuxt</b> · <b>Remix</b> · <b>Astro</b> · <b>Express</b> · <b>NestJS</b></span>
          </Reveal>
        </div>

        <Reveal delay="2" className="fo-hero__visual">
          <FilePanel hero playing={playing} code={D.heroFile}
            label="Preview of AI_Implementation.md — the file FeatureOS produces" />
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════ 3 · TRUST BAR ══════════════ */
export function TrustBar() {
  const [count, countRef] = useCountUp(12400)
  const perView = usePerView(3, 2, 1)
  const c = useCarousel({ count: D.outcomes.length, perView, autoplay: 3200 })

  return (
    <section className="fo-section fo-section--tight fo-trust" aria-labelledby="trust-title">
      <div className="fo-container">
        <Reveal className="fo-trust__head">
          <svg className="fo-trust__shield" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="m8.5 12 2.4 2.4L15.8 9.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 className="fo-heading" id="trust-title">
            <span className="fo-accent" ref={countRef}>{count}</span> files run in real
            projects. <span className="fo-accent">94%</span> built clean.
          </h2>
          <p className="fo-small fo-muted">
            Every number on this page comes from someone answering “did it work?” after they ran it.
          </p>
        </Reveal>
      </div>

      <div className="fo-ticker" aria-roledescription="carousel" aria-label="Recent outcomes"
           onMouseEnter={() => c.setPaused(true)} onMouseLeave={() => c.setPaused(false)}>
        <div className="fo-ticker__viewport">
          <ul className="fo-ticker__track" ref={c.trackRef}>
            {D.outcomes.map((o) => (
              <li className="fo-ticker__slide" key={o.title}>
                <article className="fo-outcome">
                  <Chip variant={o.status === 'Worked' ? 'status' : 'new'}>{o.status}</Chip>
                  <h3 className="fo-title">{o.title}</h3>
                  <p className="fo-mono fo-outcome__stack">{o.stack}</p>
                  <p className="fo-small">{o.quote}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
        <button className="fo-ticker__pause" type="button"
                aria-label={c.paused ? 'Play outcome ticker' : 'Pause outcome ticker'}
                onClick={() => c.setPaused((p) => !p)}>
          {c.paused
            ? <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 4l12 8-12 8z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M9 5v14M15 5v14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>}
        </button>
      </div>
    </section>
  )
}

/* ══════════════ 4 · BEFORE / AFTER ══════════════ */
export function BeforeAfter() {
  return (
    <section className="fo-section fo-section--sky" id="problem" aria-labelledby="problem-title">
      <div className="fo-container">
        <SectionHead
          id="problem-title"
          eyebrow="03 · The problem"
          title={<>You type the same paragraph <span className="fo-accent">every single time.</span></>}
          lead="And it still forgets the webhook, the retry, and the edge case you only think of after it ships."
        />

        <div className="fo-compare">
          <Reveal className="fo-compare__bad">
            <p className="fo-eyebrow fo-eyebrow--bad">Typing it in chat</p>
            <Benefits tone="negative" items={D.compare.bad} />
            <p className="fo-compare__foot">~40 words you retype every single time</p>
          </Reveal>

          <Reveal delay="1" className="fo-notch-card fo-notch-card--sky fo-compare__good">
            <p className="fo-eyebrow">A FeatureOS file</p>
            <Benefits items={D.compare.good} />
            <p className="fo-compare__foot fo-compare__foot--good">300+ lines. Written once.</p>
          </Reveal>
        </div>

        <Reveal className="fo-center">
          <Button href="#thefile" variant="secondary">See what’s in a file</Button>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════ 5 · MANIFESTO ══════════════ */
export const Manifesto = () => (
  <section className="fo-section fo-manifesto">
    <div className="fo-container">
      <SectionHead
        center
        title={<>Design it once. <span className="fo-accent">Run it anywhere.</span> Improve it forever.</>}
        lead="FeatureOS is not a code generator and not a prompt library. It is a spec compiler: you describe a feature once, and it compiles into one file any coding AI can execute in any project."
      />
    </div>
  </section>
)

/* ══════════════ 6 · PILLAR 1 — LIBRARY ══════════════ */
export const PillarLibrary = () => (
  <section className="fo-section" id="library" aria-labelledby="library-title">
    <div className="fo-container fo-split">
      <Reveal>
        <p className="fo-eyebrow">05 · Pillar one</p>
        <h2 className="fo-display-m" id="library-title">
          Somebody <span className="fo-accent">already built it.</span>
        </h2>
        <p className="fo-lead fo-mt">
          200 feature blueprints, each one already run in real projects. Fork one,
          change what you need, export. You are never starting from a blank prompt.
        </p>
        <div className="fo-chips">
          {D.pillarLibrary.chips.map((c) => <Chip variant="stack" key={c}>{c}</Chip>)}
        </div>
        <div className="fo-mt"><Benefits items={D.pillarLibrary.benefits} /></div>
        <div className="fo-mt"><Button href="#blueprints">Open the library</Button></div>
      </Reveal>

      <div className="fo-stack fo-stack--cards">
        {D.blueprints.slice(0, 3).map((b, i) => (
          <Reveal key={b.title} delay={String(i)}>
            <BlueprintCard {...b} desc={null} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

/* ══════════════ 7 · PILLAR 2 — STUDIO ══════════════ */
export const PillarStudio = () => (
  <section className="fo-section fo-section--sky100" id="studio" aria-labelledby="studio-title">
    <div className="fo-container fo-split fo-split--reverse">
      <Reveal className="fo-notch-card fo-wire">
        <div className="fo-wire__app">
          <div className="fo-wire__tabs">
            <span className="is-on">Prototype</span><span>Data &amp; Logic</span><span>Versions</span><span>Export</span>
          </div>
          <div className="fo-wire__body">
            <div className="fo-wire__rail">
              <span>▾ Checkout</span>
              <span className="ind">Order summary</span>
              <span className="ind is-sel">Payment form</span>
              <span className="ind">Confirm</span>
              <span>▸ Success</span>
            </div>
            <div className="fo-wire__canvas">
              <div className="fo-wire__title">Checkout — Order #1042</div>
              <div className="fo-wire__field" />
              <div className="fo-wire__row"><span className="fo-wire__field" /><span className="fo-wire__field" /></div>
              <div className="fo-wire__field" />
              <div className="fo-wire__total">Total ₹2,832</div>
              <div className="fo-wire__cta">Pay now</div>
            </div>
            <div className="fo-wire__props">
              <span className="lbl">PROPERTIES</span><span className="p" /><span className="p" />
              <span className="lbl">THEME</span><span className="p" /><span className="p" />
            </div>
          </div>
        </div>
        <div className="fo-wire__chat">
          <p className="fo-mono">“add UPI above the card fields”</p>
          <p className="fo-mono fo-wire__chat-out">applied · 9 lines changed · undo</p>
        </div>
      </Reveal>

      <Reveal delay="1">
        <p className="fo-eyebrow">06 · Pillar two</p>
        <h2 className="fo-display-m" id="studio-title">
          Fix it <span className="fo-accent">before it exists.</span>
        </h2>
        <p className="fo-lead fo-mt">
          A live prototype in the browser. Change colours, add sections, edit database
          fields — or just type what you want. No code exists yet, so every change is
          instant and costs almost nothing.
        </p>
        <div className="fo-chips">
          {D.pillarStudio.chips.map((c) => <Chip variant="stack" key={c}>{c}</Chip>)}
        </div>
        <div className="fo-mt"><Benefits items={D.pillarStudio.benefits} /></div>
        <div className="fo-mt"><Button href="#cta" variant="secondary">Try the studio</Button></div>
      </Reveal>
    </div>
  </section>
)

/* ══════════════ 8 · PILLAR 3 — THE FILE ══════════════ */
export const PillarFile = ({ onOpenFile }) => (
  <section className="fo-section fo-section--dark" id="thefile" aria-labelledby="file-title">
    <div className="fo-container">
      <SectionHead
        center dark id="file-title"
        eyebrow="07 · Pillar three"
        title={<>The first thing the file says is: <span className="fo-accent fo-accent--dark">don’t write any code yet.</span></>}
      />
      <Reveal delay="1">
        <FilePanel inline code={D.analyseFile}
          label="Section one of the file: a checklist telling the agent to detect the framework, database, components and auth, then report back before writing code" />
      </Reveal>
      <Reveal as="p" delay="2" className="fo-lead fo-lead--dark fo-center-text fo-file-note">
        Most AI failures are not wrong code. They are correct code in the wrong place.
        So the file makes the AI look, and say what it saw, before it touches anything.
      </Reveal>
      <Reveal delay="3" className="fo-center">
        <Button as="button" type="button" variant="light" onClick={onOpenFile}>Read a full example</Button>
      </Reveal>
    </div>
  </section>
)

/* ══════════════ 10 · YOUR STACK ══════════════ */
export function YourStack() {
  const [active, setActive] = useState(0)

  const onKey = (e) => {
    const map = { ArrowRight: 1, ArrowLeft: -1 }
    let n
    if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = D.stacks.length - 1
    else if (e.key in map) n = (active + map[e.key] + D.stacks.length) % D.stacks.length
    else return
    e.preventDefault()
    setActive(n)
    document.getElementById(`t-${D.stacks[n].id}`)?.focus()
  }

  return (
    <section className="fo-section fo-section--sky" id="stack" aria-labelledby="stack-title">
      <div className="fo-container">
        <SectionHead
          id="stack-title"
          eyebrow="09 · Compatibility"
          title={<>One file. <span className="fo-accent">Any stack.</span></>}
          lead="The file never says “Prisma”. It says what to build, then how to build it in whatever you already use."
        />

        <Reveal className="fo-tabs">
          <div className="fo-tabs__list" role="tablist" aria-label="Choose a stack" onKeyDown={onKey}>
            {D.stacks.map((s, i) => (
              <button key={s.id} className="fo-tabs__tab" role="tab" id={`t-${s.id}`}
                      aria-controls={`p-${s.id}`} aria-selected={i === active}
                      tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                {s.label}
              </button>
            ))}
          </div>

          {D.stacks.map((s, i) => (
            <div key={s.id} className="fo-tabs__panel" role="tabpanel" id={`p-${s.id}`}
                 aria-labelledby={`t-${s.id}`} hidden={i !== active}>
              <p className="fo-mono fo-tabs__head">{s.head}</p>
              {s.fields && <p className="fo-mono fo-tabs__fields">{s.fields}</p>}
              {s.terminal
                ? <Terminal bar={s.terminal.bar} body={s.terminal.body} />
                : (
                  <table className="fo-map">
                    <thead><tr>{s.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                    <tbody>{s.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody>
                  </table>
                )}
              {s.detail && (
                <dl className="fo-detail">
                  {s.detail.map((d) => (
                    <div key={d[0]}><dt>{d[0]}</dt><dd>{d[1]}</dd></div>
                  ))}
                </dl>
              )}
              <p className="fo-small fo-muted fo-mt">{s.note}</p>
            </div>
          ))}
        </Reveal>

        <Reveal as="p" className="fo-mono fo-stacklist">{D.supportList}</Reveal>

        <Reveal as="p" className="fo-small fo-center-text">
          Something not listed? It still works — the file tells your AI to follow whatever your project already does.{' '}
          <a className="fo-btn fo-btn--ghost" href="#thefile">See all mappings</a>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════ 11 · BLUEPRINTS ══════════════ */
export function Blueprints() {
  const perView = usePerView(3, 2, 1)
  const c = useCarousel({ count: D.blueprints.length, perView, autoplay: 4500 })

  return (
    <section className="fo-section fo-section--sand" id="blueprints" aria-labelledby="bp-title">
      <div className="fo-container">
        <SectionHead
          id="bp-title"
          eyebrow="10 · Evidence"
          title={<>Real features. <span className="fo-accent">Real numbers.</span></>}
        />

        <div className="fo-deck" aria-roledescription="carousel" aria-label="Featured blueprints"
             onMouseEnter={() => c.setPaused(true)} onMouseLeave={() => c.setPaused(false)}>
          <div className="fo-deck__viewport">
            <ul className="fo-deck__track" ref={c.trackRef}>
              {D.blueprints.map((b) => (
                <li className="fo-deck__slide" key={b.title}>
                  <BlueprintCard {...b} updated={null} />
                </li>
              ))}
            </ul>
          </div>
          <div className="fo-deck__controls">
            <button className="fo-carousel__arrow" type="button" aria-label="Previous blueprints" onClick={c.prev}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="fo-carousel__dots">
              {Array.from({ length: c.max + 1 }, (_, i) => (
                <button key={i} type="button" aria-label={`Go to slide ${i + 1}`}
                        aria-current={i === c.index} onClick={() => c.go(i)} />
              ))}
            </div>
            <button className="fo-carousel__arrow" type="button" aria-label="Next blueprints" onClick={c.next}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>

        <Reveal as="p" className="fo-small fo-muted fo-center-text fo-note">
          Every percentage is people answering “did it work?” after they ran it. Not downloads. Not stars.
        </Reveal>
        <Reveal className="fo-center"><Button href="#cta" variant="secondary">Browse all 200</Button></Reveal>
      </div>
    </section>
  )
}

/* ══════════════ 12 · ECONOMICS ══════════════ */
export const Economics = () => (
  <section className="fo-section" id="economics" aria-labelledby="econ-title">
    <div className="fo-container">
      <SectionHead
        id="econ-title"
        eyebrow="11 · Economics"
        title={<>What one feature <span className="fo-accent">costs.</span></>}
      />
      <div className="fo-split fo-econ">
        <Reveal className="fo-notch-card fo-notch-card--sky fo-econ__figure">
          <p className="fo-econ__num">$0.27</p>
          <p className="fo-lead fo-econ__cap">in AI, for one brand-new feature, start to finish</p>
          <p className="fo-small fo-muted">
            A feature reused from the library: about <span className="fo-mono">$0.04</span>
          </p>
        </Reveal>

        <Reveal delay="1">
          <p className="fo-eyebrow">Where it goes</p>
          <table className="fo-cost">
            <tbody>
              {D.costRows.map((r) => (
                <tr key={r.label} className={[r.sep && 'sep', r.amber && 'amber'].filter(Boolean).join(' ')}>
                  <td>{r.label}{r.sub && <><br /><span className="fo-fine">{r.sub}</span></>}</td>
                  <td className="num">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fo-lead fo-mt">
            Ten features a month is about <span className="fo-mono">$2.70</span>. That is why the
            paid plan is <span className="fo-mono">$29</span> and the free tier can exist.
          </p>
          <p className="fo-fine">
            Estimates from published model prices. Your own AI’s cost of running the file is
            separate and depends on your plan.
          </p>
          <div className="fo-mt"><Button href="#cta">See pricing</Button></div>
        </Reveal>
      </div>
    </div>
  </section>
)

/* ══════════════ 13 · PRIVACY ══════════════ */
export const Privacy = () => (
  <section className="fo-section fo-section--dark" id="privacy" aria-labelledby="privacy-title">
    <div className="fo-container">
      <SectionHead
        center dark id="privacy-title"
        eyebrow="12 · Privacy"
        title={<>We never see <span className="fo-accent fo-accent--dark">your code.</span></>}
        lead="No scanner. No GitHub integration. No repository access. No token to grant. There is nothing to connect."
      />

      <Reveal as="figure" delay="1" className="fo-boundary">
        <svg viewBox="0 0 760 190" role="img"
             aria-label="FeatureOS on the left holds the library, studio and file generator. A dashed line separates it from your machine on the right, which holds your AI and your repository. One markdown file crosses the line, left to right.">
          <rect x="8" y="30" width="320" height="94" rx="12" fill="rgba(22,104,227,.14)" stroke="#7FB2F5" strokeWidth="1.6" />
          <text x="168" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="700">FeatureOS</text>
          <text x="168" y="90" textAnchor="middle" fill="rgba(255,255,255,.66)" fontSize="13">library · studio · file generator</text>
          <text x="168" y="110" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="12">our servers</text>

          <line x1="380" y1="8" x2="380" y2="182" stroke="rgba(255,255,255,.30)" strokeWidth="1.6" strokeDasharray="6 6" />

          <rect x="432" y="30" width="320" height="94" rx="12" fill="rgba(232,150,17,.14)" stroke="#F0B45E" strokeWidth="1.6" />
          <text x="592" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="700">Your machine</text>
          <text x="592" y="90" textAnchor="middle" fill="rgba(255,255,255,.66)" fontSize="13">your AI · your repository</text>
          <text x="592" y="110" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="12">we never see any of this</text>

          <defs>
            <marker id="bArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#7FB2F5" />
            </marker>
          </defs>
          <path d="M330 152 H600" stroke="#7FB2F5" strokeWidth="1.8" fill="none" markerEnd="url(#bArrow)" />
          <rect x="392" y="138" width="120" height="26" rx="6" fill="#111820" />
          <text x="452" y="156" textAnchor="middle" fill="#7FB2F5" fontSize="12.5" fontFamily="'IBM Plex Mono', monospace">one .md file</text>
        </svg>
      </Reveal>

      <Reveal as="p" delay="2" className="fo-lead fo-lead--dark fo-center-text fo-file-note">
        You download a text file. Everything after that happens on your machine, with your
        AI, under your account.
      </Reveal>

      <Reveal delay="3" className="fo-center">
        <Button href="#cta" variant="light">Read the privacy note</Button>
      </Reveal>
    </div>
  </section>
)

/* ══════════════ 14 · CREDIBILITY / FINAL CTA ══════════════ */
function Stat({ to, label, suffix }) {
  const [n, ref] = useCountUp(to)
  return (
    <Reveal className="fo-stat">
      <span className="fo-stat__num" ref={ref}>{n}</span>
      {suffix && <span className="fo-stat__suffix">{suffix}</span>}
      <p className="fo-stat__label">{label}</p>
    </Reveal>
  )
}

export const FinalCta = ({ onOpenFile, badges }) => (
  <section className="fo-section fo-section--sand" id="cta" aria-labelledby="cta-title">
    <div className="fo-container">
      <div className="fo-grid fo-grid--4 fo-stats">
        {D.stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>

      {badges}

      <Reveal className="fo-notch-card fo-final">
        <h2 className="fo-display-m" id="cta-title">
          See a real one <span className="fo-accent">before you sign up.</span>
        </h2>
        <p className="fo-lead">No email needed to read an example file or browse the library.</p>
        <div className="fo-final__actions">
          <Button href="#cta" raised>Start free</Button>
          <Button as="button" type="button" variant="ghost" onClick={onOpenFile}>
            Read an example file first
          </Button>
        </div>
      </Reveal>
    </div>
  </section>
)
