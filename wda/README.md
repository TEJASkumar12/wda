# GoTrip (by Smart Travel)

**GoTrip** is an all-in-one Single Page Application (SPA) built with the **WDA-I Core Curriculum** stack (**HTML5, CSS3, Bootstrap 5, ES6+ JavaScript, and React.js** using `useState` and `useEffect`).

---

## Core Tech Stack

- **HTML5 & Accessibility:** Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), native form validation (`required`, `min`, `step`, `pattern`), SEO `<meta>` + Open Graph tags, WAI-ARIA attributes, and HTML5 `<canvas>` Emergency SOS card PNG export.
- **CSS3 & Bootstrap 5:** CSS custom properties (Light/Dark theme tokens), Flexbox, CSS Grid, transitions, Bootstrap 12-column grid (`col-12 col-md-6 col-lg-4`, `h-100`), Navbar, Cards, Offcanvas Wishlist drawer, Nav-tabs, Progress Bar, and Alerts.
- **JavaScript (ES6+) & React.js:** Functional components, JSX, props, state lifting, `useState`, `useEffect`, `.map()`, `.filter()`, `.sort()`, `.reduce()`, and `Math.min()`.

---

## Key Features

- **India Destination Explorer & Wishlist:** Live search across major Indian cities (plus dynamic Open-Meteo fallback for unlisted cities), category/budget filters, rating sort, and an interactive Wishlist drawer.
- **Coordinates Preview & Seasonal Weather Guide:** Displays city coordinates with direct external OpenStreetMap links alongside a Seasonal Weather display showing temperature, condition, wind speed, best season, and climate advisories.
- **Hyper-Local Commute Finder & Scam Guard:** Nearest auto stands & bus stops with OpenStreetMap links, local auto/cab fare estimates, and a fare scam calculator comparing driver quotes against city tariffs.
- **Fatigue-Aware Itinerary Builder:** Multi-day planner tracking trip cost and cumulative daily fatigue score.
- **Dynamic Hotel Deal Comparator & SOS Aid:** Generates 6–8 hotels per Indian city with ratings, amenities, sorting (rating/price/savings), direct links to MakeMyTrip, Agoda, and Goibibo, one-tap emergency helplines, and an HTML5 Canvas Emergency SOS Card generator.

---

## Prerequisites

- **Node.js** `>= 18.0.0`
- **npm** `>= 9.0.0`

---

## Setup & Run Commands

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Then open `http://localhost:5173`.
3. Build for production:
   ```bash
   npm run build
   npm run preview
   ```
