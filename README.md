# Wonder Cleaning

Marketing website for Wonder Cleaning, a domestic cleaning service in Woodbridge — rebuilt from WordPress in Next.js.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · Motion · React Hook Form + Zod · Lucide

## Getting started

```bash
npm install
cp .env.example .env         # then fill in the SMTP settings (see below)
npm run dev                  # http://localhost:3100
```

`npm run build && npm start` for a production build; `npm run lint` for ESLint.

## Where things live

| Path | What |
| --- | --- |
| `src/content/` | All business content: contact details, services, FAQs, projects, service areas, images. Edit here, not in components. |
| `src/components/sections/` | Page sections (hero, services showcase, why-choose, process, FAQ, CTA…) |
| `src/components/layout/` | Header, mobile menu, footer, page hero, breadcrumbs |
| `src/components/forms/` | Quote flow and contact form |
| `src/lib/enquiry/` | Form schemas (shared client/server) and the delivery adapter |
| `src/lib/seo.ts` | Metadata helper and JSON-LD builders |
| `docs/MIGRATION.md` | Audit of the old site, content decisions, redirects, items awaiting client confirmation |

## Unverified content

Anything not confirmed by the client is marked `status: "draft"` in `src/content/`. Drafts render with a visible
label in development and are **excluded from production builds and structured data**. Set
`SHOW_DRAFT_CONTENT=true` to preview them on a staging deployment. Search for `TODO(client)` for the full list.

## Form submissions (email)

Quote requests and contact messages are validated on the server (Zod) and emailed to
`MAIL_TO` (default `info@wondercleaning.co.uk`) over SMTP. Replying to the email replies to
the customer. All settings live in `.env` — see `.env.example` for every key.

Mail is sent through **Titan Email** from the `info@wondercleaning.co.uk` mailbox:
`SMTP_HOST=smtp.titan.email`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER` = the mailbox
address, `SMTP_PASS` = the mailbox password. Titan only sends as the signed-in mailbox, so
`MAIL_FROM` must use the same address (the server checks this). If sign-in fails, enable
third-party app / SMTP access for the mailbox in the Titan admin panel.

- **Not configured / wrong settings** — the visitor is shown the phone number and email instead,
  and the server log names exactly which `.env` values are missing or invalid (never the values).
- **Mail server errors** — login, connection and rejected-address failures are logged with a
  plain explanation; dropped connections are retried once; timeouts stop a hung server blocking the form.
- **Spam** — a hidden honeypot field plus a per-visitor limit (`ENQUIRY_RATE_LIMIT_*`).
- **Testing locally** — set `ENQUIRY_DRY_RUN=true` to print enquiries to the server console instead of sending.

Changes to `.env` are picked up without a code change; restart `next dev`/`next start` if they don't appear.

## Deploying to production

Requires Node.js 20.9+ and a host that runs a Node server (Vercel, Netlify, a VPS, or cPanel "Setup Node.js App").
The site uses server features (email sending, the quote page), so it can't be exported as plain static files.

1. **Environment variables.** `.env` is git-ignored and is **not** uploaded with the code. Add every key from
   `.env.example` in your host's environment settings (or create `.env` on the server):
   - `NEXT_PUBLIC_SITE_URL` — the live address, e.g. `https://wondercleaning.co.uk`
   - `MAIL_TO`, `MAIL_FROM`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
   - `ENQUIRY_DRY_RUN=false`
2. **Build and start:** `npm ci && npm run build && npm start` (Vercel/Netlify run the build for you).
3. **After it's live:**
   - Send a test quote and a test message and confirm both reach the inbox.
   - Enable HTTPS and, once it works, turn on HSTS at the host.
   - Submit `https://wondercleaning.co.uk/sitemap.xml` in Google Search Console.

Hero videos in `public/videos/` are large (up to 44 MB). Hosts with upload/file-size limits may need them
served from a CDN or re-encoded smaller; see the note in `src/components/sections/HeroVideo.tsx`.
