import { MapPin, Phone } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { locationsPetersham, locationsWerribee } from '../../data/navigation'
import { storeCards } from '../../data/stores'
import styles from './StoreLocator.module.css'

const STORE_AREAS = {
  petersham: {
    heading: 'PETERSHAM AND INNER WEST',
    suburbs: locationsPetersham,
  },
  werribee: {
    heading: 'WERRIBEE AND WYNDHAM',
    suburbs: locationsWerribee,
  },
}

export function StoreLocator({ onNavigate }) {
  const { selectStore } = useStore()

  const handleNavClick = (event, href, storeKey) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    if (storeKey) selectStore(storeKey)
    onNavigate?.(href)
  }

  return (
    <section id="locations" className={styles.section} aria-labelledby="stores-title">
      <div className={styles.inner}>
        <header className={styles.head}>
          <p className={styles.eyebrow}>FIND YOUR NEAREST LOCATION</p>
          <h2 className={styles.title} id="stores-title">
            CHOOSE YOUR NEAREST STORE
          </h2>
        </header>

        <div className={styles.grid}>
          {storeCards.map((store) => (
            <article key={store.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <img src={store.image} alt={store.alt} loading="lazy" decoding="async" />
              </div>

              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{store.name}</h3>

                <p className={styles.infoRow}>
                  <MapPin size={16} strokeWidth={2.5} aria-hidden="true" />
                  <span>{store.address}</span>
                </p>

                <a className={`${styles.infoRow} ${styles.phone}`} href={store.phoneHref}>
                  <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                  <span>{store.phone}</span>
                </a>

                {STORE_AREAS[store.id] && (
                  <div className={styles.areas}>
                    <p className={styles.areasHeading}>{STORE_AREAS[store.id].heading}</p>
                    <ul className={styles.areasList}>
                      {STORE_AREAS[store.id].suburbs.map((area) => (
                        <li key={area.label}>
                          <a
                            href={area.href}
                            className={styles.areaChip}
                            onClick={(e) => handleNavClick(e, area.href, area.store)}
                          >
                            {area.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.actions}>
                  <a
                    className={styles.btnSolid}
                    href={store.orderHref}
                    onClick={(e) => handleNavClick(e, store.orderHref, store.id)}
                  >
                    ORDER NOW
                  </a>
                  <a className={styles.btnOutline} href={store.phoneHref}>
                    Call Now
                  </a>
                  <a className={styles.btnOutline} href={store.directionsHref}>
                    DIRECTIONS
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
