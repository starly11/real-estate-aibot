# Codex Prompt — Prestige Realty Frontend (Production React App)

Paste this entire prompt into Codex. It is one complete instruction set. Do not split it.

---

## CONTEXT

I have exported screens from Google Stitch (HTML + Tailwind CSS) and a design.md / DESIGN.md file for a luxury real estate website called "Prestige Realty". The site has 5 pages: Homepage, Properties, About, Contact, and Admin Dashboard.

The problem is: each Stitch screen was generated separately so they are visually inconsistent — different spacing, slightly different colors, different button styles, different font weights. Your job is to build a production-ready React application that fixes all inconsistency by extracting the design system from the Homepage (the best-looking screen), building reusable components from it, and using those same components on every single page. Every page must look like it was designed by one designer on one day.

---

## STEP 1 — READ THESE FILES FIRST (before writing any code)

Read all of the following files in order:

1. `DESIGN.md` or `design.md` — this is the design system Stitch exported. Extract: color tokens, font family names, font sizes, font weights, spacing scale, border radius values, shadow values, and any component notes.

2. `homepage.html` — the best reference screen. This is the source of truth for the design system. Extract from it: exact hex values used for primary color, accent color, background color, text colors, button styles, card styles, nav style, footer style, section padding, heading sizes, and body text sizes.

3. `properties.html` — read for layout reference only. Ignore any colors or styles that conflict with the homepage.

4. `about.html` — read for layout reference only.

5. `contact.html` — read for layout reference only.

6. `admin-dashboard.html` — read for layout reference only. Note: this page has a sidebar layout, different from the other 4 pages which share a navbar/footer.

After reading all files, write a short internal summary (as a code comment in `src/tokens/design-tokens.js`) listing every value you extracted. This is your reference for the entire build.

---

## STEP 2 — PROJECT STRUCTURE

Create the following folder and file structure exactly:

```
src/
  tokens/
    design-tokens.js        ← all colors, spacing, typography as JS constants
  
  components/
    layout/
      Navbar.jsx             ← shared across Homepage, Properties, About, Contact
      Footer.jsx             ← shared across Homepage, Properties, About, Contact
      PageWrapper.jsx        ← wraps every public page with Navbar + Footer + ChatbotButton
      AdminLayout.jsx        ← sidebar layout wrapper for Admin Dashboard only
    
    ui/
      Button.jsx             ← all button variants in one component
      Badge.jsx              ← status badges, property tags, labels
      Card.jsx               ← base card with variants
      StatCard.jsx           ← the "500+ Homes Sold" style stat display
      SectionHeading.jsx     ← consistent h2 + optional subtitle used in every section
      Avatar.jsx             ← agent photo or initials circle
      Divider.jsx            ← horizontal rule with consistent spacing
      Input.jsx              ← text input with label
      Select.jsx             ← dropdown/select with label
      Textarea.jsx           ← textarea with label
    
    property/
      PropertyCard.jsx       ← single property listing card (used on Homepage + Properties page)
      PropertyGrid.jsx       ← responsive grid of PropertyCards
      FilterBar.jsx          ← the filter dropdowns row on the Properties page
      PropertySpecs.jsx      ← "4 bed · 3 bath · 2,400 sqft" spec row with icons
    
    chatbot/
      ChatbotButton.jsx      ← floating button, fixed bottom-right, pulse animation
      ChatbotPanel.jsx       ← slide-up chat window panel
      ChatMessage.jsx        ← individual message bubble (bot or user variant)
      ChatbotWidget.jsx      ← assembles ChatbotButton + ChatbotPanel together
    
    admin/
      Sidebar.jsx            ← admin sidebar navigation
      TopBar.jsx             ← admin top bar with title, date, avatar
      LeadsTable.jsx         ← full leads data table with status badges
      LeadRow.jsx            ← single row in LeadsTable
      ConversationPanel.jsx  ← slide-in panel showing chat history for a lead
      AdminStatCard.jsx      ← dashboard metric card (Total Leads, New Today, etc.)
    
    sections/
      HeroSection.jsx        ← homepage hero with background image + CTAs
      StatsBar.jsx           ← the 4-stat dark bar below the hero
      ServicesSection.jsx    ← "Why Choose Prestige Realty" 3-card row
      FeaturedProperties.jsx ← "Featured Properties" section with 3 cards
      HowItWorks.jsx         ← "3 Steps" process section
      TestimonialsSection.jsx← 3 testimonial cards section
      CtaBanner.jsx          ← full-width accent CTA banner (reused on About + Contact)
      AgentProfile.jsx       ← agent photo + bio + achievement badges (About page)
      WhyDifferent.jsx       ← 2x2 feature grid (About page)
      ContactColumns.jsx     ← two-column chatbot preview + form layout (Contact page)
      OfficeInfo.jsx         ← 3 info cards: location, hours, contact (Contact page)
  
  pages/
    HomePage.jsx
    PropertiesPage.jsx
    AboutPage.jsx
    ContactPage.jsx
    admin/
      LoginPage.jsx
      DashboardPage.jsx
  
  hooks/
    useChatbot.js            ← chatbot open/close state, message history
    useLeads.js              ← fetch and manage leads data (mock data for now)
    useScrolled.js           ← returns true when page is scrolled past 80px (for navbar)
  
  data/
    mockProperties.js        ← 6 sample property objects for demo
    mockLeads.js             ← 5 sample lead objects for demo
    mockTestimonials.js      ← 3 testimonial objects
  
  utils/
    formatCurrency.js        ← format numbers as "$485,000"
    formatDate.js            ← format dates as "Apr 11, 2:34pm"
  
  App.jsx                    ← router setup
  main.jsx                   ← entry point
  index.css                  ← global styles and CSS custom properties
```

---

## STEP 3 — DESIGN TOKENS (do this before any component)

In `src/tokens/design-tokens.js`, extract and define every value from the Stitch files.

The file must export a single object called `tokens` with this exact structure:

```js
export const tokens = {
  colors: {
    primary: '',         // main brand color (extracted from homepage)
    primaryDark: '',     // darker shade of primary (for hover states)
    primaryLight: '',    // lighter shade (for backgrounds/tints)
    accent: '',          // accent/highlight color (CTA buttons)
    accentDark: '',      // accent hover
    background: '',      // page background
    surface: '',         // card background
    surfaceAlt: '',      // alternate section background (light gray sections)
    textPrimary: '',     // main text color
    textSecondary: '',   // muted text
    textInverse: '',     // text on dark backgrounds
    border: '',          // default border color
    borderLight: '',     // subtle border
    success: '',         // green (Closed badge)
    warning: '',         // amber (Contacted badge)
    info: '',            // blue (New badge)
    muted: '',           // gray (Not Interested badge)
    dark: '',            // footer/dark section background
    overlay: '',         // dark overlay on hero images: 'rgba(0,0,0,0.45)'
  },
  typography: {
    fontFamily: '',           // extracted font stack
    fontFamilyHeading: '',    // heading font if different from body
    fontFamilyMono: '',       // monospace (admin tables)
    sizes: {
      xs: '',       // 12px
      sm: '',       // 14px
      base: '',     // 16px
      lg: '',       // 18px
      xl: '',       // 20px
      '2xl': '',    // 24px
      '3xl': '',    // 30px
      '4xl': '',    // 36px
      '5xl': '',    // 48px
      hero: '',     // 60-70px (hero headline)
    },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeights: {
      tight: '',
      normal: '',
      relaxed: '',
    },
  },
  spacing: {
    // extract the spacing scale from Stitch/Tailwind — e.g. 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128
    // define as px string values
    sectionPaddingY: '',      // vertical padding for page sections
    sectionPaddingX: '',      // horizontal padding / container max-width padding
    containerMaxWidth: '',    // e.g. '1280px'
    cardPadding: '',
    navHeight: '',            // e.g. '72px'
  },
  radii: {
    sm: '',     // small corners
    md: '',     // default card corners
    lg: '',     // large card corners
    xl: '',     // hero cards, big elements
    full: '9999px',  // pills, badges
  },
  shadows: {
    card: '',       // extracted card shadow
    cardHover: '',  // hover shadow
    nav: '',        // navbar shadow on scroll
  },
  transitions: {
    fast: '150ms ease',
    default: '250ms ease',
    slow: '400ms ease',
  },
};
```

After filling in all values, also write them as CSS custom properties in `src/index.css` under `:root { }` so Tailwind arbitrary values and plain CSS can both access them.

---

## STEP 4 — BUILD SHARED COMPONENTS

Build every component in `src/components/`. Rules that apply to ALL components:

### Universal rules for every component:
- Use only token values from `design-tokens.js` — never hardcode a color hex, font size, or spacing value directly in a component. Import from tokens.
- Every component must accept a `className` prop and spread it onto the root element so pages can add layout overrides.
- Write PropTypes for every component.
- All interactive elements (buttons, links, inputs) must have focus-visible outline styles for accessibility.
- Use Tailwind classes where they map cleanly to tokens. For anything the Tailwind config does not cover, use inline style with token values.

### Button.jsx — the most important component:
Build one Button component that handles ALL button variants used across the site. Props: `variant`, `size`, `children`, `onClick`, `href`, `disabled`, `loading`, `icon`, `iconPosition`, `fullWidth`.

Variants to support:
- `primary` — filled, accent color background, white text (used for main CTAs)
- `secondary` — outlined, accent color border + text, transparent background
- `ghost` — no border, no background, text only with hover underline
- `dark` — white text on dark background (used in dark sections and footer)
- `danger` — red, used in admin for destructive actions

Sizes: `sm` (32px height), `md` (44px height — default), `lg` (52px height).

If `href` is passed, render as `<a>` tag instead of `<button>`.

Loading state: replace children with a small spinner, keep button dimensions identical.

### Navbar.jsx:
- Transparent background when `scrolled` is false, solid (tokens.colors.background or dark depending on homepage style) when `scrolled` is true — use the `useScrolled` hook
- Logo text left: "Prestige Realty" using heading font
- Nav links: "Properties", "About", "Contact" — with active state underline based on current route (use React Router `useLocation`)
- Right side: Button variant `primary`, label "Talk to Our AI Agent", onClick triggers chatbot open
- Mobile: hamburger menu that opens a full-screen mobile nav overlay
- Use `position: fixed; top: 0; z-index: 1000` and add padding-top to PageWrapper equal to nav height

### Footer.jsx:
- Dark background (tokens.colors.dark)
- 4 columns: Logo + tagline / Quick Links / Contact Info / Social Links
- Bottom row: copyright left, "Privacy Policy · Terms of Service" right
- All text in tokens.colors.textInverse or muted variant
- Social icons: use react-icons (FaInstagram, FaLinkedin, FaFacebook, FaTwitter) — install react-icons

### ChatbotWidget.jsx:
The chatbot is the most important UI element. Build it carefully.

ChatbotButton:
- Fixed position, bottom: 24px, right: 24px, z-index: 2000
- Round button, 60px × 60px, accent color background
- Chat icon inside (use react-icons BsChatDotsFill or similar)
- Animated pulse ring: CSS keyframe animation on a pseudo-ring element that pulses outward every 2.5s in accent color at 30% opacity
- Tooltip: appears after 3 seconds on page load — small dark pill above the button: "Hi! Need help finding a property?"
- Tooltip fades out after 6 seconds or when user clicks the button
- onClick: toggles chatbot panel open/closed

ChatbotPanel:
- Slides up from bottom-right — CSS transition: transform translateY(0) when open, translateY(100%) when closed
- Position: fixed, bottom: 100px, right: 24px (sits above the button)
- Size: 380px wide, 520px tall on desktop. On mobile: 100vw wide, 85vh tall, bottom: 0, right: 0
- Structure:
  - Header bar (accent color bg): bot avatar circle + "Alex — AI Property Assistant" + green pulsing online dot + X close button
  - Messages area (scrollable, flex-col): renders list of ChatMessage components
  - Input area (bottom, white bg, border-top): text input + send button
- Initial state: one bot message already showing: "Hi! I'm Alex. Are you looking to buy, rent, or just exploring?" with 3 quick-reply buttons below: "Buy" / "Rent" / "Just Exploring"
- Quick-reply buttons disappear after the visitor taps one
- All messages from bot appear with a 600ms delay to simulate typing
- Typing indicator: 3 animated dots shown while bot is "thinking"
- The chatbot state (open/closed, messages) is managed in useChatbot.js hook
- For now, bot replies are hardcoded responses (we will connect OpenAI API later). Include a clear comment: `// TODO: replace with OpenAI API call`

### PropertyCard.jsx:
- Image area: 16:9 ratio, `object-fit: cover`, rounded top corners
- Badges on image: top-left status badge (New Listing / Featured / Price Reduced), top-right save icon button
- Price badge: bottom-left of image, dark overlay pill: "$485,000"
- Card body: address bold, city muted, specs row (PropertySpecs component), divider, two buttons row
- Hover state: card lifts slightly (transform: translateY(-4px)), shadow deepens — transition 250ms
- The "Ask AI About This" button passes the property address to the chatbot as an opening message

### AdminLayout.jsx:
- Only used for admin pages (Login and Dashboard)
- Fixed sidebar (220px) + main content area
- Sidebar: logo, nav items with icons, bottom user info
- Active nav item: accent color background, full-width highlight
- Main area: TopBar + scrollable content
- Sidebar collapses to icon-only on screens narrower than 1024px

---

## STEP 5 — BUILD PAGES

### HomePage.jsx
Assemble using section components in this exact order:
1. HeroSection
2. StatsBar
3. ServicesSection
4. FeaturedProperties (use 3 items from mockProperties.js)
5. HowItWorks
6. TestimonialsSection (use mockTestimonials.js)
7. CtaBanner

All wrapped in PageWrapper (which adds Navbar + Footer + ChatbotWidget).

### PropertiesPage.jsx
1. Page header (title + subtitle + sort dropdown)
2. FilterBar
3. PropertyGrid (use all 6 items from mockProperties.js)
4. Pagination component (simple, show page numbers)

Wrapped in PageWrapper.

### AboutPage.jsx
1. Page hero (shorter, 50vh, dark overlay, centered text)
2. AgentProfile section
3. WhyDifferent section
4. StatsBar (reuse — same component as homepage)
5. CtaBanner (reuse — same component)

Wrapped in PageWrapper.

### ContactPage.jsx
1. Page header (simple, no photo, just heading + subtext)
2. ContactColumns (chatbot preview left + form right)
3. OfficeInfo section
4. Trust badges row

Wrapped in PageWrapper.

### admin/LoginPage.jsx
Centered card on a dark or subtle background. No Navbar or Footer. Standalone page.
- Logo + "Agent Portal"
- Email input
- Password input with show/hide toggle
- Submit button (full width)
- On submit: navigate to /admin/dashboard (no real auth yet — add comment: `// TODO: connect to auth API`)

### admin/DashboardPage.jsx
Wrapped in AdminLayout.
1. TopBar
2. AdminStatCard row (4 cards from mockLeads.js aggregated data)
3. LeadsTable with action buttons
4. ConversationPanel (hidden by default, slides in when eye icon clicked)

---

## STEP 6 — ROUTING

In `App.jsx`, set up React Router v6 routes:

```
/                    → HomePage
/properties          → PropertiesPage
/about               → AboutPage
/contact             → ContactPage
/admin               → redirect to /admin/login
/admin/login         → LoginPage
/admin/dashboard     → DashboardPage
```

Protect `/admin/dashboard` with a simple auth guard that checks `localStorage.getItem('adminLoggedIn') === 'true'`. If not, redirect to `/admin/login`. (Comment: `// TODO: replace with real JWT auth`)

---

## STEP 7 — MOCK DATA

### src/data/mockProperties.js
Export an array of 6 property objects. Each object:
```js
{
  id: 'prop-1',
  image: '/images/property-1.jpg',   // placeholder path
  price: 485000,
  address: '2847 Maple Grove Drive',
  city: 'Dallas, TX 75201',
  beds: 4,
  baths: 3,
  sqft: 2400,
  status: 'For Sale',              // 'For Sale' | 'For Rent' | 'Sold'
  tag: 'New Listing',              // 'New Listing' | 'Featured' | 'Price Reduced' | null
  featured: true,
}
```

### src/data/mockLeads.js
Export an array of 5 lead objects:
```js
{
  id: 'lead-1',
  name: 'John Smith',
  phone: '+1 214-555-0191',
  email: 'john@example.com',
  lookingFor: '3BR house to buy',
  budget: '$400-500K',
  date: '2026-04-11T14:34:00',
  status: 'new',                  // 'new' | 'contacted' | 'closed' | 'not_interested'
  conversation: [
    { role: 'bot', text: 'Hi! Are you looking to buy, rent, or just exploring?', time: '14:30' },
    { role: 'user', text: 'Buy', time: '14:31' },
    { role: 'bot', text: 'Great! What\'s your budget range?', time: '14:31' },
    { role: 'user', text: 'Around $450,000', time: '14:32' },
    { role: 'bot', text: 'Perfect. How many bedrooms do you need?', time: '14:32' },
    { role: 'user', text: '3 bedrooms, preferably with a garage', time: '14:33' },
    { role: 'bot', text: 'Got it! Can I get your name and phone so our agent can reach you?', time: '14:33' },
    { role: 'user', text: 'John Smith, 214-555-0191', time: '14:34' },
    { role: 'bot', text: 'Thank you John! Our agent will call you within 2 hours.', time: '14:34' },
  ]
}
```

---

## STEP 8 — GLOBAL STYLES

In `src/index.css`:

1. Import the font from Google Fonts (use the font family extracted from Stitch's design.md).
2. Write `:root {}` with all CSS custom properties from design-tokens.js.
3. Set `*, *::before, *::after { box-sizing: border-box; }`.
4. Set `html { scroll-behavior: smooth; }`.
5. Set `body { font-family: var(--font-family); color: var(--color-text-primary); background: var(--color-background); margin: 0; }`.
6. Set `img { max-width: 100%; display: block; }`.
7. Set `a { color: inherit; text-decoration: none; }`.
8. Write the chatbot pulse animation keyframes here.
9. Write the chatbot panel slide-up animation keyframes here.
10. Write a `.container` class: `max-width: var(--container-max-width); margin: 0 auto; padding: 0 var(--spacing-section-x);`.

---

## STEP 9 — TAILWIND CONFIG

In `tailwind.config.js`, extend the theme with all token values so Tailwind classes can reference them:

```js
theme: {
  extend: {
    colors: {
      primary: 'var(--color-primary)',
      accent: 'var(--color-accent)',
      // ... all token colors
    },
    fontFamily: {
      sans: ['var(--font-family)'],
      heading: ['var(--font-family-heading)'],
    },
    // extend spacing, border radius, etc from tokens
  }
}
```

---

## STEP 10 — CONSISTENCY CHECKLIST

After building every component and page, go through this checklist. Fix anything that fails:

- [ ] Every page uses the same Navbar component with identical styling
- [ ] Every page uses the same Footer component with identical styling
- [ ] The ChatbotWidget appears on all 5 public pages (not on admin pages)
- [ ] All buttons across all pages come from Button.jsx — no custom button styles anywhere else
- [ ] All section headings use SectionHeading.jsx — no raw h2 elements styled differently
- [ ] All cards use Card.jsx as the base — no one-off card divs
- [ ] All spacing between sections is identical — using the sectionPaddingY token
- [ ] Colors: no hex values exist outside design-tokens.js and index.css :root
- [ ] Fonts: only the extracted font family is used — no fallback fonts applied visually
- [ ] The PropertyCard looks identical on both HomePage (featured) and PropertiesPage (grid)
- [ ] All badges (New Listing, status badges, admin badges) come from Badge.jsx
- [ ] The StatsBar on About page looks identical to the one on Homepage
- [ ] The CtaBanner on About page and Contact page looks identical to the one on Homepage
- [ ] Admin pages do NOT include Navbar, Footer, or ChatbotWidget
- [ ] All form inputs (Contact page + Admin login) come from Input.jsx, Select.jsx, Textarea.jsx
- [ ] Mobile responsive: all pages are usable at 375px width minimum
- [ ] No console errors or warnings in the browser

---

## STEP 11 — PACKAGE.JSON DEPENDENCIES

Install these packages:

```
react-router-dom          ← routing
react-icons               ← all icons (chat, bed, bath, etc.)
framer-motion             ← chatbot panel animation, card hover (optional but recommended)
```

Do NOT install: axios, redux, zustand, or any state management library. Use React useState and useContext only. We will add API calls in a separate phase.

---

## WHAT YOU MUST NOT DO

- Do not create page-specific styles that duplicate what a shared component already handles
- Do not use inline hex colors — always use token values
- Do not skip the design token extraction step — it is the foundation of the entire project
- Do not build all components in one file — use the folder structure exactly as defined
- Do not add functionality that is not listed here (no payment integration, no map, no authentication API calls) — leave TODOs for those
- Do not use any UI component library (MUI, Shadcn, Ant Design, etc.) — build everything from scratch using the extracted design system

---

## FINAL DELIVERABLE

When complete, the project should:
1. Run with `npm run dev` with zero errors
2. Show a visually consistent, premium luxury real estate website across all 5 pages
3. Have a working chatbot widget that opens, closes, and shows a demo conversation
4. Have a working admin dashboard with sample leads and clickable conversation history
5. Be structured so any developer can add the OpenAI API and WhatsApp notification in 1-2 hours by following the TODO comments

Start by reading all Stitch export files. Then write design-tokens.js. Then build components. Then build pages. Do not skip steps.
