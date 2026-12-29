# The Pizza Maker — Website Replica 🍕

A pixel-accurate, responsive recreation of [The Pizza Maker](https://thepizzamaker.com.au/), developed from scratch using **React.js and Vite**.

This project focuses on visual accuracy, responsive layouts, reusable components, interactive UI, accessibility, and frontend engineering best practices.

> **Project Type:** Frontend Development · Website Replication · Internship Assessment

---

## ✨ Project Overview

The objective was to recreate the original website as closely as possible by matching its visual design, typography, spacing, colors, imagery, responsive behavior, and interactions.

The implementation was built from scratch without page builders or copied website markup.

### Live Preview

- **Original Website:** https://thepizzamaker.com.au/
- **Live Demo:** [(https://brainbean-pizzamaker.vercel.app/)]
- **Source Code:** [https://github.com/vrajparekh1312/Brainbean_pizzamaker]

---

## 🎨 Design & Implementation

- Pixel-accurate layout recreation.
- Responsive desktop, tablet, and mobile interfaces.
- Consistent typography, colors, spacing, and visual hierarchy.
- Reusable React components and organized project architecture.
- Interactive navigation, dropdowns, modals, and widgets.
- Optimized images, video assets, and animations.
- Accessibility-conscious implementation.

---

## 📱 Website Sections

The landing page consists of 10 major sections:

| # | Section | Description |
|---|---|---|
| 01 | Header | Sticky navigation, dropdowns, store selector and mobile menu. |
| 02 | Hero | Full-width photography, headline, description and CTA buttons. |
| 03 | Category Bento | Six-category asymmetric image grid with hover effects. |
| 04 | Why Choose Us | Four feature cards with icons and descriptions. |
| 05 | Video Story | Background pizza video with script-style heading. |
| 06 | Testimonials | Animated customer review carousel with five-star ratings. |
| 07 | Store Locator | Petersham and Werribee store information and ordering links. |
| 08 | App Promotion | Mobile app promotion, rotating screenshots and promotional code. |
| 09 | Footer | Brand information, navigation, store details and social links. |
| 10 | App Download Widget | Floating download button with QR code and app store links. |

---

## ⚡ Interactive Features

### Store Selection
- Select between Petersham and Werribee.
- Dynamic store-specific hero content.
- Updates selected store and contact information.
- Saves selection using localStorage.
- Supports URL-based store selection.
- Modal supports backdrop click, Escape key and close button.

### Navigation
- Sticky responsive header.
- Desktop mega-dropdown and menu dropdown.
- Mobile navigation drawer.
- Accordion navigation.
- Keyboard-accessible interactions.
- Body scroll locking when the mobile drawer is open.

### App Download Widget
- Expandable floating download widget.
- QR code integration.
- App Store and Google Play badges.
- Keyboard accessibility and Escape-key dismissal.

### Animations & Accessibility
- Infinite testimonial marquee.
- Reveal-on-scroll animations.
- Autoplaying muted background video.
- Reduced-motion support.
- Semantic HTML and ARIA attributes.
- Visible keyboard focus indicators.
- Skip navigation link.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic and interactions |
| CSS3 | Responsive styling and animations |
| HTML5 | Semantic page structure |
| Lucide / UI Icons | Interface icons |
| localStorage | Persistent store selection |
| Playwright | Browser automation and testing |
| Vercel | Deployment and hosting |

### Typography

The project uses locally hosted fonts through Fontsource.

| Font | Usage |
|---|---|
| Outfit | Display headings |
| Poppins | Navigation and section headings |
| Quicksand | Body text |
| Caveat | Script accents |
| Inter | Category and app content |
| Arimo | Testimonials and widget labels |

### Design Tokens

Centralized design variables are maintained in `src/styles/tokens.css`.

| Token | Color |
|---|---|
| Primary Red | `#e31837` |
| Hero Background | `#0d0e11` |
| Deep Red | `#b80818` |
| Cream | `#f9f6ef` |
| Card Cream | `#fcf8f3` |
| Accent Yellow | `#ffc845` |
| Accent Red | `#e31c25` |

---

## 📐 Responsive Design & Visual QA

The website was tested against the original reference at multiple viewport sizes.

| Viewport | Original Height | Replica Height | Result |
|---|---:|---:|---|
| 1536px | 5708px | 5708px | Exact page height |
| 1200px | — | — | Layout verified |
| 768px | 7846px | 7846px | Exact page height |
| 390px | 9730px | 9694px | Approximately 0.4% difference |

**Visual verification:** Automated browser measurements were performed using Playwright and Chromium.

At 1536px, the measured element geometry reported zero mismatches at the 3px threshold.

---

## 📂 Project Structure

```text
the-pizza-maker-replica/
│
├── public/
│   ├── images/
│   ├── video/
│   └── favicon.png
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── modals/
│   │   └── ui/
│   │
│   ├── context/
│   │   ├── StoreContext.jsx
│   │   └── ...
│   │
│   ├── data/
│   ├── hooks/
│   ├── styles/
│   │   ├── tokens.css
│   │   └── base.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── scripts/
│   ├── probe.mjs
│   ├── responsive.mjs
│   ├── functional.mjs
│   └── ...
│
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project**

```bash
cd Brainbean_pizzamaker
```

**3. Install dependencies**

```bash
npm install
```

**4. Start development server**

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🧪 Testing & Quality Assurance

Playwright-based scripts are included for visual and functional verification.

| Script | Purpose |
|---|---|
| `shoot.mjs` | Full-page screenshots |
| `live-shot.mjs` | Original website screenshots |
| `probe.mjs` | Element geometry comparison |
| `fontprobe.mjs` | Typography verification |
| `skeleton.mjs` | Section height analysis |
| `responsive.mjs` | Multi-viewport testing |
| `functional.mjs` | Functional end-to-end assertions |
| `interactions.mjs` | Interactive state screenshots |

Run functional tests:

```bash
npm run dev
node scripts/functional.mjs
```

Expected result: 18/18 passing assertions.

---

## ☁️ Deployment

The project includes `vercel.json` for Vercel deployment.

1. Import the GitHub repository into Vercel.
2. Select Vite as the framework.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Deploy the project.

The configuration includes SPA routing and long-cache headers for hashed static assets.

---

## 📌 Project Disclaimer

This project was developed as a frontend engineering and website replication exercise for an internship portfolio.

All original brand assets, imagery, videos, and associated trademarks belong to their respective owners.

This is an independent, unofficial recreation and is not affiliated with or endorsed by The Pizza Maker.

---

## 👨‍💻 Developer

**Vraj Parekh**

Computer Engineering Student | Aspiring MERN Stack Develope

- Portfolio: https://vrajparekh.tech/
- GitHub: https://github.com/vrajparekh1312
- LinkedIn: [https://www.linkedin.com/in/vraj-parekh-7b801b30b/]

---

⭐ If you find this project interesting, feel free to explore the source code and implementation.
