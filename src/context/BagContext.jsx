import { useCallback, useEffect, useRef, useState } from 'react'
import BagContext from './BagContext.js'
import { instagram } from '../data/looks.js'

export default function BagProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  const addItem = useCallback((look) => {
    setItems((current) => current.some((item) => item.number === look.number)
      ? current
      : [...current, look])
    setIsOpen(true)
  }, [])

  const removeItem = useCallback((number) => {
    setItems((current) => current.filter((item) => item.number !== number))
  }, [])

  const toggleBag = useCallback(() => setIsOpen((open) => !open), [])
  const closeBag = useCallback(() => setIsOpen(false), [])
  const handleDialogKeyDown = useCallback((event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeBag()
    }
  }, [closeBag])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  return (
    <BagContext.Provider value={{ items, addItem, removeItem, toggleBag, isOpen }}>
      {children}
      <dialog
        className="bag-dialog"
        id="bag-dialog"
        ref={dialogRef}
        aria-labelledby="bag-title"
        onCancel={closeBag}
        onClose={closeBag}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeBag()
        }}
      >
        <div className="bag-panel">
          <div className="bag-heading">
            <div>
              <p className="eyebrow">YOUR EDIT / {String(items.length).padStart(2, '0')}</p>
              <h2 id="bag-title">Your <em>bag.</em></h2>
            </div>
            <button
              className="bag-close"
              type="button"
              aria-label="Close bag"
              ref={closeRef}
              onClick={closeBag}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {items.length > 0 ? (
            <>
              <div className="bag-items">
                {items.map((item) => (
                  <article className="bag-item" key={item.number}>
                    <a href={item.post} target="_blank" rel="noreferrer" aria-label={`View ${item.name} on Instagram`}>
                      <img src={item.image} alt="" />
                    </a>
                    <div className="bag-item-copy">
                      <span>LOOK {item.number}</span>
                      <strong>{item.name}</strong>
                      <a href={item.post} target="_blank" rel="noreferrer">VIEW LOOK ↗</a>
                    </div>
                    <button
                      className="bag-remove"
                      type="button"
                      onClick={() => removeItem(item.number)}
                      aria-label={`Remove ${item.name} from your bag`}
                    >
                      REMOVE
                    </button>
                  </article>
                ))}
              </div>
              <div className="bag-footer">
                <p>These are saved looks, not an order. Confirm size, price and availability with Henzo.</p>
                <a className="bag-enquire" href={instagram} target="_blank" rel="noreferrer">
                  ASK HENZO ON INSTAGRAM <span aria-hidden="true">↗</span>
                </a>
              </div>
            </>
          ) : (
            <div className="bag-empty">
              <span aria-hidden="true">H.</span>
              <p>Nothing in your edit yet.</p>
              <button type="button" onClick={closeBag}>BACK TO THE COLLECTION</button>
            </div>
          )}
        </div>
      </dialog>
    </BagContext.Provider>
  )
}
