import { Check, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { useDismissable } from '../../hooks/useDismissable'
import { useScrollLock } from '../../hooks/useScrollLock'
import { storeOrder, stores } from '../../data/stores'
import { Logo } from '../ui/Logo'
import styles from './StoreModal.module.css'

/**
 * Store selector popup (approved behaviour): picking a store updates the header
 * pill label, the ORDER ONLINE CTA and the hero copy. Mirrors the reference's
 * three option cards + continue button + full-screen switching loader.
 */
export function StoreModal({ open, onClose }) {
  const { selected, selectStore } = useStore()
  const [choice, setChoice] = useState(selected)
  const [loading, setLoading] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open) setChoice(selected)
  }, [open, selected])

  useEffect(() => {
    if (!open) return
    const firstCard = dialogRef.current?.querySelector('button')
    firstCard?.focus({ preventScroll: true })
  }, [open])

  useScrollLock(open)
  useDismissable(dialogRef, open && !loading, onClose)

  const handleContinue = () => {
    setLoading(true)
    window.setTimeout(() => {
      selectStore(choice)
      setLoading(false)
      onClose()
    }, 600)
  }

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`}
        onClick={(event) => event.target === event.currentTarget && !loading && onClose()}
        aria-hidden={!open}
      >
        <div
          className={styles.dialog}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="store-modal-title"
        >
          <div className={styles.header}>
            <Logo className={styles.modalLogo} />
            <h3 className={styles.title} id="store-modal-title">
              CHOOSE YOUR STORE
            </h3>
            <p className={styles.subtitle}>
              Please select your location to order online and view localized menu options:
            </p>
          </div>

          <div className={styles.body}>
            <p className={styles.label}>Select Your Location</p>

            <div className={styles.cards}>
              {storeOrder.map((key) => {
                const store = stores[key]
                const isActive = choice === key
                return (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
                    onClick={() => setChoice(key)}
                    aria-pressed={isActive}
                  >
                    <span className={styles.cardIcon}>
                      <MapPin size={20} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className={styles.cardInfo}>
                      <span className={styles.cardTitle}>{store.cardTitle}</span>
                      <span className={styles.cardDesc}>
                        {store.phone ? (
                          <>
                            Ph: <span className={styles.cardPhone}>{store.phone}</span> • {store.area}
                          </>
                        ) : (
                          store.cardDescription
                        )}
                      </span>
                    </span>
                    <span className={styles.cardCheck}>
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                  </button>
                )
              })}
            </div>

            <button type="button" className={styles.continue} onClick={handleContinue}>
              CONTINUE TO STORE
            </button>
          </div>
        </div>
      </div>

      <div className={`${styles.loader} ${loading ? styles.loaderActive : ''}`} aria-hidden={!loading}>
        <span className={styles.spinner} />
      </div>
    </>
  )
}
