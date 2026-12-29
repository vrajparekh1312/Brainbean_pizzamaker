import { CheckCircle2, CreditCard, Lock, ShieldCheck, Smartphone, Wallet } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../../context/StoreContext'
import styles from './PaymentSection.module.css'

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, hint: 'Visa, Mastercard, Amex' },
  { id: 'wallet', label: 'Apple Pay / Google Pay', icon: Smartphone, hint: 'Express one-tap checkout' },
  { id: 'cash', label: 'Pay at Door / Pickup', icon: Wallet, hint: 'Cash or EFTPOS on arrival' },
]

export function PaymentSection() {
  const { selected, selectStore } = useStore()
  const activeStore = selected === 'werribee' ? 'werribee' : 'petersham'

  const [orderType, setOrderType] = useState('delivery')
  const [method, setMethod] = useState('card')
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [paid, setPaid] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.fullName.trim() || !form.phone.trim()) return
    setPaid(true)
  }

  return (
    <section id="payment" className={styles.section} aria-labelledby="payment-title">
      <div className={styles.container}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>FAST &amp; SECURE CHECKOUT</span>
          <h2 id="payment-title" className={styles.title}>
            PAYMENT &amp; ORDER CHECKOUT
          </h2>
          <p className={styles.subtitle}>
            Choose pickup or delivery, select your preferred payment method, and place your order in seconds.
          </p>
        </header>

        <div className={styles.grid}>
          {/* Left: Payment Methods & Guarantees */}
          <div className={styles.methodsCol}>
            <div className={styles.toggleGroup}>
              <span className={styles.groupLabel}>Order Type</span>
              <div className={styles.pillRow}>
                <button
                  type="button"
                  className={`${styles.pillBtn} ${orderType === 'delivery' ? styles.pillBtnActive : ''}`}
                  onClick={() => setOrderType('delivery')}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  className={`${styles.pillBtn} ${orderType === 'pickup' ? styles.pillBtnActive : ''}`}
                  onClick={() => setOrderType('pickup')}
                >
                  In-Store Pickup
                </button>
              </div>
            </div>

            <div className={styles.toggleGroup}>
              <span className={styles.groupLabel}>Kitchen Location</span>
              <div className={styles.pillRow}>
                <button
                  type="button"
                  className={`${styles.pillBtn} ${activeStore === 'petersham' ? styles.pillBtnActive : ''}`}
                  onClick={() => selectStore('petersham')}
                >
                  Petersham (NSW)
                </button>
                <button
                  type="button"
                  className={`${styles.pillBtn} ${activeStore === 'werribee' ? styles.pillBtnActive : ''}`}
                  onClick={() => selectStore('werribee')}
                >
                  Werribee (VIC)
                </button>
              </div>
            </div>

            <div className={styles.methodsList} role="radiogroup" aria-label="Payment method">
              {PAYMENT_METHODS.map((item) => {
                const Icon = item.icon
                const isSelected = method === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`${styles.methodCard} ${isSelected ? styles.methodCardActive : ''}`}
                    onClick={() => setMethod(item.id)}
                  >
                    <span className={styles.methodIcon}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className={styles.methodText}>
                      <strong>{item.label}</strong>
                      <small>{item.hint}</small>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className={styles.trustRow}>
              <span>
                <Lock size={14} aria-hidden="true" /> 256-bit SSL Protected
              </span>
              <span>
                <ShieldCheck size={14} aria-hidden="true" /> Instant Order Confirmation
              </span>
            </div>
          </div>

          {/* Right: Checkout Form */}
          <div className={styles.formCard}>
            {paid ? (
              <div className={styles.successBox} role="status">
                <CheckCircle2 size={44} aria-hidden="true" />
                <h3>Payment &amp; Order Confirmed!</h3>
                <p>
                  Thank you, <strong>{form.fullName}</strong>. Your{' '}
                  <strong>{orderType === 'delivery' ? 'Delivery' : 'Pickup'}</strong> order from{' '}
                  <strong>{activeStore === 'petersham' ? 'Petersham (NSW)' : 'Werribee (VIC)'}</strong>{' '}
                  is now being prepared fresh in our kitchen.
                </p>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => setPaid(false)}
                >
                  Place Another Order
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>
                  {method === 'card'
                    ? 'Card Payment Details'
                    : method === 'wallet'
                      ? 'Express Wallet Checkout'
                      : 'Pay at Door / Pickup Details'}
                </h3>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Full Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Jordan Smith"
                      value={form.fullName}
                      onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    />
                  </label>
                  <label className={styles.field}>
                    <span>Mobile Number</span>
                    <input
                      type="tel"
                      required
                      placeholder="0412 345 678"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    />
                  </label>
                </div>

                {orderType === 'delivery' && (
                  <label className={styles.field}>
                    <span>Delivery Street Address</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 42 New Canterbury Rd, Petersham"
                      value={form.address}
                      onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                    />
                  </label>
                )}

                {method === 'card' && (
                  <>
                    <label className={styles.field}>
                      <span>Card Number</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        required
                        placeholder="4532 •••• •••• 1234"
                        value={form.cardNumber}
                        onChange={(e) => setForm((f) => ({ ...f, cardNumber: e.target.value }))}
                      />
                    </label>
                    <div className={styles.row}>
                      <label className={styles.field}>
                        <span>Expiry (MM/YY)</span>
                        <input
                          type="text"
                          maxLength={5}
                          required
                          placeholder="08/28"
                          value={form.expiry}
                          onChange={(e) => setForm((f) => ({ ...f, expiry: e.target.value }))}
                        />
                      </label>
                      <label className={styles.field}>
                        <span>CVV</span>
                        <input
                          type="password"
                          maxLength={4}
                          required
                          placeholder="•••"
                          value={form.cvv}
                          onChange={(e) => setForm((f) => ({ ...f, cvv: e.target.value }))}
                        />
                      </label>
                    </div>
                  </>
                )}

                <button type="submit" className={styles.submitBtn}>
                  {method === 'cash' ? 'Confirm Order' : 'Complete Payment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
