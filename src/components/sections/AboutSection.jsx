import { Award, Clock, Flame, HeartHandshake, Mail, MapPin, MessageCircleHeart, Phone, ShieldCheck, Users } from 'lucide-react'
import { footerHours, footerLocations } from '../../data/stores'
import styles from './AboutSection.module.css'

const VALUES = [
  {
    title: 'Authentic',
    icon: Flame,
    description:
      'Traditional recipes, time-honored techniques, and genuine flavors made from scratch daily.',
  },
  {
    title: 'Enthusiastic',
    icon: HeartHandshake,
    description:
      'A passionate team bringing high energy, warm smiles, and vibrant customer service every day.',
  },
  {
    title: 'Quality',
    icon: Award,
    description:
      'Hand-stretched dough, premium fresh ingredients, and flawless baking standards.',
  },
  {
    title: 'Honest',
    icon: ShieldCheck,
    description:
      'Transparent pricing, clean ingredients, and zero hidden shortcuts in our kitchen.',
  },
  {
    title: 'Engaged',
    icon: MessageCircleHeart,
    description:
      'Actively listening to your feedback to constantly refine and perfect your dining experience.',
  },
  {
    title: 'Community',
    icon: Users,
    description:
      'Proudly supporting local schools, events, and neighborhoods that feed our passion.',
  },
]

export function AboutSection() {
  return (
    <section id="about-page" className={styles.page} aria-labelledby="about-page-title">
      {/* Banner */}
      <div className={styles.banner}>
        <img
          className={styles.bannerBg}
          src="/images/hero.webp"
          alt="The Pizza Maker wood-fired pizza"
        />
        <div className={styles.bannerOverlay} aria-hidden="true" />
        <div className={styles.bannerInner}>
          <p className={styles.eyebrow}>OUR PRODUCTS</p>
          <h1 id="about-page-title" className={styles.bannerTitle}>
            Our Story &amp; Passion for Authentic Pizza
          </h1>
          <p className={styles.bannerSub}>
            At The Pizza Maker we can cater to all of your individual needs.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        {/* Story Block */}
        <div className={styles.storyLayout}>
          <article className={styles.storyCard}>
            <p>
              At The Pizza Maker, our passion is simple: authentic pizza, enthusiastic service, and
              an unforgettable dining experience every single time. Built on decades of craft and
              pizza-making heritage, our brand was founded on a commitment to consistency and
              quality. When you order from The Pizza Maker, you know exactly what you’re
              getting—food made with uncompromising attention to detail by people who genuinely
              care about the craft.
            </p>
            <p>
              We don’t boast about using fresh, high-quality, and locally sourced
              ingredients—because to us, anything less is simply unacceptable. From crisp,
              hand-selected produce to premium proteins freshly marinated in-store without added
              preservatives, every recipe is designed to deliver bold, honest flavour straight from
              our kitchen to your table.
            </p>
            <p className={styles.storyHighlight}>
              From our ovens to your family, The Pizza Maker is dedicated to bringing people
              together over real food made the right way.
            </p>
          </article>

          <div className={styles.storyMedia}>
            <img
              src="/images/bento-pizza.webp"
              alt="Freshly baked gourmet pizza"
              loading="lazy"
            />
          </div>
        </div>

        {/* Our Values */}
        <div className={styles.valuesWrap}>
          <header className={styles.valuesHead}>
            <span className={styles.sectionEyebrow}>WHAT DRIVES US</span>
            <h2 className={styles.sectionTitle}>Our Values</h2>
          </header>

          <div className={styles.valuesGrid}>
            {VALUES.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className={styles.valueCard}>
                  <span className={styles.valueIcon}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className={styles.valueTitle}>{item.title}</h3>
                  <p className={styles.valueDesc}>{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Store Locations & Hours (No external links) */}
        <div className={styles.storesGrid}>
          {footerLocations.map((loc, idx) => {
            const hours = footerHours[idx]
            const storeImg =
              idx === 0 ? '/images/store-petersham.webp' : '/images/store-werribee.webp'
            return (
              <article key={loc.name} className={styles.storeCard}>
                <div className={styles.storeImgWrap}>
                  <img src={storeImg} alt={loc.name} loading="lazy" />
                </div>
                <div className={styles.storeBody}>
                  <h3 className={styles.storeName}>{loc.name}</h3>
                  <p className={styles.storeRow}>
                    <MapPin size={15} aria-hidden="true" />
                    <span>{loc.address}</span>
                  </p>
                  <a className={styles.storeRow} href={loc.phoneHref}>
                    <Phone size={15} aria-hidden="true" />
                    <span>{loc.phone}</span>
                  </a>
                  <a className={styles.storeRow} href="mailto:info@thepizzamaker.com.au">
                    <Mail size={15} aria-hidden="true" />
                    <span>info@thepizzamaker.com.au</span>
                  </a>
                  {hours && (
                    <div className={styles.hoursBlock}>
                      <p className={styles.hoursTitle}>
                        <Clock size={14} aria-hidden="true" />
                        <span>OPENING HOURS</span>
                      </p>
                      {hours.rows.map((row) => (
                        <p key={row} className={styles.hoursRow}>
                          {row}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
