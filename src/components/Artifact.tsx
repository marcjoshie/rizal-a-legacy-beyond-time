import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react'
import { artifactById } from '../data/artifacts'

export function ArtifactExhibit({ ids, variant = '' }: { ids: string[]; variant?: string }) {
  const [active, setActive] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const items = ids.map(id => artifactById[id]).filter(Boolean)
  const isOpen = active !== null

  useEffect(() => {
    if (!isOpen) return
    const modal = dialog.current
    const triggerButton = trigger.current
    const returnTo = document.activeElement as HTMLElement
    modal?.showModal()
    close.current?.focus()
    return () => { modal?.close(); (triggerButton ?? returnTo)?.focus() }
  }, [isOpen])

  const current = active === null ? null : items[active]
  return <div className={`artifact-exhibit ${variant}`}>
    <div className="artifact-tiles">
      {items.map((item, index) => <figure key={item.id} className="artifact-tile">
        <button ref={index === 0 ? trigger : undefined} type="button" onClick={() => setActive(index)} aria-label={`Enlarge ${item.title}`}>
          <img src={item.src} alt={item.alt} loading={variant === 'hero-exhibit' ? 'eager' : 'lazy'} />
          <span className="artifact-zoom"><ZoomIn size={17}/> Examine artifact</span>
        </button>
        <figcaption><span>{String(index + 1).padStart(2, '0')} / {item.date}</span><strong>{item.title}</strong><small>{item.caption}</small></figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} className="artifact-dialog" onClose={() => setActive(null)} onClick={event => { if (event.target === dialog.current) setActive(null) }} onKeyDown={event => {
      if (event.key === 'Escape') { event.preventDefault(); setActive(null) }
      if (event.key === 'ArrowRight' && active !== null) setActive((active + 1) % items.length)
      if (event.key === 'ArrowLeft' && active !== null) setActive((active - 1 + items.length) % items.length)
    }}>
      {current && <div className="dialog-inner">
        <button ref={close} className="dialog-close" onClick={() => setActive(null)} aria-label="Close artifact viewer"><X/></button>
        <div className="dialog-image"><img src={current.src} alt={current.alt}/></div>
        <div className="dialog-details"><span className="overline">ARCHIVAL EXHIBIT · {current.date}</span><h2>{current.title}</h2><p>{current.caption}</p><dl><dt>Creator</dt><dd>{current.creator}</dd><dt>Source</dt><dd><a href={current.source} target="_blank" rel="noreferrer">Wikimedia Commons record ↗</a></dd><dt>License</dt><dd><a href={current.licenseUrl} target="_blank" rel="noreferrer">{current.license} ↗</a></dd><dt>Verification</dt><dd>{current.status}</dd></dl>{items.length > 1 && <div className="dialog-controls"><button onClick={() => setActive(((active ?? 0) - 1 + items.length) % items.length)}><ArrowLeft size={17}/> Previous</button><span>{(active ?? 0) + 1} / {items.length}</span><button onClick={() => setActive(((active ?? 0) + 1) % items.length)}>Next <ArrowRight size={17}/></button></div>}</div>
      </div>}
    </dialog>
  </div>
}
