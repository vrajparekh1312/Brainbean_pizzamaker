/** Store catalogue — used by the store modal, hero CTAs and store cards. */
export const stores = {
  default: {
    key: 'default',
    pillLabel: 'Select Store',
    ctaLabel: 'ORDER ONLINE',
    orderHref: null, // triggers the store modal
    cardTitle: 'Select Store',
    cardDescription: 'Show General Overview',
    phone: null,
    phoneHref: null,
    area: null,
  },
  petersham: {
    key: 'petersham',
    pillLabel: 'Petersham',
    ctaLabel: 'ORDER FROM PETERSHAM',
    orderHref: '/menu?store=petersham',
    cardTitle: 'Petersham (NSW)',
    cardDescription: 'Inner West',
    phone: '02 9568 4414',
    phoneHref: 'tel:0295684414',
    area: 'Inner West',
  },
  werribee: {
    key: 'werribee',
    pillLabel: 'Werribee',
    ctaLabel: 'ORDER FROM WERRIBEE',
    orderHref: '/menu?store=werribee',
    cardTitle: 'Werribee (VIC)',
    cardDescription: 'Wyndham',
    phone: '03 8001 7555',
    phoneHref: 'tel:0380017555',
    area: 'Wyndham',
  },
}

export const storeOrder = ['default', 'petersham', 'werribee']

/** Cards in the "Choose your nearest store" section. */
export const storeCards = [
  {
    id: 'petersham',
    name: 'Petersham Store',
    address: 'Shop 1/121-123 New Canterbury Road, Petersham NSW 2049',
    phone: '02 9568 4414',
    phoneHref: 'tel:0295684414',
    orderHref: '/menu?store=petersham',
    directionsHref: '#locations',
    image: '/images/store-petersham.webp',
    alt: 'The Pizza Maker Petersham storefront',
  },
  {
    id: 'werribee',
    name: 'Werribee Store',
    address: '2/54 Synnot Street, Werribee VIC 3030',
    phone: '03 8001 7555',
    phoneHref: 'tel:0380017555',
    orderHref: '/menu?store=werribee',
    directionsHref: '#locations',
    image: '/images/store-werribee.webp',
    alt: 'The Pizza Maker Werribee storefront',
  },
]

/** Footer location + hours blocks. */
export const footerLocations = [
  {
    name: 'Petersham (NSW)',
    address: 'Shop 1/121-123 New Canterbury Rd',
    phone: '02 9568 4414',
    phoneHref: 'tel:0295684414',
    instagram: {
      label: '@thepizzamakerpetersham',
      href: '#contact',
    },
  },
  {
    name: 'Werribee (VIC)',
    address: '2/54 Synnot Street',
    phone: '03 8001 7555',
    phoneHref: 'tel:0380017555',
    instagram: {
      label: '@thepizzamakerwerribee',
      href: '#contact',
    },
    facebook: {
      label: 'The Pizza Maker Werribee',
      href: '#contact',
    },
  },
]

export const footerHours = [
  {
    name: 'Petersham (NSW)',
    rows: ['Mon - Thu: 5:00 PM - 10:00 PM', 'Fri - Sun: 12:00 PM - 10:00 PM'],
  },
  {
    name: 'Werribee (VIC)',
    rows: ['Mon - Sun: 03:00PM - 10:00PM'],
  },
]
