import { MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import {
  locationsPetersham,
  locationsWerribee,
  mainNav,
  menuDropdown,
} from '../../data/navigation'
import { Logo } from '../ui/Logo'
import styles from './Header.module.css'

function isPlainLeftClick(event) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

function Caret() {
  return <span className={styles.caret} aria-hidden="true" />
}

function LocationsMega({ onLinkClick }) {
  return (
    <div className={`${styles.dropdown} ${styles.mega}`}>
      <div className={styles.megaCol}>
        <p className={styles.megaHeading}>Petersham and Inner West</p>
        <ul className={styles.megaList}>
          {locationsPetersham.map((area) => (
            <li key={area.label}>
              <a href={area.href} onClick={(e) => onLinkClick(e, area.href, area.store)}>
                {area.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.megaCol}>
        <p className={styles.megaHeading}>Werribee and Wyndham</p>
        <ul className={styles.megaList}>
          {locationsWerribee.map((area) => (
            <li key={area.label}>
              <a href={area.href} onClick={(e) => onLinkClick(e, area.href, area.store)}>
                {area.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function MenuDropdown({ onLinkClick }) {
  return (
    <ul className={`${styles.dropdown} ${styles.menuDropdown}`}>
      {menuDropdown.map((item) => (
        <li key={item.label}>
          <a href={item.href} onClick={(e) => onLinkClick(e, item.href, item.store)}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Header({ pathname = '/', onNavigate, onOpenStore }) {
  const { store, selectStore } = useStore()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const headerRef = useRef(null)

  // Close the mobile drawer if the viewport grows past the burger breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)')
    const onChange = (event) => event.matches && setDrawerOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleLinkClick = (event, href, storeKey) => {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    if (storeKey) selectStore(storeKey)
    onNavigate?.(href)
  }

  const handleOrderClick = (event) => {
    if (!store.orderHref) {
      event.preventDefault()
      onOpenStore()
      return
    }
    handleLinkClick(event, '/menu')
  }

  const isNavActive = (item) => {
    if (item.id === 'home') return pathname === '/'
    if (item.id === 'menu') return pathname === '/menu'
    if (item.id === 'deals') return pathname === '/deals'
    if (item.id === 'catering') return pathname === '/catering'
    if (item.id === 'about') return pathname === '/about'
    return false
  }

  return (
    <>
      <header className={styles.header} ref={headerRef}>
        <div className={styles.inner}>
          <a
            className={styles.logo}
            href="/"
            aria-label="The Pizza Maker home"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <Logo className={styles.logoImage} />
          </a>

          <nav className={styles.nav} aria-label="Main navigation">
            <ul className={styles.menu}>
              {mainNav.map((item) => (
                <li
                  key={item.id}
                  className={[
                    styles.menuItem,
                    item.type !== 'link' ? styles.hasDropdown : '',
                    isNavActive(item) ? styles.isActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <a
                    className={styles.menuLink}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    {...(item.type === 'link' ? {} : { 'aria-haspopup': 'true' })}
                  >
                    {item.label}
                    {item.type !== 'link' && <Caret />}
                  </a>
                  {item.type === 'mega' && <LocationsMega onLinkClick={handleLinkClick} />}
                  {item.type === 'dropdown' && <MenuDropdown onLinkClick={handleLinkClick} />}
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <button
              type="button"
              className={styles.storePill}
              onClick={onOpenStore}
              aria-label={`Select store. Current selection: ${store.pillLabel}`}
            >
              <MapPin className={styles.pin} size={18} strokeWidth={2.5} aria-hidden="true" />
              <span className={styles.pillLabel}>{store.pillLabel}</span>
            </button>

            <a
              className={styles.cta}
              href={store.orderHref ? '/menu' : '#select-store'}
              onClick={handleOrderClick}
            >
              {store.ctaLabel}
            </a>

            <button
              type="button"
              className={`${styles.burger} ${drawerOpen ? styles.burgerOpen : ''}`}
              onClick={() => setDrawerOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Mobile off-canvas drawer                                                    */
/* -------------------------------------------------------------------------- */

function MobileDrawer({ open, onClose, onNavigate }) {
  const { store, selectStore } = useStore()
  const [expanded, setExpanded] = useState({})

  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('is-locked')
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const toggle = (id) => setExpanded((current) => ({ ...current, [id]: !current[id] }))

  const handleNavClick = (event, href, storeKey) => {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    if (storeKey) selectStore(storeKey)
    onClose()
    onNavigate?.(href)
  }

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.overlayVisible : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobile-navigation"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className={styles.drawerHead}>
          <span className={styles.drawerTitle}>Navigation</span>
          <button type="button" className={styles.drawerClose} onClick={onClose} aria-label="Close navigation menu">
            ×
          </button>
        </div>

        <div className={styles.drawerBody}>
          <ul className={styles.drawerMenu}>
            <li className={styles.drawerItem}>
              <a
                className={styles.drawerLinkActive}
                href="/"
                onClick={(e) => handleNavClick(e, '/')}
              >
                Home
              </a>
            </li>

            <li className={styles.drawerItem}>
              <button
                type="button"
                className={styles.drawerToggle}
                onClick={() => toggle('locations')}
                aria-expanded={Boolean(expanded.locations)}
              >
                Locations <span className={styles.plus}>{expanded.locations ? '−' : '+'}</span>
              </button>
              <div className={`${styles.subPanel} ${expanded.locations ? styles.subPanelOpen : ''}`}>
                <p className={styles.subHeading}>Petersham and Inner West</p>
                {locationsPetersham.map((area) => (
                  <a
                    key={area.label}
                    href={area.href}
                    onClick={(e) => handleNavClick(e, area.href, area.store)}
                  >
                    {area.label}
                  </a>
                ))}
                <p className={styles.subHeading}>Werribee and Wyndham</p>
                {locationsWerribee.map((area) => (
                  <a
                    key={area.label}
                    href={area.href}
                    onClick={(e) => handleNavClick(e, area.href, area.store)}
                  >
                    {area.label}
                  </a>
                ))}
              </div>
            </li>

            <li className={styles.drawerItem}>
              <button
                type="button"
                className={styles.drawerToggle}
                onClick={() => toggle('menu')}
                aria-expanded={Boolean(expanded.menu)}
              >
                Menu <span className={styles.plus}>{expanded.menu ? '−' : '+'}</span>
              </button>
              <div className={`${styles.subPanel} ${expanded.menu ? styles.subPanelOpen : ''}`}>
                {menuDropdown.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.store)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </li>

            <li className={styles.drawerItem}>
              <a href="/deals" onClick={(e) => handleNavClick(e, '/deals')}>
                Deals
              </a>
            </li>
            <li className={styles.drawerItem}>
              <a href="/catering" onClick={(e) => handleNavClick(e, '/catering')}>
                Catering
              </a>
            </li>
            <li className={styles.drawerItem}>
              <a href="/about" onClick={(e) => handleNavClick(e, '/about')}>
                About Us
              </a>
            </li>
            <li className={styles.drawerItem}>
              <a href="/#contact" onClick={(e) => handleNavClick(e, '/#contact')}>
                Contact
              </a>
            </li>

            <li className={styles.drawerItem}>
              <button
                type="button"
                className={styles.drawerToggle}
                onClick={() => toggle('order')}
                aria-expanded={Boolean(expanded.order)}
              >
                Order Online <span className={styles.plus}>{expanded.order ? '−' : '+'}</span>
              </button>
              <div className={`${styles.subPanel} ${expanded.order ? styles.subPanelOpen : ''}`}>
                <a
                  href="/menu?store=petersham"
                  onClick={(e) => handleNavClick(e, '/menu?store=petersham', 'petersham')}
                >
                  Order from Petersham
                </a>
                <a
                  href="/menu?store=werribee"
                  onClick={(e) => handleNavClick(e, '/menu?store=werribee', 'werribee')}
                >
                  Order from Werribee
                </a>
              </div>
            </li>
          </ul>

          <p className={styles.drawerStore}>
            Selected store: <strong>{store.pillLabel}</strong>
          </p>
        </div>
      </div>
    </>
  )
}
