import { Button } from './ui'
import { Logo } from './Header'
import { footer } from '../data'

const socials = [
  { label: 'FeatureOS on X', path: 'M4 4l16 16M20 4L4 20', stroke: true },
  { label: 'FeatureOS on GitHub', path: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z' },
  { label: 'FeatureOS on LinkedIn', path: 'M4.5 9h3v10h-3zM6 4.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h2.9v1.4c.5-.9 1.6-1.7 3.2-1.7 2.6 0 3.4 1.6 3.4 4.2V19h-3v-5.3c0-1.3-.5-2.1-1.7-2.1-1 0-1.6.7-1.8 1.4-.1.2-.1.6-.1.9V19h-3z' },
]

export default function Footer({ onOpenFile }) {
  return (
    <footer className="fo-footer">
      <div className="fo-container">
        <div className="fo-footer__top">
          <div className="fo-footer__brand">
            <Logo reversed />
            <p className="fo-small">Design a feature once. Run it anywhere.</p>
            <Button href="#cta">Start free</Button>
          </div>

          {footer.map((col) => (
            <nav className="fo-footer__col" key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              {col.links.map((l) => (
                l === 'Example file'
                  ? <button key={l} type="button" onClick={onOpenFile}
                            style={{ background: 'none', border: 0, padding: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>{l}</button>
                  : <a key={l} href="#cta">{l}</a>
              ))}
            </nav>
          ))}
        </div>

        <div className="fo-footer__bottom">
          <p className="fo-fine">
            © 2026 FeatureOS · <a href="#cta">Privacy</a> · <a href="#cta">Terms</a> · <a href="#cta">Security</a>
          </p>
          <p className="fo-fine fo-footer__pledge">FeatureOS never reads or connects to your code.</p>
          <div className="fo-footer__social">
            {socials.map((s) => (
              <a href="#cta" key={s.label} aria-label={s.label}>
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                  <path d={s.path}
                        fill={s.stroke ? 'none' : 'currentColor'}
                        stroke={s.stroke ? 'currentColor' : 'none'}
                        strokeWidth={s.stroke ? 2 : 0}
                        strokeLinecap="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
