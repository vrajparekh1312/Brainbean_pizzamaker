import { MessageSquarePlus, Send, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import styles from './FoodSuggestionsSection.module.css'

const STORAGE_KEY = 'tpm_food_suggestions'

const INITIAL_SUGGESTIONS = [
  {
    id: 'sug-1',
    name: 'Liam M.',
    category: 'Signature Pizza',
    rating: 5,
    comment:
      'Would love a spicy honey & soppressata pizza on the weekend specials menu! The sourdough crust is already perfection.',
    date: 'Today',
  },
  {
    id: 'sug-2',
    name: 'Priya S.',
    category: 'Desserts',
    rating: 5,
    comment:
      'The Rocky Road pizza is unbeatable — maybe add a pistachio & white chocolate calzone option too!',
    date: '2 days ago',
  },
  {
    id: 'sug-3',
    name: 'Daniel K.',
    category: 'Ribs & Sides',
    rating: 4,
    comment:
      'Garlic herb knots with extra truffle parmesan dip would be an instant favourite for family movie nights.',
    date: '5 days ago',
  },
]

function loadSuggestions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_SUGGESTIONS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SUGGESTIONS
  } catch {
    return INITIAL_SUGGESTIONS
  }
}

export function FoodSuggestionsSection() {
  const [suggestions, setSuggestions] = useState(loadSuggestions)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Signature Pizza')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(suggestions))
    } catch {
      /* ignore storage failures */
    }
  }, [suggestions])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !comment.trim()) return

    const next = {
      id: `sug-${Date.now()}`,
      name: name.trim(),
      category,
      rating,
      comment: comment.trim(),
      date: 'Just now',
    }
    setSuggestions((prev) => [next, ...prev].slice(0, 6))
    setName('')
    setComment('')
    setRating(5)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <section id="suggestions" className={styles.section} aria-labelledby="suggestions-title">
      <div className={styles.container}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>SHARE YOUR FOOD IDEAS</span>
          <h2 id="suggestions-title" className={styles.title}>
            CUSTOMER FOOD SUGGESTIONS
          </h2>
          <p className={styles.subtitle}>
            Got a flavour idea, topping request, or feedback on your favourite dish? Leave a comment for our chefs.
          </p>
        </header>

        <div className={styles.layout}>
          {/* Comment Box Form */}
          <form className={styles.formCard} onSubmit={handleSubmit}>
            <div className={styles.formHead}>
              <MessageSquarePlus size={20} aria-hidden="true" />
              <h3>Leave a Food Suggestion</h3>
            </div>

            <div className={styles.row}>
              <label className={styles.field}>
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah T."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className={styles.field}>
                <span>Food Category</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Signature Pizza">Signature Pizza</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Ribs & Sides">Ribs &amp; Sides</option>
                  <option value="Desserts">Desserts</option>
                  <option value="New Flavour Idea">New Flavour Idea</option>
                </select>
              </label>
            </div>

            <div className={styles.field}>
              <span>Rating</span>
              <div className={styles.starsRow} role="group" aria-label="Rate your experience">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`${styles.starBtn} ${star <= rating ? styles.starBtnActive : ''}`}
                    onClick={() => setRating(star)}
                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                  >
                    <Star size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <label className={styles.field}>
              <span>Your Comment / Suggestion</span>
              <textarea
                rows={4}
                required
                placeholder="Tell us what pizza, pasta, or dessert you'd love to see next..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </label>

            <div className={styles.formFoot}>
              <button type="submit" className={styles.submitBtn}>
                <Send size={15} aria-hidden="true" />
                Post Suggestion
              </button>
              {submitted && (
                <span className={styles.thanks} role="status">
                  Thanks! Your suggestion has been posted.
                </span>
              )}
            </div>
          </form>

          {/* Live Suggestions Feed */}
          <div className={styles.feed}>
            {suggestions.map((item) => (
              <article key={item.id} className={styles.commentCard}>
                <div className={styles.commentTop}>
                  <div>
                    <h4 className={styles.commentAuthor}>{item.name}</h4>
                    <span className={styles.commentBadge}>{item.category}</span>
                  </div>
                  <div className={styles.commentMeta}>
                    <div className={styles.commentStars} aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      ))}
                    </div>
                    <span className={styles.commentDate}>{item.date}</span>
                  </div>
                </div>
                <p className={styles.commentText}>&ldquo;{item.comment}&rdquo;</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
