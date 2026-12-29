import { CheckCircle2, Users, UtensilsCrossed } from 'lucide-react'
import { useState } from 'react'
import { cateringPackages } from '../../data/menu'
import styles from './CateringSection.module.css'

export function CateringSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    guests: '20',
    store: 'Petersham (NSW)',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="catering" className={styles.section} aria-labelledby="catering-title">
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.info}>
            <span className={styles.eyebrow}>EVENTS, OFFICES &amp; PARTIES</span>
            <h2 id="catering-title" className={styles.title}>
              CATERING MADE EFFORTLESS
            </h2>
            <p className={styles.subtitle}>
              Hot, freshly baked pizzas, pastas, and ribs delivered right on time for your team
              lunch, birthday, or community celebration across Inner West &amp; Wyndham.
            </p>

            <div className={styles.packages}>
              {cateringPackages.map((pkg) => (
                <article key={pkg.id} className={styles.pkgCard}>
                  <div className={styles.pkgTop}>
                    <div>
                      <h3 className={styles.pkgTitle}>{pkg.name}</h3>
                      <span className={styles.pkgGuests}>
                        <Users size={14} aria-hidden="true" />
                        {pkg.guests}
                      </span>
                    </div>
                    <span className={styles.pkgPrice}>{pkg.price}</span>
                  </div>
                  <ul className={styles.pkgList}>
                    {pkg.features.map((feat) => (
                      <li key={feat}>
                        <UtensilsCrossed size={13} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.successBox} role="status">
                <CheckCircle2 size={40} aria-hidden="true" />
                <h3>Catering Inquiry Received</h3>
                <p>
                  Thanks, <strong>{form.name}</strong>! Our {form.store} team will reach out to{' '}
                  <strong>{form.email}</strong> with a tailored menu for {form.guests} guests.
                </p>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Request a Catering Quote</h3>
                <label className={styles.field}>
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Alex Taylor"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                </label>

                <label className={styles.field}>
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </label>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Estimated Guests</span>
                    <input
                      type="number"
                      min="10"
                      max="500"
                      value={form.guests}
                      onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                    />
                  </label>

                  <label className={styles.field}>
                    <span>Preferred Kitchen</span>
                    <select
                      value={form.store}
                      onChange={(e) => setForm((f) => ({ ...f, store: e.target.value }))}
                    >
                      <option value="Petersham (NSW)">Petersham (NSW)</option>
                      <option value="Werribee (VIC)">Werribee (VIC)</option>
                    </select>
                  </label>
                </div>

                <label className={styles.field}>
                  <span>Event Notes &amp; Dietary Needs</span>
                  <textarea
                    rows={3}
                    placeholder="Date, time, gluten-free or vegetarian preferences..."
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  />
                </label>

                <button type="submit" className={styles.submitBtn}>
                  Request Catering Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
