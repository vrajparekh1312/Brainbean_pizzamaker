import { Facebook, Instagram, Mail, Phone } from 'lucide-react'
import { footerLinks } from '../../data/navigation'
import { footerHours, footerLocations } from '../../data/stores'
import { Logo } from '../ui/Logo'
import styles from './Footer.module.css'

export function Footer({ onNavigate }) {
  const handleLinkClick = (event, href) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    onNavigate?.(href)
  }

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Logo className={styles.brandLogo} />
            <p className={styles.brandText}>
              The Pizza Maker is dedicated to serving hand-crafted gourmet pizzas, authentic pastas,
              sides and desserts. Made fresh daily.
            </p>
            <a className={styles.mail} href="mailto:info@thepizzamaker.com.au">
              <Mail size={16} strokeWidth={2} aria-hidden="true" />
              info@thepizzamaker.com.au
            </a>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-links-title">
            <h4 className={styles.heading} id="footer-links-title">
              Quick Links
            </h4>
            <ul className={styles.links}>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations */}
          <div>
            <h4 className={styles.heading}>Our Locations</h4>
            {footerLocations.map((location) => (
              <div className={styles.item} key={location.name}>
                <p className={styles.itemName}>{location.name}</p>
                <p className={styles.itemAddress}>{location.address}</p>
                <a className={styles.itemPhone} href={location.phoneHref}>
                  <Phone size={14} strokeWidth={2.5} aria-hidden="true" />
                  {location.phone}
                </a>
                <a
                  className={styles.itemInsta}
                  href={location.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={13} strokeWidth={2} aria-hidden="true" />
                  <span>{location.instagram.label}</span>
                </a>
                {location.facebook && (
                  <a
                    className={styles.itemFacebook}
                    href={location.facebook.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{location.facebook.label}</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <h4 className={styles.heading}>Opening Hours</h4>
            {footerHours.map((item) => (
              <div className={styles.item} key={item.name}>
                <p className={styles.itemName}>{item.name}</p>
                {item.rows.map((row) => (
                  <p className={styles.itemAddress} key={row}>
                    {row}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>© 2026 The Pizza Maker. All Rights Reserved.</div>
      </div>
    </footer>
  )
}
