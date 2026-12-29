export const menuCategories = [
  { id: 'all', label: 'All Items' },
  { id: 'pizzas', label: 'Signature Pizzas' },
  { id: 'pastas', label: 'Pastas' },
  { id: 'sides', label: 'Ribs & Sides' },
  { id: 'desserts', label: 'Desserts' },
]

export const menuItems = [
  {
    id: 'truffle-mushroom',
    name: 'Truffle Wild Mushroom',
    category: 'pizzas',
    price: 24.9,
    tag: 'Vegetarian',
    image: '/images/bento-pizza.webp',
    description:
      'Roasted Swiss brown & portobello mushrooms, fior di latte, caramelized onion, fresh thyme, and white truffle oil.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'smoked-bbq-meatlovers',
    name: 'Smoked BBQ Meatlovers',
    category: 'pizzas',
    price: 26.5,
    tag: 'Best Seller',
    image: '/images/hero.webp',
    description:
      'Slow-cooked pulled beef, smoked leg ham, pepperoni, Italian sausage, and hickory BBQ drizzle on crisp sourdough.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'garlic-prawn-chilli',
    name: 'King Prawn & Chilli',
    category: 'pizzas',
    price: 27.9,
    tag: 'Spicy',
    image: '/images/bento-pizza.webp',
    description:
      'Marinated tiger prawns, roasted cherry tomatoes, baby spinach, crushed Calabrian chilli, and lemon herb aioli.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'petersham-peri-chicken',
    name: 'Inner West Peri Chicken',
    category: 'pizzas',
    price: 25.5,
    tag: 'Petersham Special',
    image: '/images/bento-feast-deals.webp',
    description:
      'Char-grilled chicken breast, roasted capsicum, red onion, mozzarella, and house peri-peri crema.',
    stores: ['petersham'],
  },
  {
    id: 'werribee-lamb-roast',
    name: 'Wyndham Slow-Roast Lamb',
    category: 'pizzas',
    price: 26.9,
    tag: 'Werribee Special',
    image: '/images/bento-feast-deals.webp',
    description:
      '12-hour rosemary lamb shoulder, feta, roasted eggplant, baby spinach, and garlic yoghurt finish.',
    stores: ['werribee'],
  },
  {
    id: 'boscaiola-fettuccine',
    name: 'Creamy Boscaiola',
    category: 'pastas',
    price: 22.9,
    tag: 'Chef Pick',
    image: '/images/bento-pasta.webp',
    description:
      'Fresh ribbon fettuccine tossed with crispy pancetta, sautéed mushrooms, garlic, and parmesan cream.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'nonna-ragu-penne',
    name: 'Slow-Braised Beef Ragù',
    category: 'pastas',
    price: 23.9,
    tag: 'Classic',
    image: '/images/bento-pasta.webp',
    description:
      'San Marzano tomato & red wine beef ragù simmered for 6 hours, served over rigatoni with aged pecorino.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'sticky-pork-ribs',
    name: 'Char-Glazed Pork Ribs (Half)',
    category: 'sides',
    price: 26.0,
    tag: 'House Favourite',
    image: '/images/bento-sides.webp',
    description:
      'Fall-off-the-bone pork ribs basted in smoky maple-bourbon glaze, served with crisp rosemary fries.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'garlic-herb-knots',
    name: 'Wood-Fired Garlic Knots (6pc)',
    category: 'sides',
    price: 11.5,
    tag: 'Vegetarian',
    image: '/images/bento-salad.webp',
    description:
      'Hand-tied sourdough knots brushed with roasted garlic butter, sea salt, and fresh parsley.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'tiramisu-cup',
    name: 'Classic Espresso Tiramisu',
    category: 'desserts',
    price: 12.9,
    tag: 'House Made',
    image: '/images/bento-desserts.webp',
    description:
      'Savoiardi biscuits soaked in dark-roast espresso layered with whipped mascarpone and Dutch cocoa.',
    stores: ['petersham', 'werribee'],
  },
  {
    id: 'nutella-calzone',
    name: 'Warm Nutella & Strawberry Calzone',
    category: 'desserts',
    price: 14.5,
    tag: 'Shareable',
    image: '/images/bento-desserts.webp',
    description:
      'Golden baked dough pocket filled with warm hazelnut chocolate, macerated strawberries, and icing sugar.',
    stores: ['petersham', 'werribee'],
  },
]

export const feastDeals = [
  {
    id: 'family-feast',
    badge: 'MOST POPULAR',
    title: 'The Family Feast',
    price: 58,
    save: 'Save $14',
    image: '/images/bento-feast-deals.webp',
    description: '2 Large Signature Pizzas, 1 Garlic Herb Knots (6pc), and 1.25L Soft Drink.',
    items: ['2x Large Signature Pizzas', '1x Garlic Herb Knots', '1x 1.25L Drink'],
  },
  {
    id: 'date-night',
    badge: 'WEEKEND PICK',
    title: 'Date Night Duo',
    price: 49,
    save: 'Save $10',
    image: '/images/bento-pasta.webp',
    description: '1 Large Signature Pizza, 1 Fresh Pasta of choice, and 1 Classic Espresso Tiramisu.',
    items: ['1x Large Signature Pizza', '1x Fresh Pasta', '1x Espresso Tiramisu'],
  },
  {
    id: 'party-pack',
    badge: 'GROUP BUNDLE',
    title: 'Game Night Party Pack',
    price: 89,
    save: 'Save $22',
    image: '/images/bento-pizza.webp',
    description: '4 Large Pizzas, 1 Half Rack Pork Ribs, 1 Garlic Knots, and 2x 1.25L Drinks.',
    items: ['4x Large Pizzas', '1x Half Rack Pork Ribs', '2x 1.25L Drinks'],
  },
]

export const cateringPackages = [
  {
    id: 'office-lunch',
    name: 'Office & Team Lunch',
    guests: '10–15 Guests',
    price: 'From $18 / person',
    features: ['Assorted Gourmet Pizzas', '2x Family Pastas', 'Garlic Knots & Drinks'],
  },
  {
    id: 'celebration-feast',
    name: 'Celebration Feast',
    guests: '20–35 Guests',
    price: 'From $24 / person',
    features: ['Signature Pizzas + GF Options', 'Slow-Glazed Ribs & Sides', 'Dessert Calzone Platter'],
  },
  {
    id: 'custom-event',
    name: 'Custom Event Spread',
    guests: '40+ Guests',
    price: 'Tailored Quote',
    features: ['Dedicated Store Coordinator', 'Hot Timed Delivery', 'Custom Dietary Menu'],
  },
]
