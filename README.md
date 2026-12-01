# Sewakunj Eco Stay — Nuxt 3 Website

Official Nuxt 3 web application for **Sewakunj Eco Stay** (Charkhole, Lulagaon Khasmahal, West Bengal), featuring a tactile torn-paper editorial design, `localStorage`-cached Google Apps Script backend integration, an `/admin` management portal, and SEO/JSON-LD metadata.

- **Live Site:** https://sewakunj.netlify.app
- **Location:** Charkhole, Lulagaon Khasmahal, West Bengal 734301

---

## Features

- **Editorial Collage Design:** Warm cream paper palette (`#F2EDE4`), forest charcoal (`#1F2B24`), terracotta (`#C46D45`), and moss (`#737A5D`) with `Cormorant Garamond`, `Plus Jakarta Sans`, and `Caveat` typography.
- **Google Apps Script Backend Preserved:** Reads and writes rooms, gallery items, testimonials, site settings, and contact inquiries via the existing Google Apps Script endpoint.
- **Browser Cache (`localStorage`):** Caches fetched data under `sewakunj-data-cache-v1` (stale-while-revalidate) so repeat visits render live data immediately without flashing fallback images.
- **Admin Portal (`/admin`):** Manage Rooms, Gallery, and Testimonials with client-side image compression. Accessible directly at `/admin` or via the **Admin Portal** link in the footer.
- **SEO & Metadata:** Per-page `useSeoMeta`, canonical URLs, `LodgingBusiness` JSON-LD structured data, `/sitemap.xml`, `/robots.txt` (`Disallow: /admin`), and zero Netlify badge.

---

## How to Run Locally

### Prerequisites

- **Node.js** `>= 20` (tested on `v22.14.0`)
- **npm** `>= 10`

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The app runs at `http://localhost:3000`.

### 3. Build & preview static production output

```bash
npm run generate
npm run preview
```

Static files are generated in `.output/public`.

### 4. Deploy to Netlify

```bash
netlify deploy --prod --dir=.output/public --no-build
```

---

## Project Structure

```text
sewakunj-nuxt/
├── assets/css/main.css          # Tailwind base & tactile paper styles
├── components/
│   ├── BookingModal.vue         # Direct WhatsApp booking inquiry modal
│   ├── HeroCollage.vue          # Torn-paper collage hero section
│   ├── SiteFooter.vue           # Editorial footer with contact & credit
│   ├── SiteHeader.vue           # Top navigation bar
│   └── ValuesStrip.vue          # Bottom sustainability & circular stamp strip
├── composables/
│   ├── useBookingModal.ts       # Shared modal state
│   └── useSewakunjApi.ts        # Apps Script API client, admin auth & localStorage cache
├── pages/
│   ├── index.vue                # Home page
│   ├── rooms.vue                # Stays & rooms listing
│   ├── gallery.vue              # Filterable photo gallery with lightbox
│   ├── contact.vue              # Contact form & Google Maps embed
│   └── admin.vue                # Admin dashboard (Rooms, Gallery, Testimonials CRUD)
├── server/routes/
│   ├── robots.txt.ts            # Dynamic/prerendered robots.txt
│   └── sitemap.xml.ts           # Dynamic/prerendered sitemap.xml
├── netlify.toml                 # Netlify build & SPA redirect rules
└── nuxt.config.ts               # Nuxt 3 configuration
```

---

## Designed & Developed By

**ABikram Mondal**

- **Website:** https://abikrammondal.com
- **GitHub:** https://github.com/vairagipanda
- **LinkedIn:** https://www.linkedin.com/in/itsbikrammondal/
- **Instagram:** https://www.instagram.com/_a.vairagi_/
- **Email:** bikrammondalrr840@gmail.com
