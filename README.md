# Lucknow-to-Delhi Smart Trip Planner (SPS)

A static, responsive 15-day travel project planner (**August 1 – August 15**) built around **Software Project Management (SPS)** principles using **HTML5, CSS3, Bootstrap 5, and Vanilla ES6+ JavaScript**.

## File Structure

- `index.html` — Single-page layout with sticky navigation, 5 SPS views, and API Configuration modal.
- `css/styles.css` — Custom styling, Light/Dark theme rules, and responsive map sizing.
- `js/data.js` — Local datasets (WBS phases, Risk register, LKO↔DEL trains/flights/buses, 14N Delhi hotels, DMRC/attractions, Aug 1–15 monsoon forecast).
- `js/api-service.js` — Modular API wrapper supporting live keys (OpenWeatherMap, RapidAPI Rail, Amadeus Flights, GNews) with realistic mock fallbacks, `.ics` calendar export, and UPI/Razorpay/PayPal link builders.
- `js/app.js` — Application controller managing `localStorage` state, budget calculations (including 15% contingency reserve), group expense splitting, rainy-day auto-swaps, and Leaflet OpenStreetMap integration.
- `vercel.json` — Ready for zero-config static deployment on Vercel.
