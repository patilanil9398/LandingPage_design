import { useModal } from '../hooks'
import { Button } from './ui'
import { modalFile } from '../data'

function highlight(src) {
  return src.split('\n').map((line, i) => {
    if (line.startsWith('## ')) return <span key={i} className="fo-sec">{line}{'\n'}</span>
    const m = line.match(/^(\s*)@@(.*)@@(.*)$/)
    if (m) return <span key={i}>{m[1]}<span className="fo-cmt">{m[2]}</span>{m[3]}{'\n'}</span>
    return <span key={i}>{line}{'\n'}</span>
  })
}

export default function FileModal({ open, onClose }) {
  const ref = useModal(open, onClose)
  if (!open) return null

  return (
    <>
      <div className="fo-scrim" onClick={onClose} />
      <div className="fo-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={ref}>
        <div className="fo-modal__dialog">
          <div className="fo-modal__head">
            <h2 className="fo-title" id="modal-title">AI_Implementation.md — Razorpay checkout</h2>
            <button className="fo-modal__close" type="button" aria-label="Close"
                    data-autofocus onClick={onClose}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="fo-modal__body">
            <pre className="fo-modal__file">{highlight(modalFile)}</pre>
          </div>

          <div className="fo-modal__foot">
            <p className="fo-fine">This is a shortened preview. A real file is 290–440 lines.</p>
            <Button href="#cta" onClick={onClose}>Start free</Button>
          </div>
        </div>
      </div>
    </>
  )
}
