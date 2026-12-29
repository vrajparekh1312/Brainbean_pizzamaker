import { features } from '../../data/features'
import { FeatureIcon } from '../ui/FeatureIcon'
import styles from './WhyChooseUs.module.css'

export function WhyChooseUs() {
  return (
    <section id="about" className={styles.section} aria-labelledby="why-title">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.subtitle}>EXCELLENCE IN EVERY BITE</p>
          <h2 className={styles.title} id="why-title">
            WHY CUSTOMERS CHOOSE THE PIZZA MAKER
          </h2>
        </header>

        <div className={styles.grid}>
          {features.map((feature) => (
            <article key={feature.id} className={styles.card}>
              <span className={styles.iconWrap}>
                <FeatureIcon name={feature.icon} />
              </span>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
