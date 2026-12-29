import { useStore } from '../../context/StoreContext'
import styles from './Hero.module.css'

/**
 * Hero copy for the three store states of the reference site.
 * The PDF captures the "default" state; the other two are produced by the
 * store switcher (approved behaviour) and reuse the same layout.
 */
const HERO_COPY = {
  default: {
    lead: 'THE PIZZA',
    accent: 'MAKER',
    paragraph:
      'Fresh Pizza, Pasta, Sides & More. Crafted daily using signature sauces, premium toppings, and fresh local ingredients. Now serving Petersham & Werribee!',
    actions: [
      {
        label: 'ORDER FROM PETERSHAM',
        href: 'https://orderonline.thepizzamaker.com.au/petersham/',
        variant: 'outline',
      },
      {
        label: 'ORDER FROM WERRIBEE',
        href: 'https://orderonline.thepizzamaker.com.au/werribee/',
        variant: 'primary',
      },
    ],
  },
  petersham: {
    lead: 'THE PIZZA MAKER',
    accent: 'PETERSHAM',
    paragraph:
      'Fresh Pizza, Pasta, Sides & More. Crafted daily using signature sauces, premium toppings, and fresh local ingredients sourced directly from Sydney Markets. Proudly serving Petersham and surrounding Inner West neighborhoods!',
    actions: [
      {
        label: 'ORDER FROM PETERSHAM',
        href: 'https://orderonline.thepizzamaker.com.au/petersham/',
        variant: 'primary',
      },
    ],
  },
  werribee: {
    lead: 'THE PIZZA MAKER',
    accent: 'WERRIBEE',
    paragraph:
      'Fresh Pizza, Pasta, Sides & More. Crafted daily using signature sauces, premium toppings, and fresh local ingredients. Now serving the Werribee community with top-quality gourmet and traditional pizzas!',
    actions: [
      {
        label: 'ORDER FROM WERRIBEE',
        href: 'https://orderonline.thepizzamaker.com.au/werribee/',
        variant: 'primary',
      },
    ],
  },
}

export function Hero({ onNavigate }) {
  const { selected, selectStore } = useStore()
  const copy = HERO_COPY[selected] ?? HERO_COPY.default

  const handleActionClick = (event, storeKey) => {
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
    selectStore(storeKey)
    onNavigate?.(`/menu?store=${storeKey}`)
  }

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.inner}>
          <p className={styles.lead}>Made Fresh. Made for You.</p>
          <h1 className={styles.title} id="hero-title">
            {copy.lead} <span>{copy.accent}</span>
          </h1>
          <p className={styles.paragraph}>{copy.paragraph}</p>
          <div className={styles.actions}>
            {copy.actions.map((action) => {
              const storeKey = action.label.toLowerCase().includes('werribee')
                ? 'werribee'
                : 'petersham'
              return (
                <a
                  key={action.label}
                  href={`/menu?store=${storeKey}`}
                  onClick={(e) => handleActionClick(e, storeKey)}
                  className={action.variant === 'outline' ? styles.btnOutline : styles.btnPrimary}
                >
                  {action.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
