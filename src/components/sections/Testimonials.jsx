import { useLayoutEffect, useRef, useState } from 'react'
import { testimonials } from '../../data/testimonials'
import { Star } from 'lucide-react'
import styles from './Testimonials.module.css'

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} size={13} strokeWidth={0} fill="currentColor" aria-hidden="true" />
      ))}
    </div>
  )
}

function Avatar({ review }) {
  const [failed, setFailed] = useState(false)
  const showFallback = !review.avatar || failed

  return (
    <div className={styles.avatar}>
      {showFallback ? (
        <span className={styles.avatarFallback} aria-hidden="true">
          {review.name.charAt(0)}
        </span>
      ) : (
        <img
          src={review.avatar}
          alt={`${review.name} profile photo`}
          width="44"
          height="44"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function TestimonialCard({ review, duplicate = false }) {
  const textRef = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [truncated, setTruncated] = useState(false)

  // The reference only reveals "Read more" when the 4-line clamp actually cuts text.
  useLayoutEffect(() => {
    const node = textRef.current
    if (!node) return
    setTruncated(node.scrollHeight - node.clientHeight > 1)
  }, [])

  return (
    <article className={styles.card} aria-hidden={duplicate || undefined}>
      <div className={styles.cardHead}>
        <Avatar review={review} />
        <div className={styles.user}>
          <h3 className={styles.name}>{review.name}</h3>
          <Stars count={review.stars} />
        </div>
      </div>

      <div className={styles.body}>
        <p ref={textRef} className={`${styles.text} ${expanded ? styles.textOpen : ''}`}>
          &quot;{review.quote}&quot;
        </p>
        {truncated &&
          (duplicate ? (
            <span className={styles.readMoreStatic}>Read more</span>
          ) : (
            <button
              type="button"
              className={styles.readMore}
              onClick={() => setExpanded((open) => !open)}
              aria-expanded={expanded}
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          ))}
      </div>
    </article>
  )
}

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.head}>
        <span className={styles.script}>Feedback From Our Lovely Customers</span>
        <h2 className={styles.title} id="testimonials-title">
          WHAT OUR CUSTOMERS SAY
        </h2>
        <div className={styles.divider} aria-hidden="true" />
      </div>

      <div className={styles.marquee}>
        <div className={styles.track}>
          {testimonials.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
          {testimonials.map((review) => (
            <TestimonialCard key={`${review.id}-duplicate`} review={review} duplicate />
          ))}
        </div>
      </div>
    </section>
  )
}
