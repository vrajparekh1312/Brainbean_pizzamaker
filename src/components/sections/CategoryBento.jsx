import { categories } from '../../data/categories'
import styles from './CategoryBento.module.css'

const VARIANT_CLASS = {
  hero: styles.cardHero,
  pizza: styles.cardPizza,
  pasta: styles.cardPasta,
  salad: styles.cardSalad,
  sides: styles.cardSides,
  desserts: styles.cardDesserts,
}

export function CategoryBento({ onNavigate }) {
  const handleCardClick = (event, href) => {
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
    onNavigate?.(href)
  }

  return (
    <section className={styles.section} aria-label="Menu categories">
      <div className={styles.wrap}>
        <div className={styles.grid}>
          {categories.map((category) => (
            <article key={category.id} className={`${styles.card} ${VARIANT_CLASS[category.variant]}`}>
              <img
                className={styles.image}
                src={category.image}
                alt={category.alt}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.overlay} aria-hidden="true" />
              <div className={styles.content}>
                {category.tag && <span className={styles.tag}>{category.tag}</span>}
                <h2 className={`${styles.title} ${category.variant === 'hero' ? styles.titleHero : ''}`}>
                  {category.title}
                </h2>
                <p className={styles.desc}>{category.description}</p>
                <a
                  className={styles.button}
                  href={category.href}
                  onClick={(e) => handleCardClick(e, category.href)}
                >
                  {category.cta} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
