/**
 * Navigation tree — dedicated routes for Menu, Deals, Catering, and in-page
 * anchors for Home sections (no external site links).
 */

export const locationsPetersham = [
  { label: 'Petersham', href: '/#locations', store: 'petersham' },
  { label: 'Lewisham', href: '/#locations', store: 'petersham' },
  { label: 'Dulwich Hill', href: '/#locations', store: 'petersham' },
  { label: 'Marrickville', href: '/#locations', store: 'petersham' },
  { label: 'Ashfield', href: '/#locations', store: 'petersham' },
  { label: 'Summer Hill', href: '/#locations', store: 'petersham' },
  { label: 'Earlwood', href: '/#locations', store: 'petersham' },
  { label: 'Ashbury', href: '/#locations', store: 'petersham' },
  { label: 'Haberfield', href: '/#locations', store: 'petersham' },
  { label: 'Leichhardt', href: '/#locations', store: 'petersham' },
  { label: 'Annandale', href: '/#locations', store: 'petersham' },
  { label: 'St Peters', href: '/#locations', store: 'petersham' },
  { label: 'Erskineville', href: '/#locations', store: 'petersham' },
  { label: 'Stanmore', href: '/#locations', store: 'petersham' },
  { label: 'Hurlstone Park', href: '/#locations', store: 'petersham' },
  { label: 'Sydenham', href: '/#locations', store: 'petersham' },
  { label: 'Tempe', href: '/#locations', store: 'petersham' },
]

export const locationsWerribee = [
  { label: 'Werribee', href: '/#locations', store: 'werribee' },
  { label: 'Hoppers Crossing', href: '/#locations', store: 'werribee' },
  { label: 'Werribee South', href: '/#locations', store: 'werribee' },
  { label: 'Wyndham Vale', href: '/#locations', store: 'werribee' },
  { label: 'Manor Lakes', href: '/#locations', store: 'werribee' },
  { label: 'Point Cook', href: '/#locations', store: 'werribee' },
  { label: 'Tarneit', href: '/#locations', store: 'werribee' },
  { label: 'Mambourin', href: '/#locations', store: 'werribee' },
]

/** Top level menu. `menu` + `locations` render as dropdowns. */
export const mainNav = [
  { id: 'home', label: 'Home', href: '/', type: 'link' },
  { id: 'locations', label: 'Locations', href: '/#locations', type: 'mega' },
  { id: 'menu', label: 'Menu', href: '/menu', type: 'dropdown' },
  { id: 'deals', label: 'Deals', href: '/deals', type: 'link' },
  { id: 'catering', label: 'Catering', href: '/catering', type: 'link' },
  { id: 'about', label: 'About Us', href: '/about', type: 'link' },
  { id: 'contact', label: 'Contact', href: '/#contact', type: 'link' },
]

export const menuDropdown = [
  { label: 'Petersham Menu', href: '/menu?store=petersham', store: 'petersham' },
  { label: 'Werribee Menu', href: '/menu?store=werribee', store: 'werribee' },
]

/** Footer quick links. */
export const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Deals', href: '/deals' },
  { label: 'Catering', href: '/catering' },
  { label: 'About Us', href: '/about' },
  { label: 'Locations', href: '/#locations' },
]
