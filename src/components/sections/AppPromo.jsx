import { CheckCircle2, Clock, DollarSign, Star, Tag, Truck } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { useRotator } from '../../hooks/useRotator'
import {
  appBadges,
  appFeatures,
  appQr,
  appScreens,
  appSocials,
  headlineSlides,
} from '../../data/appPromo'
import { FacebookIcon, InstagramIcon } from '../ui/BrandIcons'
import styles from './AppPromo.module.css'

const PILL_ICONS = {
  tag: Tag,
  truck: Truck,
  star: Star,
  clock: Clock,
  check: CheckCircle2,
  dollar: DollarSign,
}

const HEADLINE_DURATIONS = headlineSlides.map((slide) => slide.duration)
const AUTOPLAY_MS = 3000

function PhoneMockup({ index, onSelect }) {
  const touchStart = useRef({ x: 0, swiping: false })

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return
    touchStart.current = { x: event.touches[0].clientX, swiping: true }
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current.swiping) return
    touchStart.current.swiping = false
    const delta = touchStart.current.x - event.changedTouches[0].clientX
    if (Math.abs(delta) > 40) onSelect(delta > 0 ? 1 : -1)
  }

  return (
    <div className={styles.phoneWrap}>
      <div className={styles.phoneFrame} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <span className={styles.camera} aria-hidden="true" />
        <div className={styles.screen}>
          <div className={styles.slides} style={{ transform: `translateX(-${index * 100}%)` }}>
            {appScreens.map((screen) => (
              <div className={styles.slide} key={screen.src}>
                <img src={screen.src} alt={screen.alt} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>

          <div className={styles.dots}>
            {appScreens.map((screen, dotIndex) => (
              <button
                key={screen.src}
                type="button"
                className={`${styles.dot} ${dotIndex === index ? styles.dotActive : ''}`}
                onClick={() => onSelect(dotIndex - index)}
                aria-label={`Show app screen ${dotIndex + 1}`}
                aria-current={dotIndex === index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppPromo() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)
  const [screenIndex, setScreenIndex] = useState(0)
  const [cycleKey, setCycleKey] = useState(0)
  const [headlineIndex] = useRotator(headlineSlides.length, HEADLINE_DURATIONS, { active: inView })

  // Phone screen carousel: 3s autoplay, paused off-screen, timer restarts on manual input.
  useEffect(() => {
    if (!inView) return undefined
    const timer = window.setInterval(() => {
      setScreenIndex((current) => (current + 1) % appScreens.length)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [inView, cycleKey])

  const selectScreen = useCallback((delta) => {
    setScreenIndex((current) => (current + delta + appScreens.length) % appScreens.length)
    setCycleKey((key) => key + 1)
  }, [])

  return (
    <section className={styles.section} ref={sectionRef} aria-labelledby="app-title">
      <div className={styles.container}>
        <PhoneMockup index={screenIndex} onSelect={selectScreen} />

        <div className={styles.content}>
          <div className={styles.rotator}>
            {headlineSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`${styles.slideBlock} ${
                  index === headlineIndex ? styles.slideBlockActive : ''
                }`}
                aria-hidden={index !== headlineIndex}
              >
                <span className={styles.eyebrow}>{slide.eyebrow}</span>
                <h2 className={styles.title} id={index === 0 ? 'app-title' : undefined}>
                  {slide.lines.map((line) => (
                    <span
                      key={line.text}
                      className={line.color === 'gold' ? styles.gold : styles.white}
                    >
                      {line.text}
                    </span>
                  ))}
                </h2>
              </div>
            ))}
          </div>

          <p className={styles.desc}>
            Download now for $10 off your first order! <strong>USE CODE APP10</strong>. You can order
            ahead, skip the queue, and earn exclusive rewards with every purchase. Please read the
            full <strong>Terms &amp; Conditions</strong> for all other active promotions.
          </p>

          <div className={styles.pills}>
            {appFeatures.map((feature) => {
              const Icon = PILL_ICONS[feature.icon]
              return (
                <div className={styles.pill} key={feature.id}>
                  <span className={styles.pillIcon}>
                    <Icon size={14} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className={styles.pillLabel}>{feature.label}</span>
                </div>
              )
            })}
          </div>

          <div className={styles.actions}>
            <div className={styles.badges}>
              <a href={appBadges.appStore.href} target="_blank" rel="noopener noreferrer">
                <img src={appBadges.appStore.src} alt={appBadges.appStore.alt} loading="lazy" />
              </a>
              <a href={appBadges.googlePlay.href} target="_blank" rel="noopener noreferrer">
                <img src={appBadges.googlePlay.src} alt={appBadges.googlePlay.alt} loading="lazy" />
              </a>
            </div>

            <a
              className={styles.qrCard}
              href={appQr.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download the app"
            >
              <img src={appQr.src} alt={appQr.alt} loading="lazy" />
            </a>

            <div className={styles.socials}>
              <div className={styles.socialRow}>
                {appSocials.top.map((social) => (
                  <a
                    className={styles.socialBtn}
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.network === 'instagram' ? (
                      <InstagramIcon size={15} />
                    ) : (
                      <FacebookIcon size={15} />
                    )}
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
              <a
                className={`${styles.socialBtn} ${styles.socialFull}`}
                href={appSocials.full.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={15} />
                <span>{appSocials.full.label}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
