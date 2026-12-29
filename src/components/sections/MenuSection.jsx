import {
  Check,
  CheckCircle2,
  CreditCard,
  Flame,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { menuCategories, menuItems } from '../../data/menu'
import styles from './MenuSection.module.css'

const PAYMENT_METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'wallet', label: 'Apple / Google Pay', icon: Smartphone },
  { id: 'cash', label: 'Pay at Door', icon: Wallet },
]

export function MenuSection() {
  const { selected, selectStore } = useStore()
  const activeStore = selected === 'werribee' ? 'werribee' : 'petersham'
  const [activeCategory, setActiveCategory] = useState('all')
  const [addedIds, setAddedIds] = useState({})

  // Right-side checkout state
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
  const [paidOrder, setPaidOrder] = useState(null)

  const visibleItems = menuItems.filter((item) => {
    const matchesStore = item.stores.includes(activeStore)
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    return matchesStore && matchesCategory
  })

  const cartItems = useMemo(
    () =>
      menuItems
        .filter((item) => (addedIds[item.id] || 0) > 0)
        .map((item) => ({
          ...item,
          qty: addedIds[item.id],
          lineTotal: item.price * addedIds[item.id],
        })),
    [addedIds],
  )

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0)
  const deliveryFee = orderType === 'delivery' && totalCount > 0 ? 4.95 : 0
  const grandTotal = subtotal + deliveryFee

  const handleAdd = (id) => {
    setPaidOrder(null)
    setAddedIds((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }

  const handleDecrement = (id) => {
    setAddedIds((prev) => {
      const nextQty = (prev[id] || 0) - 1
      if (nextQty <= 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: nextQty }
    })
  }

  const handleRemove = (id) => {
    setAddedIds((prev) => {
      const copy = { ...prev }
      delete copy[id]
      return copy
    })
  }

  const handleCheckout = (event) => {
    event.preventDefault()
    if (cartItems.length === 0 || !form.fullName.trim() || !form.phone.trim()) return
    setPaidOrder({
      name: form.fullName.trim(),
      total: grandTotal,
      count: totalCount,
      storeLabel: activeStore === 'petersham' ? 'Petersham (NSW)' : 'Werribee (VIC)',
      orderType,
    })
    setAddedIds({})
  }

  return (
    <section id="menu" className={styles.section} aria-labelledby="menu-title">
      <div className={styles.container}>
        <header className={styles.head}>
          <span className={styles.eyebrow}>HAND-CRAFTED DAILY</span>
          <h2 id="menu-title" className={styles.title}>
            EXPLORE OUR MENU
          </h2>
          <p className={styles.subtitle}>
            Switch between our Petersham and Werribee kitchens, add dishes, and complete your order on the right.
          </p>
        </header>

        <div className={styles.controls}>
          <div className={styles.storeTabs} role="tablist" aria-label="Select store menu">
            <button
              type="button"
              role="tab"
              aria-selected={activeStore === 'petersham'}
              className={`${styles.storeTab} ${activeStore === 'petersham' ? styles.storeTabActive : ''}`}
              onClick={() => selectStore('petersham')}
            >
              Petersham Menu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeStore === 'werribee'}
              className={`${styles.storeTab} ${activeStore === 'werribee' ? styles.storeTabActive : ''}`}
              onClick={() => selectStore('werribee')}
            >
              Werribee Menu
            </button>
          </div>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter menu by category">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.mainLayout}>
          {/* Left: Menu Items Grid */}
          <div className={styles.grid}>
            {visibleItems.map((item) => {
              const count = addedIds[item.id] || 0
              return (
                <article key={item.id} className={styles.card}>
                  <div className={styles.imageWrap}>
                    <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                    <span className={styles.tag}>
                      {item.tag === 'Spicy' && <Flame size={13} aria-hidden="true" />}
                      {item.tag}
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.cardTop}>
                      <h3 className={styles.cardTitle}>{item.name}</h3>
                      <span className={styles.price}>${item.price.toFixed(2)}</span>
                    </div>

                    <p className={styles.cardDesc}>{item.description}</p>

                    <div className={styles.cardFoot}>
                      <span className={styles.storeHint}>
                        {activeStore === 'petersham' ? 'Petersham Kitchen' : 'Werribee Kitchen'}
                      </span>
                      <button
                        type="button"
                        className={`${styles.addBtn} ${count > 0 ? styles.addBtnAdded : ''}`}
                        onClick={() => handleAdd(item.id)}
                      >
                        {count > 0 ? (
                          <>
                            <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                            Added ({count})
                          </>
                        ) : (
                          <>
                            <Plus size={15} strokeWidth={2.5} aria-hidden="true" />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Right: Order Details & Payment Sidebar */}
          <aside className={styles.checkoutPanel} aria-label="Order details and payment">
            <div className={styles.panelHead}>
              <div className={styles.panelTitleWrap}>
                <ShoppingBag size={20} aria-hidden="true" />
                <h3>Your Order &amp; Payment</h3>
              </div>
              <span className={styles.panelCount}>
                {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {paidOrder ? (
              <div className={styles.paidBox} role="status">
                <CheckCircle2 size={40} aria-hidden="true" />
                <h4>Order Confirmed!</h4>
                <p>
                  Thank you, <strong>{paidOrder.name}</strong>! Your{' '}
                  <strong>{paidOrder.orderType}</strong> order ({paidOrder.count}{' '}
                  {paidOrder.count === 1 ? 'item' : 'items'},{' '}
                  <strong>${paidOrder.total.toFixed(2)}</strong>) from{' '}
                  <strong>{paidOrder.storeLabel}</strong> is now being prepared.
                </p>
                <button
                  type="button"
                  className={styles.newOrderBtn}
                  onClick={() => setPaidOrder(null)}
                >
                  Start New Order
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className={styles.emptyCart}>
                <p>No items added yet.</p>
                <span>Click &ldquo;Add&rdquo; on any pizza, pasta, side, or dessert to see your order summary and payment details here.</span>
              </div>
            ) : (
              <>
                <ul className={styles.cartList}>
                  {cartItems.map((item) => (
                    <li key={item.id} className={styles.cartRow}>
                      <div className={styles.cartInfo}>
                        <strong>{item.name}</strong>
                        <small>${item.price.toFixed(2)} each</small>
                      </div>
                      <div className={styles.cartControls}>
                        <button
                          type="button"
                          className={styles.qtyBtn}
                          onClick={() => handleDecrement(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className={styles.qtyValue}>{item.qty}</span>
                        <button
                          type="button"
                          className={styles.qtyBtn}
                          onClick={() => handleAdd(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                        <span className={styles.lineTotal}>${item.lineTotal.toFixed(2)}</span>
                        <button
                          type="button"
                          className={styles.removeBtn}
                          onClick={() => handleRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className={styles.totals}>
                  <div className={styles.totalRow}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className={styles.totalRow}>
                    <span>{orderType === 'delivery' ? 'Delivery Fee' : 'Pickup'}</span>
                    <span>{orderType === 'delivery' ? `$${deliveryFee.toFixed(2)}` : 'FREE'}</span>
                  </div>
                  <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <form className={styles.payForm} onSubmit={handleCheckout}>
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
                      Pickup
                    </button>
                  </div>

                  <div className={styles.methodGrid}>
                    {PAYMENT_METHODS.map((item) => {
                      const Icon = item.icon
                      const active = method === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`${styles.methodBtn} ${active ? styles.methodBtnActive : ''}`}
                          onClick={() => setMethod(item.id)}
                        >
                          <Icon size={15} aria-hidden="true" />
                          <span>{item.label}</span>
                        </button>
                      )
                    })}
                  </div>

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

                  {orderType === 'delivery' && (
                    <label className={styles.field}>
                      <span>Delivery Address</span>
                      <input
                        type="text"
                        required
                        placeholder="42 New Canterbury Rd, Petersham"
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
                      <div className={styles.cardSplit}>
                        <label className={styles.field}>
                          <span>Expiry</span>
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

                  <button type="submit" className={styles.paySubmitBtn}>
                    <Lock size={15} aria-hidden="true" />
                    Pay ${grandTotal.toFixed(2)} &amp; Place Order
                  </button>
                </form>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
