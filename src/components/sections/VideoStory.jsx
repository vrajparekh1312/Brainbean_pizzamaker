import { useEffect, useRef } from 'react'
import styles from './VideoStory.module.css'

export function VideoStory() {
  const videoRef = useRef(null)

  /* Declarative `autoplay` is not honoured in every embedding context (sandboxed
     previews, data-saver modes), so nudge playback explicitly once the media can
     play and fall back silently to the poster if the browser refuses. */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const tryPlay = () => {
      const attempt = video.play()
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
    }

    if (video.readyState >= 2) tryPlay()
    video.addEventListener('canplay', tryPlay)
    return () => video.removeEventListener('canplay', tryPlay)
  }, [])

  return (
    <section className={styles.section} aria-labelledby="video-title">
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.script}>Crafted Fresh Daily</span>
          <h2 className={styles.title} id="video-title">
            The Pizza Maker <span>SINCE 2013</span>
          </h2>
          <p className={styles.desc}>
            Proudly baking fresh, delicious pizzas with signature dough, quality ingredients, and
            passion since 2013.
          </p>
        </header>
      </div>

      <div className={styles.frameWrap}>
        <div className={styles.frame}>
          <video
            ref={videoRef}
            className={styles.video}
            poster="/video/poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controlsList="nodownload"
            aria-label="The Pizza Maker team preparing pizzas in store"
          >
            <source src="/video/pizza-maker.mp4" type="video/mp4" />
            <source src="/video/pizza-maker.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  )
}
