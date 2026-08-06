import { useReveal } from '../hooks'

/* ── Arrow glyph — the badge inside every pill button ───────── */
export const Arrow = ({ size = 15 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
       strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

/* ── §4.1 Button — pill with a flush circular icon badge ────── */
export function Button({ variant = 'primary', raised, as = 'a', children, className = '', ...rest }) {
  const Tag = as
  const cls = [
    'fo-btn', `fo-btn--${variant}`, raised && 'fo-btn--raised', className,
  ].filter(Boolean).join(' ')

  if (variant === 'ghost') return <Tag className={cls} {...rest}>{children}</Tag>

  return (
    <Tag className={cls} {...rest}>
      <span className="fo-btn__label">{children}</span>
      <span className="fo-btn__icon" aria-hidden="true"><Arrow size={variant === 'secondary' ? 14 : 15} /></span>
    </Tag>
  )
}

/* ── §5.1 Reveal wrapper ────────────────────────────────────── */
export function Reveal({ as: Tag = 'div', delay, className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`fo-reveal ${className}`.trim()} data-delay={delay} {...rest}>
      {children}
    </Tag>
  )
}

/* ── §4.2 Section head ──────────────────────────────────────── */
export function SectionHead({ eyebrow, title, lead, center, dark, id }) {
  return (
    <Reveal as="header" className={`fo-section-head${center ? ' fo-section-head--center' : ''}`}>
      {eyebrow && <p className={`fo-eyebrow${dark ? ' fo-eyebrow--dark' : ''}`}>{eyebrow}</p>}
      <h2 className="fo-display-m" id={id}>{title}</h2>
      {lead && <p className={`fo-lead${dark ? ' fo-lead--dark' : ''}`}>{lead}</p>}
    </Reveal>
  )
}

/* ── §4.7 Chip ──────────────────────────────────────────────── */
export const Chip = ({ variant, children, className = '' }) => (
  <span className={`fo-chip${variant ? ` fo-chip--${variant}` : ''} ${className}`.trim()}>{children}</span>
)

/* ── §4.4 File panel ────────────────────────────────────────────
   `@@…@@` marks an amber comment line, `## ` an azure heading.    */
function highlight(src) {
  return src.split('\n').map((line, i) => {
    if (line.startsWith('## ')) return <span key={i} className="fo-sec">{line}{'\n'}</span>
    const m = line.match(/^(\s*)@@(.*)@@(.*)$/)
    if (m) return <span key={i}>{m[1]}<span className="fo-cmt">{m[2]}</span>{m[3]}{'\n'}</span>
    return <span key={i}>{line}{'\n'}</span>
  })
}

export function FilePanel({ code, hero, inline, label, playing }) {
  const cls = ['fo-file-panel', hero && 'fo-file-panel--hero', inline && 'fo-file-panel--inline',
               playing && 'is-playing'].filter(Boolean).join(' ')
  const body = <pre className="fo-file-panel__body">{highlight(code)}</pre>
  return (
    <div className={cls} role="img" aria-label={label}>
      <div className="fo-file-panel__bar">
        <span className="fo-file-panel__dot" /><span className="fo-file-panel__dot" /><span className="fo-file-panel__dot" />
        <span className="fo-file-panel__name">AI_Implementation.md</span>
      </div>
      {hero ? <div className="fo-file-panel__scroll">{body}</div> : body}
    </div>
  )
}

/* ── §4.5 Terminal ──────────────────────────────────────────── */
export const Terminal = ({ bar, body }) => (
  <div className="fo-terminal">
    <div className="fo-terminal__bar">{bar}</div>
    <pre className="fo-terminal__body">
      {body.split('\n').map((line, i) => {
        const m = line.match(/^(\s*)@@(.*)@@(.*)$/)
        return m
          ? <span key={i}>{m[1]}<span className="fo-terminal__prompt">{m[2]}</span>{m[3]}{'\n'}</span>
          : <span key={i}>{line}{'\n'}</span>
      })}
    </pre>
  </div>
)

/* ── §4.6 Benefit list ──────────────────────────────────────── */
export const Benefits = ({ tone = 'positive', items }) => (
  <ul className={`fo-benefits fo-benefits--${tone}`}>
    {items.map((t) => <li key={t}>{t}</li>)}
  </ul>
)

/* ── §4.9 Blueprint card ────────────────────────────────────── */
export const BlueprintCard = ({ tag, version, title, desc, rate, projects, updated }) => (
  <article className="fo-blueprint-card">
    <div className="fo-blueprint-card__head">
      <Chip variant="stack">{tag}</Chip>
      <span className="fo-blueprint-card__meta">{version}{updated ? ` · ${updated}` : ''}</span>
    </div>
    <h3 className="fo-title"><a className="fo-blueprint-card__link" href="#blueprints">{title}</a></h3>
    {desc && <p className="fo-small fo-muted">{desc}</p>}
    <p className="fo-blueprint-card__rate">
      <span className="fo-mono">{rate}%</span> worked · <span className="fo-mono">{projects}</span> projects
    </p>
    <div className="fo-blueprint-card__bar"><span style={{ '--pct': `${rate}%` }} /></div>
  </article>
)

/* ── Icons used by the persona tiles and nav panel ──────────── */
const paths = {
  library:  'M4 5h6v14H4zM14 5h6v14h-6z',
  studio:   'M3 4h18v14H3z M3 9h18 M8 9v9',
  file:     'M6 3h8l4 4v14H6z M14 3v4h4',
  stack:    'm12 3 9 5-9 5-9-5z M3 13l9 5 9-5',
  solo:     'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21c0-4 3.6-6 8-6s8 2 8 6',
  team:     'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M2 20c0-3.3 3.1-5 7-5s7 1.7 7 5 M17 15c3.3.3 5 2 5 5',
  agency:   'M3 7h18v13H3z M3 7l3-4h12l3 4 M8 12h8',
  platform: 'M4 5h7v7H4z M13 5h7v7h-7z M4 14h7v5H4z M13 14h7v5h-7z',
  anatomy:  'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h4 M9 8h2',
  auth:     'M6 10V7a6 6 0 0 1 12 0v3 M4 10h16v11H4z M12 14v3',
  pay:      'M2 6h20v12H2z M2 10h20 M6 15h4',
  dash:     'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
  crud:     'M4 5h16 M4 10h16 M4 15h10 M4 20h7',
  docs:     'M5 4h9l5 5v11H5z M14 4v5h5 M8 13h7 M8 17h5',
  calc:     'M5 3h14v18H5z M8 7h8 M8 11h2 M12 11h2 M16 11h.01 M8 15h2 M12 15h2 M16 15h.01',
  shield:   'M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z M8.5 12l2.4 2.4L15.8 9.6',
  faq:      'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.9-2.8 2.9 M12 17h.01',
  chart:    'M4 20V9 M10 20V4 M16 20v-7 M22 20H2',
  lock:     'M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z',
}
export const Icon = ({ name, className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinejoin="round" strokeLinecap="round" />
  </svg>
)
