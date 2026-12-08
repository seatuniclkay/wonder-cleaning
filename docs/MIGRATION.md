# Wonder Cleaning — WordPress → Next.js migration

Audit of https://wondercleaning.co.uk/ carried out 28 September 2026.

## 1. What exists today

| Item | Finding |
| --- | --- |
| Platform | WordPress + Elementor, "Klenar" ThemeForest theme (weblearnbd.net) |
| Indexed pages | **One.** `wp-sitemap-posts-page-1.xml` lists only `/`. REST API returns one page (`home-2`), no posts. |
| Navigation | In-page anchors only: `#tp-home`, `#tp-about`, `#tp-services`, `#Project`, `#tp-contact` |
| Media | Almost every upload (logo, hero, project photos) returns **404**. Only `/wp-content/uploads/2022/02/F.jpg` (bathroom before/after social graphic) still loads. |
| Metadata | No meta description, no Open Graph tags. Title: "Wonder Cleaning Service – Wonder Cleaning Service". |
| Brand colours | `#084d2b`, `#075f33`, `#06ae5a` (greens) and `#102579` (navy) — matches logo |
| Logo | Supplied as a transparent PNG at `public/images/logo.png` (trimmed web copy: `logo-web.png`). Taglines: "Clean Homes, Happy Life", "The Wonder Behind Every Clean". |

## 2. Content classification

### KEEP (verified business copy, lightly edited)
- About: "a new domestic cleaning service dedicated to providing exceptional cleaning experiences for homes and offices in Woodbridge… a team of passionate and reliable cleaning professionals who take pride in delivering top-notch service with a smile."
- Vision and Mission statements.
- Nine service descriptions: kitchen, bathroom, living room, hallway, bedroom, upholstery, carpet, window, garden.
- Why-choose points: competitive rates, flexible scheduling (one-off deep clean or regular maintenance), eco-friendly products whenever possible, attention to detail.
- Four-step process: consultation + free quote → personalised plan → cleaners arrive on time, fully equipped → enjoy your clean space.
- Email `info@wondercleaning.co.uk` (consistent everywhere).
- Location: Woodbridge.
- Facebook page: https://www.facebook.com/p/Wonder-Cleaning-Service-61562082483605/
- Bathroom before/after photos (from `F.jpg`).

### VERIFY (conflicting or unsupported — held back from the live site)
| Claim / value | Where | Why it is held back |
| --- | --- | --- |
| Phone `+44 7462 262341` | Contact section | Used as the working number — **three different numbers exist** |
| Phone `+44 7448 112594` | Footer | Conflicts |
| Phone `07490 413209` | Before/after graphic | Conflicts |
| Domain `wondercleaningservice.co.uk` | Before/after graphic | Second domain; does not resolve |
| "3 Years Experience" | Hero counter | Contradicts "a new domestic cleaning service" |
| "Vetted, insured and bonded" | Why choose / process | No insurer or policy evidence |
| "100% satisfaction guarantee" | Hero features | No terms published |
| Office cleaning | About copy, form subject | Mentioned, but no service detail |
| County (Suffolk?) / postcodes covered | — | Only "Woodbridge" is stated |
| Opening hours | — | Not published |

### REMOVE (theme demo content)
- Top bar "28/4 Palmal, London", `info@klenar.com`, `333 888 200 - 55`
- Instagram link to `modaliaclothing`, Facebook link to `modalia.lk`
- Link to `weblearnbd.net/wp/klenar/ourservices/carpet-cleaning/`
- FAQ answers in Lorem-ipsum Latin ("Enim quisque primis praesent…")
- Project titles "Flow Service", "Residential Service" and missing images
- "Expert Cleaner" / "Support Center" feature copy (addressed to the site owner, not customers)
- Form subject "Club Cleaning", newsletter widget, search widget
- "Powered by Unic lkay" credit

## 3. New information architecture

```
/                          Home
/about                     Story, vision, mission, values
/services                  Service overview
/services/kitchen-cleaning
/services/bathroom-cleaning
/services/living-room-cleaning
/services/hallway-cleaning
/services/bedroom-cleaning
/services/upholstery-cleaning
/services/carpet-cleaning       (/services/carpet-upholstery-cleaning redirects here)
/services/window-cleaning
/services/garden-cleaning
/services/domestic-cleaning     Regular whole-home package
/services/deep-cleaning         One-off deep clean package
/our-work                  Before/after + gallery with lightbox
/service-areas             Coverage overview
/service-areas/woodbridge  Only verified area
/faq
/contact
/get-a-quote               Multi-step quote request
/privacy-policy  /terms    Drafts — need legal review
```

Room-by-room services (kitchen, bathroom, bedroom, living room, hallway) are sections of
Domestic Cleaning rather than separate pages: each had one sentence of copy and no URL of
its own, so separate pages would be thin. Carpet and upholstery share a page for the same reason.

## 4. Redirects

The old site only had `/` indexed, so there is little equity to lose. `next.config.ts`
maps WordPress-generated URLs so crawlers and old bookmarks land somewhere useful:
`/home-2`, `/feed`, `/comments/feed`, `/wp-sitemap.xml`, `/wp-sitemap-*.xml`,
`/author/*`, `/wp-admin`, `/wp-login.php`.

## 5. Draft content system

Unverified content is marked in `src/content/*` with `status: "draft"`. Drafts are shown
with a visible "Needs client confirmation" label when `SHOW_DRAFT_CONTENT=true` and are
**never rendered or put in structured data in production builds** unless that variable is set.

## 6. Photography

All images are served from `/public` — nothing is loaded from external sites.

- `public/images/stock/` — premium stock downloaded under the client's licence (see `src/content/images.ts`).
- `public/images/work/` — Wonder Cleaning's own before/after job photos.
- `public/images/og-default.jpg` — social-share image, cropped from the licensed hero photo.
