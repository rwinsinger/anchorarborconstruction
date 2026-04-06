# Anchor & Arbor Construction — Website Plan

## Brand Identity

**Tagline options:**
- "Built to Last. Anchored to Quality."
- "Solid Ground. Strong Foundations."
- "Where Land Meets Water — We Build Both."

**Color Palette:**
- Primary: Deep navy `#1A2B3C` — evokes water, professionalism, strength
- Accent: Weathered amber/gold `#C8832A` — warmth, craftsmanship, timber
- Neutral dark: Charcoal `#2D2D2D`
- Light: Off-white/concrete `#F2F0EB`
- Highlight: Steel gray `#7A8B99`

**Typography:**
- Headings: Bold slab-serif (e.g., Rockwell, or Google Font "Zilla Slab") — rugged, authoritative
- Body: Clean sans-serif (e.g., "Inter" or "Source Sans 3") — readable, modern
- Accent labels: Uppercase tracking, small caps

**Visual Style:**
- Full-bleed hero images: decks over water, concrete pours, dock construction
- Texture overlays (weathered wood grain, concrete) on section backgrounds
- Bold geometric section dividers (angled cuts between sections)
- Dark sections alternating with light for visual rhythm
- Subtle anchor/arbor iconography in logo and decorative elements

---

## Site Architecture

```
index.html          — Home
about.html          — About Us
services.html       — Services (overview + individual detail sections)
photos.html         — Photo Gallery
reviews.html        — Customer Reviews / Testimonials
service-area.html   — Service Area (map + list of counties/cities)
contact.html        — Contact Us
```

**Shared assets:**
```
css/
  styles.css        — Global styles, variables, typography
  nav.css           — Header + hamburger menu
components/
  header.html       — (reference only — will be inlined per page)
js/
  nav.js            — Hamburger toggle, scroll behavior
images/
  hero/             — Full-bleed hero backgrounds
  gallery/          — Project photos
  icons/            — Service icons, logo elements
```

---

## Page-by-Page Plan

### 1. Home (`index.html`)
- **Hero section:** Full-bleed image of a stunning deck or dock at sunset. Large headline + tagline. CTA button ("View Our Work" / "Get a Free Quote").
- **Services snapshot:** 5–6 icon cards in a grid — Decks, Docks, Concrete, Sea Walls, Demolition, General Construction. Each links to the Services page.
- **Why choose us strip:** 3–4 bold stat/value callouts (e.g., "20+ Years Experience", "Licensed & Insured", "Free Estimates").
- **Featured project:** Large photo with overlay text — one showcase project.
- **Testimonial teaser:** 1–2 pull quotes from happy customers, link to Reviews page.
- **CTA banner:** Dark full-width banner — "Ready to Build? Let's Talk." with contact button.
- **Footer:** Logo, nav links, phone, address, social icons.

### 2. About (`about.html`)
- **Hero:** Team photo or in-progress construction shot. Headline: "The Story Behind the Build."
- **Company story:** 2–3 paragraphs — founding, values, local roots, commitment to quality.
- **Meet the team:** Photo cards for owner(s)/key staff — name, role, short bio.
- **Values/differentiators:** Icon list — Safety First, Licensed & Insured, Local Community Focus, Quality Materials.
- **Certifications/affiliations:** Logos or badges if applicable.

### 3. Services (`services.html`)
- **Hero:** Action shot (concrete pour, dock framing, etc.)
- **Service sections** (each with photo, description, bullet list of what's included):
  1. **Deck Construction** — custom designs, wood & composite, multi-level, railings
  2. **Dock Construction** — residential/commercial, floating & fixed, boat lifts
  3. **Concrete Work** — driveways, patios, foundations, flatwork, stamped/decorative
  4. **Sea Walls** — retaining walls, erosion control, shoreline stabilization
  5. **Demolition** — residential & commercial, interior gut-outs, full teardowns, debris removal
  6. **General Construction** — additions, structural work, site prep
- **CTA at bottom:** "Not sure what you need? Contact us for a free consultation."

### 4. Photos (`photos.html`)
- **Hero:** Mosaic/collage header image
- **Filter tabs:** All / Decks / Docks / Concrete / Sea Walls / Demolition
- **Masonry or CSS grid gallery:** Responsive photo grid, click to lightbox
- **Lightbox:** Pure CSS or minimal JS (no heavy libraries) — caption with project type/location

### 5. Reviews (`reviews.html`)
- **Hero:** Simple dark section with headline "What Our Clients Say"
- **Review cards:** Grid of testimonial cards — star rating, quote, customer name, service type
- **Platform badges:** Links/logos to Google Reviews, Facebook, etc.
- **CTA:** "Had a great experience? Leave us a review." with Google review link button.

### 6. Service Area (`service-area.html`)
- **Hero:** Map or aerial landscape image
- **Embedded Google Map** centered on service region
- **Coverage list:** Cards or columns listing counties and key cities/towns served
- **Note on travel:** Brief copy about willingness to travel for larger projects
- **CTA:** "Not sure if we serve your area? Just ask." → contact link

### 7. Contact (`contact.html`)
- **Hero:** Simple, clean — anchor icon, headline "Let's Build Something Together"
- **Split layout:**
  - Left: Contact form (Name, Phone, Email, Service type dropdown, Message, Submit)
  - Right: Business info (phone, email, address, hours)
- **Map embed:** Small map at bottom
- **Response time note:** "We typically respond within 1 business day."

---

## Navigation (Header)

**Desktop:** Horizontal nav bar — Logo left, links right
**Mobile:** Logo left, hamburger icon right — dropdown slides down with full links

**Links:** Home | About | Services | Photos | Reviews | Service Area | Contact Us

**Header behavior:**
- Transparent over hero, transitions to solid dark on scroll
- Sticky so it remains visible as user scrolls
- Active page highlighted

---

## Technical Approach

- **Pure HTML/CSS/minimal vanilla JS** — no frameworks, no build tools, fast and maintainable
- **CSS custom properties** for consistent theming across all pages
- **Responsive:** Mobile-first, breakpoints at 768px and 1200px
- **Performance:** Optimized images (WebP where possible), minimal JS
- **SEO basics:** Semantic HTML5, meta descriptions, OG tags, local business schema markup
- **Accessibility:** ARIA labels on nav, sufficient color contrast, keyboard-navigable menu
- **No external CSS framework** — custom styles keep the brand unique and load fast

---

## Mood & Aesthetic Notes

- Think: rugged Pacific Northwest meets modern contractor — not flashy, but impressive
- Heavy use of photography to do the "selling" — quality work speaks for itself
- Generous whitespace in light sections; dense, bold typography in dark sections
- Angled section dividers (CSS clip-path skew) to add dynamism without animation overhead
- Anchor + tree/arbor logo concept: stylized anchor with a branch/leaf motif

---

## Suggested Build Order

1. Set up `styles.css` with variables, reset, typography
2. Build shared header/footer HTML + nav.js
3. `index.html` — home page (most complex, sets the tone)
4. `services.html` — content-heavy, establishes service structure
5. `about.html`
6. `photos.html` + lightbox
7. `reviews.html`
8. `service-area.html`
9. `contact.html` + form
10. Cross-browser/mobile QA pass
