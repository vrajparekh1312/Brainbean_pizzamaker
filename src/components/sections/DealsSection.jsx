import { Check, Tag } from 'lucide-react'
import { useState } from 'react'
import { feastDeals } from '../../data/menu'
import styles from './DealsSection.module.css'

export function DealsSection() {
  const [claimedId, setClaimedId] = useState(null)

  return (
    <section id="deals" className={styles.section} aria-labelledby="deals-title">
      <div className={styles.container}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>VALUE BUNDLES &amp; FEASTS</span>
          <h2 id="deals-title" className={styles.title}>
            TPM FEAST DEALS
          </h2>
          <p className={styles.subtitle}>
            Freshly baked combos crafted for family dinners, date nights, and weekend gatherings.
          </p>
        </header>

        <div className={styles.grid}>
          {feastDeals.map((deal) => {
            const isClaimed = claimedId === deal.id
            return (
              <article key={deal.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <img src={deal.image} alt={deal.title} loading="lazy" decoding="async" />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <span className={styles.badge}>{deal.badge}</span>
                    <span className={styles.save}>
                      <Tag size={13} aria-hidden="true" />
                      {deal.save}
                    </span>
                  </div>

                  <h3 className={styles.cardTitle}>{deal.title}</h3>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>${deal.price}</span>
                    <span className={styles.priceNote}>Pickup &amp; Delivery</span>
                  </div>

                  <p className={styles.cardDesc}>{deal.description}</p>

                  <ul className={styles.items}>
                    {deal.items.map((entry) => (
                      <li key={entry}>
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`${styles.cta} ${isClaimed ? styles.ctaClaimed : ''}`}
                    onClick={() => setClaimedId(isClaimed ? null : deal.id)}
                  >
                    {isClaimed ? 'Deal Selected ✓' : 'Select Feast Deal'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
