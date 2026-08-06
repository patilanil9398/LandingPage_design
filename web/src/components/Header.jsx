import { useEffect, useRef, useState } from 'react'
import { useStickyHeader } from '../hooks'
import { Button, Icon, Arrow } from './ui'
import { megaMenu, megaPromo } from '../data'

const Logo = ({ reversed }) => (
  <a className={`fo-logo${reversed ? ' fo-logo--rev' : ''}`} href="#main" aria-label="FeatureOS — home">
    <svg className="fo-logo__mark" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="1.5" y="1.5" width="25" height="25" rx="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8.5 9.5h11M8.5 14h7M8.5 18.5h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
    <span className="fo-logo__word">FeatureOS</span>
  </a>
)
export { Logo }

export default function Header({ onOpenFile }) {
  const [drawer, setDrawer] = useState(false)
  const [panel, setPanel] = useState(false)
  const { stuck, hidden } = useStickyHeader(drawer)
  const panelRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
  }, [drawer])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setPanel(false)
      if (drawer) { setDrawer(false); burgerRef.current?.focus() }
    }
    const onClick = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setPanel(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick) }
  }, [drawer])

  return (
    <>
      <header className={`fo-header${stuck ? ' is-stuck' : ''}${hidden ? ' is-hidden' : ''}`}>
        <div className="fo-container fo-header__inner">
          <Logo />

          <nav className="fo-nav fo-u-desktop-only" aria-label="Primary">
            <a className="fo-nav__link" href="#library">Library</a>

            <div
              className="fo-nav-panel"
              ref={panelRef}
              data-open={panel ? '' : undefined}
              onMouseEnter={() => setPanel(true)}
              onMouseLeave={() => setPanel(false)}
              onFocus={() => setPanel(true)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPanel(false) }}
            >
              <button
                className="fo-nav__link fo-nav-panel__trigger"
                type="button"
                aria-expanded={panel}
                aria-controls="panel-product"
                onClick={(e) => { e.stopPropagation(); setPanel((p) => !p) }}
              >
                Product
                <svg className="fo-nav-panel__chevron" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="fo-nav-panel__panel fo-mega" id="panel-product" role="group" aria-label="Product">
                <div className="fo-mega__grid">
                  {megaMenu.map((col) => (
                    <div className="fo-mega__col" key={col.heading}>
                      <h3>{col.heading}</h3>
                      {col.items.map((it) => (
                        <a className="fo-mega__item" href={it.href} key={it.title} onClick={() => setPanel(false)}>
                          <Icon name={it.icon} />
                          <span><strong>{it.title}</strong><em>{it.desc}</em></span>
                          {it.badge && <span className="fo-mega__badge">{it.badge}</span>}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
                <button className="fo-mega__promo" type="button" onClick={() => { setPanel(false); onOpenFile() }}>
                  <Icon name="file" />
                  <span><strong>{megaPromo.title}</strong><em>{megaPromo.desc}</em></span>
                  <span aria-hidden="true">{megaPromo.cta} →</span>
                </button>
              </div>
            </div>

            <a className="fo-nav__link" href="#who">Use cases</a>
            <a className="fo-nav__link" href="#stack">Docs</a>
            <a className="fo-nav__link" href="#calculator">Pricing</a>
          </nav>

          <div className="fo-header__actions fo-u-desktop-only">
            <a className="fo-btn fo-btn--ghost fo-header__login" href="#cta">Log in</a>
            <Button href="#cta">Start free</Button>
          </div>

          <button
            className="fo-burger fo-u-mobile-only"
            type="button"
            ref={burgerRef}
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            aria-expanded={drawer}
            aria-controls="drawer"
            onClick={() => setDrawer((d) => !d)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className="fo-drawer" id="drawer" data-open={drawer ? '' : undefined} hidden={!drawer}>
        <nav className="fo-drawer__inner" aria-label="Mobile">
          <a href="#library"    onClick={() => setDrawer(false)}>Library</a>
          <a href="#how"        onClick={() => setDrawer(false)}>How it works</a>
          <a href="#studio"     onClick={() => setDrawer(false)}>The Studio</a>
          <a href="#thefile"    onClick={() => setDrawer(false)}>The File</a>
          <a href="#anatomy"    onClick={() => setDrawer(false)}>File anatomy</a>
          <a href="#who"        onClick={() => setDrawer(false)}>Use cases</a>
          <a href="#stack"      onClick={() => setDrawer(false)}>Supported stacks</a>
          <a href="#calculator" onClick={() => setDrawer(false)}>Pricing</a>
          <a href="#faq"        onClick={() => setDrawer(false)}>FAQ</a>
          <hr />
          <a href="#cta" onClick={() => setDrawer(false)}>Log in</a>
          <a className="fo-btn fo-btn--primary" href="#cta" onClick={() => setDrawer(false)}>
            <span className="fo-btn__label">Start free</span>
            <span className="fo-btn__icon" aria-hidden="true"><Arrow /></span>
          </a>
        </nav>
      </div>
    </>
  )
}
