# LA SIRENE NYC — Technical Brief for Wix AI Website Builder

**Reference design:** https://lasirene-nyc-redesign.netlify.app
**Date:** March 2025

---

## 1. BRAND OVERVIEW

**Brand:** La Sirene NYC
**Tagline:** "Authentic Homemade French Flavors & Recipes"
**Established:** 2007 (18 years)
**Chef:** Didier P.
**Social:** Instagram @lasirenenyc, TikTok @lasirene_nyc
**Reservations:** All via Resy — https://resy.com/cities/ny/la-sirene
**Gift Cards:** via GiftRocket — https://www.giftrocket.com/gift-card/la-sirene

**Four Concepts:**
1. La Sirene SoHo — Classic Bistro
2. La Sirene UWS — Bistro & Brunch
3. Taureau — House Fondue
4. Margaux — Fine Dining

---

## 2. DESIGN SYSTEM

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Primary Black | `#000000` | Main background, all page backgrounds |
| Near-Black | `#050505` | Alternating section backgrounds |
| Gold | `#c9a96e` | Accent color, buttons, headings emphasis, logo |
| Gold Light | `#d4b97e` | Hover states |
| Cream | `#f5f0e8` | Primary text color, headings |
| Cream Muted | `rgba(245,240,232,0.55)` | Secondary/body text |
| Burgundy | `#6b2d3e` | Subtle accent (minimal use) |

**Key rule:** The entire site is DARK theme — black backgrounds with gold accents and cream text. NO white backgrounds anywhere.

### Typography
| Role | Font | Source |
|------|------|--------|
| Display/Headings | **Playfair Display** (400, 500, 600, 700, italic) | Google Fonts |
| Body/UI | **Cormorant Garamond** (300, 400, 500, 600, 700, italic) | Google Fonts |

- Headings use Playfair Display, regular or italic
- Body text uses Cormorant Garamond, weight 300-400
- Navigation links use Cormorant Garamond, weight 500, uppercase, letter-spacing 0.08em
- Buttons use Cormorant Garamond, weight 600, uppercase, letter-spacing 0.12-0.15em

### Buttons
1. **Primary (Gold filled):** Gold background (#c9a96e), black text, uppercase, letter-spacing 0.12em. On hover: slightly lighter gold, move up 2px.
2. **Outline:** Transparent background, 1px gold border, gold text. On hover: light gold background fill.
3. **Reserve button (navbar):** Gold filled, always visible in sticky nav. Most important CTA on the site.

### Borders & Cards
- Cards: 1px border `rgba(201,169,110, 0.1)`, border-radius 12px
- On hover: border becomes `rgba(201,169,110, 0.3)`, card moves up 4-6px
- Section dividers: 1px `rgba(201,169,110, 0.08)` or `rgba(255,255,255, 0.06)`

### Animations
- All sections fade in from bottom when scrolling into view (opacity 0 → 1, translateY 30px → 0)
- Cards lift on hover (translateY -4px to -6px)
- Smooth transitions, 0.3-0.5s duration
- Hero text reveals with staggered animation (each line delays 0.2-0.3s)

---

## 3. SITE STRUCTURE (Pages)

```
Home (index) ............. Main landing page, 12 sections
├── La Sirene SoHo ....... Restaurant detail page
│   └── SoHo Menu ........ Full menu sub-page
├── La Sirene UWS ........ Restaurant detail page
│   └── UWS Menu ......... Full menu sub-page
├── Taureau .............. Restaurant detail page
│   └── Taureau Menu ..... Full menu sub-page
├── Margaux .............. Restaurant detail page
│   └── Margaux Menu ..... Full menu sub-page
└── Gallery .............. Photo gallery with filtering
```

**Total: 10 pages**

---

## 4. NAVIGATION

### Desktop Navigation (sticky, transparent → solid black on scroll)
```
[LS logo] [Locations ▾] [Experience] [Signature] [Chef] [Gallery] [Gift Cards]  [RESERVE]
              ├── La Sirene SoHo
              ├── La Sirene UWS
              ├── Taureau
              └── Margaux
```

- **Logo "LS":** Gold, Playfair Display, links to home
- **Locations:** Dropdown on click, shows 4 restaurant links
- **Experience, Signature, Chef, Gift Cards:** Anchor links to sections on the home page
- **Gallery:** Link to gallery page
- **RESERVE button:** Gold filled, always visible, links to Resy

### Mobile Navigation
- Hamburger menu (3 gold lines)
- Full-screen black overlay with centered links
- Includes all nav items + 4 location links as small pills + Reserve CTA at bottom

### Restaurant Pages Navigation (different from home)
```
[LS logo] [SoHo] [UWS] [Taureau] [Margaux] [Gallery]  [RESERVE]
```
- Active page link is highlighted in gold

---

## 5. HOME PAGE — Section by Section

### Section 1: HERO (full viewport height)
**CRITICAL DESIGN RULE: NO reserve/booking button in the hero. The hero must be purely emotional and atmospheric. The desire to book is created through visuals alone. The Reserve button lives ONLY in the sticky navbar.**

Content:
- Full-screen dark background with subtle gold radial gradients
- Film grain texture overlay (very subtle, opacity 0.035)
- Decorative gold corner marks (L-shapes in all 4 corners)
- Badge: "New York City · Est. 2007" (gold text, flanked by gold lines)
- Title: "La" (cream, large) on first line, "Sirene" (gold, italic, extra large) on second line
- Subtitle: "Authentic Homemade French Flavors & Recipes" (muted cream, small caps)
- Four concepts listed: "SoHo · Upper West Side · Taureau · Margaux" (cream with gold dots)
- Animated scroll indicator at bottom (gold line pulsing downward)
- Parallax effect: background moves slower than content on scroll

### Section 2: FOUR RESTAURANTS (card grid)
- Header: "Our Concepts" label, "Four Restaurants, One Passion" title
- 4-column grid (2 on tablet, 1 on mobile)
- Each card links to its restaurant page:
  1. **La Sirene SoHo** — "01" · "Classic Bistro" · 558 Broome St · [photo]
  2. **La Sirene UWS** — "02" · "Bistro & Brunch" · 416 Amsterdam Ave · [photo]
  3. **Taureau** — "03" · "House Fondue" · 558 Broome St · [photo]
  4. **Margaux** — "04" · "Fine Dining" · 238 Madison Ave · [photo]
- Cards: photo on top (3:2 ratio), content below with number, name, type, address
- Photo scales 1.05x on hover

### Section 3: EVENTS & ACTIONS
- Header: "What's New" label, "Upcoming Events" title
- 3-column grid (2 tablet, 1 mobile)
- Event cards with image (16:9), badge (gold pill), date, title, description:
  1. **Seasonal Spring Menu** — badge "Now" · "Spring 2025"
  2. **Wine & Dine Evenings** — badge "Weekly" · "Every Thursday"
  3. **Private Dining Events** — badge "Book Now" · "Available Year-Round"

### Section 4: EXPERIENCE AT LA SIRENE
- Header: "The Experience" label, "Only at La Sirene" title
- 3-column grid (2 tablet, 1 mobile)
- Cards with icon, title, subtitle (gold italic), description:
  1. **B.Y.O.B.** — "Bring Your Own, Enjoy Ours Free" — wine icon — Tags: "SoHo Location", "Sun — Thu", "No Corkage"
  2. **Private Events** — "Celebrate in Style" — star icon — CTA link "Plan Your Event →"
  3. **Fondue** — "The Art of Sharing" — pot icon — CTA link "Explore Taureau →"

### Section 5: PAYMENT OPTIONS (dark alternate background #050505)
- Split layout: Bitcoin on left, other methods on right, vertical gold divider between
- **Bitcoin section:** Bitcoin icon (gold), "Pay with Bitcoin" title, description, gold badge "~10% OFF"
- **Also Accepted:** Cash, American Express, Visa, Mastercard, Personal Checks (listed as small bordered pills)
- On mobile: stacks vertically, divider becomes horizontal

### Section 6: CHEF PHILOSOPHY
- 2-column layout: photo left (3:4 ratio), text right
- Photo: Chef Didier P. at work
- Label: "The Chef", Title: "Didier P."
- Quote (gold italic, left border): "99% of our dishes are made from scratch. We use only three essential fats: olive oil, butter, and duck fat. Nothing else."
- Body text about the chef
- 3 stat badges in a row:
  - **99%** — "From Scratch"
  - **3** — "Essential Fats Only"
  - **18** — "Years of Craft"

### Section 7: SIGNATURE DISHES (horizontal scrolling carousel)
- Header: "Best Picks" label, "Signature Dishes" title, subtitle "Found only at La Sirene — our exclusive creations"
- Horizontal scroll-snap carousel (drag to scroll)
- 8 cards, each 280px wide, with:
  - Square photo (1:1)
  - "Exclusive" badge (gold border pill)
  - Dish name and short description
- **Dishes:**
  1. Foie Gras au Torchon — House-made, served with balsamic duck glaze and toasted brioche
  2. Boneless Rabbit — Braised in white wine with mustard sauce and root vegetables
  3. Roasted Cornish Hen — Herb-roasted with truffle jus and seasonal garnish
  4. Duck Breast — Pan-seared magret with cherry reduction and fondant potato
  5. Coq au Vin — Free-range chicken braised in Burgundy wine with lardons and mushrooms
  6. Hanger Steak Rossini — Pan-seared with foie gras, truffle sauce, and pommes dauphine
  7. Cassoulet Toulousain — Slow-cooked white beans with duck confit, Toulouse sausage, and pork belly
  8. Escargots a la Bourguignonne — Roasted in shell with house-made garlic-parsley butter

### Section 8: OUR STORY — 18 YEARS (dark alternate background #050505)
- 2-column: photo left, text right
- Photo with "2007" year watermark
- Label: "Our Story", Title: "18 Years of Tradition"
- 3 paragraphs about La Sirene's history
- 3 stat badges: **18** "Years of Tradition" · **4** "Unique Concepts" · **99%** "Made From Scratch"

### Section 9: HOST YOUR EVENT (full-width with background photo overlay)
- Background photo with dark overlay (75% opacity)
- Label: "Private Dining", Title: "Host Your Event"
- Description text
- 4 category cards in a row: Birthday Celebrations, Corporate Dinners, Private Parties, Holiday Events (each with an icon)
- CTA button: "Inquire Now" (links to mailto:info@lasirenenyc.com)

### Section 10: PRESS & CELEBRITIES
- Header: "In The Press" label, "As Seen In" title
- 5 press names in a row: The New York Times, Eater NY, Time Out, New York Magazine, Infatuation (displayed as text, dimmed, brighten on hover)
- 2 press quotes in bordered cards (italic Playfair Display)

### Section 11: GIFT CARDS (dark alternate background #050505)
- 2-column: text left, visual right
- Label: "The Perfect Gift", Title: "Gift Cards"
- Description + "Purchase Gift Card" button (links to GiftRocket)
- Visual: Mock gift card design (dark gradient card with gold border, "La Sirene" / "Gift Card" / "NYC · Since 2007")

### Section 12: FOOTER
- Decorative gold wave SVG at top
- Top section: "La Sirene" logo (gold italic) + tagline on left, social links on right
- 4-column location grid:
  - La Sirene SoHo — 558 Broome St, NY 10013 — (212) 925-3061
  - La Sirene UWS — 416 Amsterdam Ave, NY 10024 — (917) 261-5279
  - Taureau — 558 Broome St, NY 10013 — (212) 228-2222
  - Margaux — 238 Madison Ave, NY 10016 — (917) 463-0379
- Bottom: page links, payment methods note, copyright "© 2007-2025 La Sirene NYC"

---

## 6. RESTAURANT PAGES (Template — 4 pages)

All 4 restaurant pages follow the SAME template structure. Only the content differs.

### Template Structure:
1. **Hero** — Full viewport, dark gradient background (no photo), breadcrumb "← La Sirene NYC", badge ("01 · Classic Bistro"), big title, address, two buttons: "Reserve a Table" + "View Full Menu"
2. **Info Bar** — Horizontal bar with: Hours, Address, Phone, Special Badge (BYOB/BRUNCH/etc)
3. **About Section** — 2-column: 2 stacked photos left, text + feature tags right
4. **Best Sellers** — 4 signature dish cards in a grid (photo 4:3, "Best Seller" badge, name, description)
5. **Full Menu CTA** — Centered text block with "View Full Menu" button
6. **Private Events** — Event categories + inquiry email CTA
7. **Final CTA** — "Reserve on Resy" + phone number buttons
8. **Other Locations** — 3 links to the other restaurants
9. **Footer** — Same as home page footer (simplified, no locations grid)

### Per-Restaurant Data:

#### LA SIRENE SOHO (soho.html)
- Badge: "01 · Classic Bistro"
- Title: La Sirene SoHo
- Address: 558 Broome Street, New York, NY 10013
- Phone: (212) 925-3061
- Hours: Mon-Thu 4PM-10:15PM, Fri-Sat 4PM-11:15PM, Sun 4PM-10:15PM
- Special: **BYOB** badge — "No corkage Sun-Thu, 1 bottle / 2 guests"
- About: "A SoHo gem since 2007"
- Features: Indoor Seating, Handicap Accessible, BYOB Available, Private Events
- Best Sellers: Seared Foie Gras au Torchon, Boneless Rabbit, Roasted Cornish Hen, Coq au Vin
- Menu link: soho-menu.html
- Resy link: https://resy.com/cities/ny/la-sirene
- Event email: soho@lasirenenyc.com

#### LA SIRENE UWS (uws.html)
- Badge: "02 · Bistro & Brunch"
- Title: La Sirene Upper West Side
- Address: 416 Amsterdam Ave, New York, NY 10024
- Phone: (917) 261-5279
- Hours: Mon-Thu 11:30AM-10PM, Fri-Sat 4PM-11:15PM, Sun 11AM-10PM
- Special: **BRUNCH** badge — "Sat-Sun from 11AM"
- About: "Amsterdam Ave's French heart"
- Features: Outdoor Seating, Brunch Service, Full Bar, Private Events
- Best Sellers: Quiche Lorraine, Crepe Monsieur, Hanger Steak Rossini, Duck Breast
- Menu link: uws-menu.html
- Resy link: https://resy.com/cities/ny/la-sirene
- Event email: uws@lasirenenyc.com

#### TAUREAU (taureau.html)
- Badge: "03 · House Fondue"
- Title: Taureau
- Address: 558 Broome St, New York, NY 10013
- Phone: (212) 228-2222
- Hours: Mon-Thu 4PM-10PM, Fri-Sat 4PM-11PM, Sun 4PM-10PM
- Special: **FONDUE** badge — "Cheese · Meat · Chocolate"
- About: "The art of communal dining"
- Features: Communal Dining, Fondue Pots, BYOB Available, Private Events
- Best Sellers: Cheddar & Monterey Fondue, Soprano Fondue, Pyrenees Fondue, Chocolate Fondue
- Menu link: taureau-menu.html
- Resy link: https://resy.com/cities/ny/la-sirene
- Event email: taureau@lasirenenyc.com

#### MARGAUX (margaux.html)
- Badge: "04 · Fine Dining"
- Title: Margaux
- Address: 238 Madison Ave, New York, NY 10016
- Phone: (917) 463-0379
- Hours: See website for current hours
- Special: **99% SCRATCH** badge — "Every dish made in-house"
- About: "Where French tradition meets Madison Ave elegance"
- Features: Fine Dining, Private Events, Full Bar, Chef's Tasting
- Best Sellers: Foie Gras Terrine, Roasted Cornish Hen, Duck Breast, Hanger Steak Rossini
- Menu link: margaux-menu.html
- Resy link: https://resy.com/cities/ny/la-sirene
- Event email: margaux@lasirenenyc.com

---

## 7. MENU SUB-PAGES (Template — 4 pages)

Each restaurant has a dedicated full menu page.

### Template Structure:
1. **Compact Hero** — Breadcrumb "← Back to [Restaurant]", special badge, title "[Restaurant Name] Full Menu"
2. **Sticky Category Nav** — Horizontal scrollable pill-style nav that sticks to top on scroll (e.g., Appetizers | Mains | Desserts | Drinks)
3. **Menu Body** — Each category is a section:
   - Category title (italic gold)
   - List of menu items, each with:
     - Item name (heading)
     - Instagram icon (links to future IG post)
     - Description (1-line)
     - Ingredient tags (small gold-bordered pills)
   - Decorative dividers between categories
4. **Reserve CTA** — "Reserve Your Table" with Resy button
5. **Footer**

### Per-Restaurant Menu Content:

#### SOHO MENU (soho-menu.html)
- Badge: BYOB
- Categories: Appetizers, Mains, Desserts, Drinks
- **Appetizers:** Escargots, Foie Gras Terrine, Soupe a l'Oignon, French Onion Soup Gratinee, Pate de Campagne, Salade Nicoise
- **Mains:** Hanger Steak Rossini, Cassoulet, Braised Rabbit, Coq au Vin, Roasted Cornish Hen, Duck Breast, Bouillabaisse
- **Desserts:** Creme Brulee, Tarte Tatin, Profiteroles, Mousse au Chocolat
- **Drinks:** Red Wines (Bordeaux, Burgundy, Cotes du Rhone), White Wines (Chablis, Sancerre, Loire Valley), Cocktails (Kir Royal, French 75, Sidecar), Beer & Cider

#### UWS MENU (uws-menu.html)
- Badge: BRUNCH
- Categories: Brunch, Appetizers, Mains, Desserts, Drinks
- **Brunch (unique to UWS):** Quiche Lorraine, Crepe Monsieur, Eggs Benedict Parisien, French Toast, Croque Madame
- **Appetizers, Mains, Desserts, Drinks:** Similar to SoHo with UWS-specific items

#### TAUREAU MENU (taureau-menu.html)
- Badge: FONDUE
- Categories: Cheese Fondues, Meat Fondues, Chocolate Fondues, Sides, Drinks
- **Cheese Fondues:** Cheddar & Monterey, Soprano (Italian 4-cheese + truffle), Devil Whiff (spicy pepper jack), Pyrenees (Ossau-Iraty sheep's milk), Old Swiss (Gruyere + Emmental), Perigord (Gruyere + truffle)
- **Meat Fondues:** Classic Beef Bourguignonne, Chicken Fondue, Mixed Grill
- **Chocolate Fondues:** Classic Dark Chocolate, White Chocolate & Raspberry, Nutella & Hazelnut
- **Sides & Drinks**

#### MARGAUX MENU (margaux-menu.html)
- Badge: 99% SCRATCH
- Categories: Appetizers, Mains, Desserts, Drinks
- Similar to SoHo menu but elevated descriptions for fine dining presentation

---

## 8. GALLERY PAGE

### Structure:
1. **Compact Hero** — Breadcrumb "Home / Gallery", title "Gallery", subtitle "A visual journey through La Sirene's four concepts"
2. **Filter Bar** (sticky on scroll) — 5 filter buttons: All | SoHo | UWS | Taureau | Margaux
3. **Masonry Photo Grid** — 4-column grid on desktop, 3 on tablet, 2 on mobile
   - Some photos are "tall" (span 2 rows)
   - Each photo has a hover overlay showing location label + caption
   - Click opens a lightbox
4. **Lightbox** — Full-screen image viewer with:
   - Close button (X)
   - Previous/Next navigation arrows
   - Caption + location label
   - Counter (e.g., "3 / 16")
   - Keyboard navigation (Escape, ←, →)
5. **Footer**

### Gallery Photos:
16 photos total, distributed across 4 locations (4 per location), alternating tall/regular items. Each photo has a location tag and caption (e.g., "SoHo — The Dining Room", "Margaux — Foie Gras au Torchon").

---

## 9. IMAGES

All images are currently loaded from the La Sirene NYC WordPress site. Here are the image URLs used throughout the site. Replace with your own media library uploads:

1. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LaSirene052023_36-scaled-1-qwppimckivebihioc6vfm7d442gxweo4hcp3xvjw58.jpg` — SoHo dining room / restaurant interior
2. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LaSirene052023_13-scaled-1-qwppicy6mj1qiokh145e6tnid4zdedmeesx65l7be8.jpg` — UWS interior
3. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LASIRENEFOUNDUE-LOW-RES-10-scaled-qwcmc0121siprjjnpyaasowoswjyk7jm6ifaqv2weg.jpg` — Taureau fondue
4. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/2024_Snappr-Food-Severine0238-scaled-qwcn00skpdeigsnjgc32imorbe5n9qwo5em09fgpe0.jpg` — Foie gras dish (Margaux)
5. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/2024_Snappr-Food-Severine0377-scaled-qwcna5hyd39rlhxsapqbe2nlsw828b4ivjqegsfybs.jpg` — Boneless rabbit dish
6. `https://lasirenenyc.com/wp-content/uploads/2024/11/2024_Snappr-Food-Severine0398-768x1151.jpg` — Cornish hen (vertical)
7. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LASIRENEFOUNDUE-LOW-RES-24-scaled-qwppv9acr4d7x81d53mi4jm5h5o7ld50e8f6tzp408.jpg` — Fondue / spring event
8. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LASIRENE-56-scaled-1-qwppia4o20xlbk0fbjla7sg4e2564cbm3o7spa20e4.jpg` — Chef / kitchen
9. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LaSirene052023_69-scaled-1-qwppiglqv3e3yf85exuylutuvj9ogtlznz5xvfzb8g.jpg` — SoHo evening ambiance
10. `https://lasirenenyc.com/wp-content/uploads/elementor/thumbs/LaSirene052023_81-scaled-1-qwppigk3w3d8i1r2f68xw9bkb9oqd96zaxkx85u1jk.jpg` — Taureau fondue setting

---

## 10. KEY INTERACTIONS & BEHAVIOR

1. **Page loader:** On every page load — "La Sirene" text (or page name) pulses between gold lines, disappears after 1.2 seconds
2. **Sticky navbar:** Transparent at top, becomes solid black with blur backdrop on scroll (after 80px)
3. **Scroll reveal:** All content sections fade in from bottom when scrolled into viewport (IntersectionObserver)
4. **Card hovers:** Cards lift up 4-6px, border becomes more gold, images zoom 1.05x
5. **Hero parallax:** Background layers move at different speeds on scroll, hero content fades out
6. **Signature dishes carousel:** Horizontal scroll with snap points
7. **Gallery filtering:** Click filter button → show only matching photos with fade animation, "All" shows everything
8. **Gallery lightbox:** Click photo → full-screen overlay, navigate with arrows/keyboard, close with X/Escape
9. **Menu page scrollspy:** As you scroll through menu categories, the sticky nav highlights the current category
10. **Dropdown nav:** "Locations" in navbar opens a dropdown showing 4 restaurant links

---

## 11. RESPONSIVE BREAKPOINTS

| Breakpoint | Layout Changes |
|-----------|----------------|
| Desktop (>1024px) | Full layouts, 4-column grids, side-by-side sections |
| Tablet (768-1024px) | Nav becomes hamburger, grids become 2-column, 2-column layouts stack |
| Mobile (<768px) | Single column everything, simplified layouts |
| Small mobile (<480px) | Hero corners hidden, carousel cards shrink, all grids 1-column |

---

## 12. EXTERNAL LINKS & INTEGRATIONS

| Service | URL | Purpose |
|---------|-----|---------|
| Resy | https://resy.com/cities/ny/la-sirene | Reservations (all "Reserve" buttons) |
| Instagram | https://instagram.com/lasirenenyc | Social link |
| TikTok | https://tiktok.com/@lasirene_nyc | Social link |
| GiftRocket | https://www.giftrocket.com/gift-card/la-sirene | Gift card purchases |
| Email | info@lasirenenyc.com | General inquiries / events |

---

## 13. SEO & META

**Home page title:** La Sirene NYC — Authentic French Dining Since 2007
**SoHo:** La Sirene SoHo — Classic Bistro · French Restaurant NYC
**UWS:** La Sirene UWS — Bistro & Brunch · French Restaurant NYC
**Taureau:** Taureau — House Fondue · French Restaurant NYC
**Margaux:** Margaux — Fine Dining · French Restaurant NYC
**Gallery:** Gallery — La Sirene NYC · A Visual Journey
**Menu pages:** La Sirene [Location] — Full Menu

---

## 14. IMPORTANT DESIGN RULES

1. **NO reserve button in the hero.** The hero section on the home page must NOT have a booking/reserve CTA. It should be purely atmospheric — dramatic typography, gold accents, subtle animation. The desire to book is created by the atmosphere. The Reserve button is ONLY in the always-visible sticky navbar.

2. **Dark theme everywhere.** Never use white or light backgrounds. Every page, every section is black or near-black (#000000 or #050505), with cream text and gold accents.

3. **Premium editorial feel.** Think Michelin-star restaurant website meets French fashion magazine. Clean spacing, serif typography, restrained gold accents. Not flashy — sophisticated.

4. **Gold is used sparingly.** Gold (#c9a96e) is for: headings emphasis (italic words in `<em>` tags), the Reserve button, icons, badges, borders on hover, and the logo. It should NOT dominate — it's an accent.

5. **Text hierarchy is critical.** Section labels are small uppercase gold. Titles are large Playfair Display. Body text is Cormorant Garamond weight 300, muted cream color.

6. **Film grain overlay on heroes.** All hero sections have a very subtle noise/grain texture overlay for a cinematic feel.

7. **No testimonials/reviews section.** Removed from the design.

8. **Menu pages are SEPARATE pages** (not tabs within restaurant pages). Each restaurant has its own dedicated menu page.
