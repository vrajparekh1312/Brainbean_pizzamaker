/** App promo banner content (carousel screens, headline rotator, pills, socials). */

/**
 * Phone carousel slides. The reference capture shows the "Start Ordering"
 * screen, so the splash screen (app-screen-1) sits last in the rotation.
 */
export const appScreens = [
  { src: '/images/app-screen-2.webp', alt: 'The Pizza Maker app — start ordering screen' },
  { src: '/images/app-screen-3.webp', alt: 'The Pizza Maker app — menu screen' },
  { src: '/images/app-screen-4.webp', alt: 'The Pizza Maker app — pickup or delivery screen' },
  { src: '/images/app-screen-5.webp', alt: 'The Pizza Maker app — order summary screen' },
  { src: '/images/app-screen-1.webp', alt: 'The Pizza Maker app — splash screen' },
]

/** Two-slide headline rotator — durations in ms, exactly as the reference. */
export const headlineSlides = [
  {
    id: 'slide-1',
    duration: 3000,
    eyebrow: 'Experience More',
    lines: [
      { text: 'ORDER FASTER.', color: 'white' },
      { text: 'GET MORE REWARDS.', color: 'gold' },
    ],
  },
  {
    id: 'slide-2',
    duration: 5000,
    eyebrow: 'FIRST APP ORDER ONLY',
    lines: [
      { text: 'GET $10 OFF!', color: 'gold' },
      { text: 'DOWNLOAD THE APP!', color: 'white' },
    ],
  },
]

export const appFeatures = [
  { id: 'deals', icon: 'tag', label: 'Exclusive App-Only Deals' },
  { id: 'ordering', icon: 'truck', label: 'Fast & Easy Ordering' },
  { id: 'reorder', icon: 'star', label: 'Quick Re-Ordering' },
  { id: 'pickup', icon: 'clock', label: 'Pickup & Delivery' },
  { id: 'save', icon: 'check', label: 'Order Direct & Save' },
  { id: 'latest', icon: 'dollar', label: 'Latest Deals & Offers' },
]

export const appBadges = {
  appStore: {
    src: '/images/badge-app-store.png',
    href: '#home',
    alt: 'Download on the App Store',
  },
  googlePlay: {
    src: '/images/badge-google-play.png',
    href: '#home',
    alt: 'Get it on Google Play',
  },
}

export const appQr = {
  src: '/images/qr-app.png',
  alt: 'QR code to download The Pizza Maker app',
  href: '/menu',
}

export const appSocials = {
  top: [
    {
      id: 'ig-werribee',
      network: 'instagram',
      label: 'Werribee',
      href: '#contact',
    },
    {
      id: 'fb-werribee',
      network: 'facebook',
      label: 'Werribee',
      href: '#contact',
    },
  ],
  full: {
    id: 'ig-petersham',
    network: 'instagram',
    label: 'Petersham NSW',
    href: '#contact',
  },
}
