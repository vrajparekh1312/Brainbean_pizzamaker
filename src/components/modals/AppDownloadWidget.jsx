import { Camera, Download } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useDismissable } from '../../hooks/useDismissable'
import { appBadges, appQr } from '../../data/appPromo'
import styles from './AppDownloadWidget.module.css'

/**
 * Floating "DOWNLOAD APP" pill (bottom-left) with the QR popup from the
 * reference: scan hint, divider and both store badges.
 */
export function AppDownloadWidget() {
  const [open, setOpen] = useState(false)
  const popupRef = useRef(null)
  const buttonRef = useRef(null)

  const close = useCallback(() => setOpen(false), [])

  useDismissable(popupRef, open, close)

  return (
    <div className={styles.widget}>
      <div
        className={`${styles.backdrop} ${open ? styles.backdropActive : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <div
        className={`${styles.popup} ${open ? styles.popupOpen : ''}`}
        ref={popupRef}
        role="dialog"
        aria-label="Download the app"
        aria-hidden={!open}
      >
        <h3 className={styles.title}>Scan or Download App</h3>
        <p className={styles.subtitle}>Order fresh gourmet pizza in seconds</p>

        <a
          className={styles.qrWrap}
          href={appQr.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
        >
          <img className={styles.qr} src={appQr.src} alt={appQr.alt} width="125" height="125" />
        </a>

        <p className={styles.hint}>
          <Camera size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>Scan with phone camera</span>
        </p>

        <div className={styles.divider}>
          <span>OR DOWNLOAD DIRECTLY</span>
        </div>

        <div className={styles.stores}>
          <a
            href={appBadges.appStore.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            aria-label={appBadges.appStore.alt}
          >
            <img className={styles.storeImage} src={appBadges.appStore.src} alt="" />
          </a>
          <a
            href={appBadges.googlePlay.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            aria-label={appBadges.googlePlay.alt}
          >
            <img className={styles.storeImage} src={appBadges.googlePlay.src} alt="" />
          </a>
        </div>
      </div>

      <button
        type="button"
        className={styles.trigger}
        ref={buttonRef}
        onClick={() => setOpen((value) => !value)}
        aria-label="Toggle download app window"
        aria-expanded={open}
      >
        <Download size={18} strokeWidth={2.3} aria-hidden="true" />
        <span className={styles.triggerLabel}>DOWNLOAD APP</span>
      </button>
    </div>
  )
}
