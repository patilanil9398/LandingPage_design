import { useState, useId } from 'react'
import { Button, Reveal, SectionHead, Chip, Icon } from './ui'
import * as D from '../data'

/* ══════════════ HOW IT WORKS ══════════════ */
export const Steps = () => (
  <section className="fo-section fo-section--sky100" id="how" aria-labelledby="how-title">
    <div className="fo-container">
      <SectionHead
        center id="how-title"
        eyebrow="04 · How it works"
        title={<>Three steps. <span className="fo-accent">Then it is built.</span></>}
        lead="No integration, no setup, no account needed to look around."
      />
      <div className="fo-steps">
        {D.steps.map((s, i) => (
          <Reveal key={s.n} delay={String(i)} className="fo-step">
            <span className="fo-step__n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="fo-chips">
              {s.chips.map((c) => <Chip variant="stack" key={c}>{c}</Chip>)}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

/* ══════════════ FILE ANATOMY ══════════════ */
export const Anatomy = () => (
  <section className="fo-section fo-section--dark" id="anatomy" aria-labelledby="anat-title">
    <div className="fo-container">
      <SectionHead
        center dark id="anat-title"
        eyebrow="08 · Anatomy"
        title={<>Fifteen sections. <span className="fo-accent fo-accent--dark">One of them costs money.</span></>}
        lead="Two sections are fixed text, identical in every file. Twelve are rendered from your model by template. Exactly one is written by a model."
      />

      <Reveal className="fo-legend">
        {D.anatomyLegend.map((l) => (
          <span key={l.key}>
            <i className={`fo-anat__tag--${l.key}`} style={{
              background: l.key === 'fixed' ? 'rgba(255,255,255,.24)'
                : l.key === 'template' ? '#7FB2F5' : '#F0B45E',
            }} />
            <strong style={{ color: 'rgba(255,255,255,.86)', fontWeight: 500 }}>{l.label}</strong>
            <span style={{ opacity: .7 }}>— {l.note}</span>
          </span>
        ))}
      </Reveal>

      <div className="fo-anatomy">
        {D.anatomy.map((a, i) => (
          <Reveal key={a.n} delay={String(i % 4)} className="fo-anat">
            <span className="fo-anat__n">§{a.n}</span>
            <span className="fo-anat__body">
              <span className="fo-anat__name">{a.name}</span>
              <span className={`fo-anat__tag fo-anat__tag--${a.by}`}>
                {a.by === 'ai' ? 'model-written' : a.by}
              </span>
              <span className="fo-anat__desc">{a.desc}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

/* ══════════════ PERSONAS ══════════════ */
export const Personas = () => (
  <section className="fo-section" id="who" aria-labelledby="who-title">
    <div className="fo-container">
      <SectionHead
        center id="who-title"
        eyebrow="09 · Who it’s for"
        title={<>Built for anyone who ships features <span className="fo-accent">with AI.</span></>}
        lead="The problem is the same at every size — you keep re-describing a project the AI could have looked at itself."
      />
      <div className="fo-grid fo-grid--4">
        {D.personas.map((p, i) => (
          <Reveal as="article" key={p.title} delay={String(i)} className="fo-persona">
            <Icon name={p.icon} className="fo-persona__icon" />
            <h3>{p.title}</h3>
            <p className="fo-persona__lead">{p.lead}</p>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="fo-persona__quote">“{p.quote}”</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="fo-center"><Button href="#cta">Start free</Button></Reveal>
    </div>
  </section>
)

/* ══════════════ DIFFERENTIATORS ══════════════ */
export const Differentiators = () => (
  <section className="fo-section fo-section--sky100" id="different" aria-labelledby="diff-title">
    <div className="fo-container">
      <SectionHead
        center id="diff-title"
        eyebrow="13 · What makes it different"
        title={<>Four things a chat window <span className="fo-accent">structurally cannot do.</span></>}
      />
      <div className="fo-grid fo-grid--4">
        {D.differentiators.map((d, i) => (
          <Reveal as="article" key={d.title} delay={String(i)} className="fo-diff">
            <Icon name={d.icon} className="fo-diff__icon" />
            <h3>{d.title}</h3>
            <p>{d.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal as="blockquote" className="fo-quote">
        <p className="fo-quote__mark" aria-hidden="true">“</p>
        <p className="fo-quote__text">{D.pullQuote.text}</p>
        <p className="fo-quote__sub">{D.pullQuote.sub}</p>
      </Reveal>
    </div>
  </section>
)

/* ══════════════ CALCULATOR ══════════════ */
export function Calculator() {
  const [features, setFeatures] = useState(D.calc.defaults.features)
  const [reuse, setReuse]       = useState(D.calc.defaults.reuseRate)
  const [devs, setDevs]         = useState(D.calc.defaults.devs)
  const [rate, setRate]         = useState(D.calc.defaults.rate)

  const total   = features * devs
  const reused  = Math.round(total * (reuse / 100))
  const fresh   = total - reused
  const aiCost  = fresh * D.calc.perFeature + reused * D.calc.perReuse
  const plan    = D.calc.planPrice * devs
  const hours   = total * D.calc.hoursSavedPerFeature
  const money   = hours * rate

  const usd = (n) => '$' + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const usd0 = (n) => '$' + Math.round(n).toLocaleString()

  return (
    <section className="fo-section" id="calculator" aria-labelledby="calc-title">
      <div className="fo-container">
        <SectionHead
          id="calc-title"
          eyebrow="12 · The numbers"
          title={<>What it costs <span className="fo-accent">for your team.</span></>}
          lead="Move the sliders. Every figure updates from the same per-feature costs shown above."
        />

        <div className="fo-calc">
          <div className="fo-calc__inputs">
            <Field label="Features per developer, per month" value={features} min={1} max={40}
                   onChange={setFeatures} hint="Counting anything you would have described to an AI from scratch." />
            <Field label="Developers" value={devs} min={1} max={40} onChange={setDevs}
                   hint="Everyone who would use FeatureOS, not headcount." />
            <Field label="Reused from the library" value={reuse} min={0} max={100} suffix="%"
                   onChange={setReuse} hint="A reused blueprint skips the parse entirely — it costs about a tenth." />
            <Field label="Blended hourly rate" value={rate} min={20} max={250} step={5} prefix="$"
                   onChange={setRate} hint="Only used for the time-saved figure, which is an estimate." />
          </div>

          <Reveal className="fo-calc__out">
            <div>
              <p className="fo-calc__big">{usd(aiCost)}</p>
              <p className="fo-calc__cap">of AI per month, across {total.toLocaleString()} features</p>
            </div>

            <div className="fo-calc__rows">
              <div className="fo-calc__row">
                <span>{fresh.toLocaleString()} new features × {usd(D.calc.perFeature)}</span>
                <span>{usd(fresh * D.calc.perFeature)}</span>
              </div>
              <div className="fo-calc__row">
                <span>{reused.toLocaleString()} reused × {usd(D.calc.perReuse)}</span>
                <span>{usd(reused * D.calc.perReuse)}</span>
              </div>
              <div className="fo-calc__row">
                <span>FeatureOS plan · {devs} × ${D.calc.planPrice}</span>
                <span>{usd0(plan)}</span>
              </div>
              <div className="fo-calc__row fo-calc__row--amber">
                <span>Your own AI running the file</span>
                <span>on your bill</span>
              </div>
            </div>

            <div className="fo-calc__rows" style={{ borderTop: '1px solid rgba(255,255,255,.14)', paddingTop: 8 }}>
              <div className="fo-calc__row">
                <span>Time not spent re-describing your project</span>
                <span>{Math.round(hours).toLocaleString()} h</span>
              </div>
              <div className="fo-calc__row">
                <span>At {usd0(rate)}/h, that is</span>
                <span>{usd0(money)}</span>
              </div>
            </div>

            <p className="fo-calc__note">
              AI costs use published model prices and the per-feature figures above. The time
              figure assumes {D.calc.hoursSavedPerFeature} hours saved per feature — that is an
              estimate, not a measurement, and you should replace it with your own before quoting it.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({ label, value, min, max, step = 1, onChange, hint, prefix = '', suffix = '' }) {
  const id = useId()
  return (
    <div className="fo-field">
      <label htmlFor={id}>
        {label}
        <output htmlFor={id}>{prefix}{value}{suffix}</output>
      </label>
      <input id={id} type="range" min={min} max={max} step={step} value={value}
             onChange={(e) => onChange(+e.target.value)} />
      <p className="fo-field__hint">{hint}</p>
    </div>
  )
}

/* ══════════════ FAQ ══════════════ */
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="fo-section fo-section--sky" id="faq" aria-labelledby="faq-title">
      <div className="fo-container">
        <SectionHead
          center id="faq-title"
          eyebrow="15 · Questions"
          title={<>The ones we get <span className="fo-accent">most.</span></>}
        />
        <Reveal className="fo-faq">
          {D.faqs.map((f, i) => (
            <div className="fo-faq__item" key={f.q}>
              <h3>
                <button className="fo-faq__trigger" type="button"
                        aria-expanded={open === i} aria-controls={`faq-${i}`}
                        onClick={() => setOpen(open === i ? -1 : i)}>
                  {f.q}
                  <span className="fo-faq__sign" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div className="fo-faq__panel" id={`faq-${i}`} hidden={open !== i}>{f.a}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════ TRUST BADGES ══════════════ */
export const Badges = () => (
  <div className="fo-badges">
    {D.badges.map((b, i) => (
      <Reveal key={b.title} delay={String(i)} className="fo-badge">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="m8.5 12 2.4 2.4L15.8 9.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span><strong>{b.title}</strong><em>{b.sub}</em></span>
      </Reveal>
    ))}
  </div>
)
