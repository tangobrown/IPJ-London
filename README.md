# IPJ London

A rebuild of [ipjlondon.com](https://ipjlondon.com) — the marketing site of a London-based
commercial furniture consultancy — as a fast, accessible, fully responsive site built with
**Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**.

Built from the design handoff in `IPJ_London_homepage_recreation.zip`. Copy, colours, fonts and
layout follow the design reference at desktop size; tablet/mobile are properly responsive (the
reference’s fixed-1920px `zoom` approach was **not** copied).

## Stack

- Next.js 14 App Router, TypeScript, static generation for every page
- Tailwind CSS with the design tokens in `tailwind.config.ts`
- `next/font/local` for **Athelas** and **MetroScript**, `next/font/google` for **Barlow**
- `next/image` for every image (`sharp` for production optimization)
- `@next/mdx` for the Privacy Policy
- Zod + Postmark for the contact form

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the Postmark values for the contact form
npm run dev                  # http://localhost:3000
```

Build / run production:

```bash
npm run build
npm run start
```

## Environment variables

See `.env.example`. The contact form posts to `/api/contact`, which sends email via **Postmark**:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public base URL (metadata, canonicals, sitemap). Defaults to `https://ipjlondon.com`. |
| `POSTMARK_SERVER_TOKEN` | Postmark server API token. **Required** for the form to send. |
| `CONTACT_FROM_EMAIL` | A verified Sender Signature / domain on your Postmark account. **Required**. |
| `CONTACT_TO_EMAIL` | Where enquiries go. Defaults to `info@ipjlondon.com`. |
| `POSTMARK_MESSAGE_STREAM` | Postmark message stream. Defaults to `outbound`. |

Without `POSTMARK_SERVER_TOKEN` / `CONTACT_FROM_EMAIL`, the form validates and shows a friendly
“email us directly” message instead of sending.

### Spam protection

The form ships with a **honeypot** field (`website`) checked on both client and server. The brief
also calls for **Cloudflare Turnstile** (the live site uses reCAPTCHA) — this was intentionally left
out pending a decision with the client, and is the natural next addition to `ContactForm` +
`/api/contact`.

## Routes

`/`, `/about`, `/services`, `/sustainability`, `/projects`, `/projects/[slug]` (21 projects),
`/contact`, `/privacy-policy`.

301/308 redirects from the old WordPress `/portfolio-item/[slug]/` URLs are configured in
`next.config.mjs`.

## Project structure

```
app/                     # routes (App Router)
  api/contact/route.ts   # Postmark email handler
  projects/[slug]/       # project detail template + generateStaticParams
  privacy-policy/        # MDX page + layout
  sitemap.ts, robots.ts
components/               # Header, Footer, slideshow, gallery, grid, contact form, …
lib/
  projects.ts            # typed, generated from the design’s projects-data.js
  team.ts, site.ts, fonts.ts, contact.ts
public/
  projects/<slug>/NN.jpg # gallery images (downloaded from the live WordPress site)
  assets/                # logos, icons and section imagery
fonts/                   # Athelas + MetroScript (local, for next/font/local)
mdx-components.tsx       # MDX element styling
```

## Images

Project gallery images were downloaded from `ipjlondon.com/wp-content/uploads/...` into
`public/projects/<slug>/` so the site is self-contained. The host is still allow-listed in
`images.remotePatterns` as a fallback. Many `public/assets/*` files were cropped from screenshots
of the live site and are lower resolution — swap for original media library exports before launch.

> ⚠️ In the design prototype the Projects grid used card images with text baked in. As instructed,
> those are **not** used — each card renders the project’s first gallery image with the title as real
> text.

## Accessibility & responsiveness

- Collapses to one column below `md` (small label grids stay at 2).
- Fluid type via `clamp()`, 16px minimum body on mobile; no horizontal scroll down to 320px.
- Sticky header shrinks on scroll; mobile menu is a full-screen overlay with focus trap, `Esc` to
  close, scroll lock and close-on-navigate.
- Gallery supports crossfade, thumbnails, swipe, arrow keys and a lightbox; all motion respects
  `prefers-reduced-motion`.

## Known content quirks (kept verbatim from the live site, per the brief)

- **Farsound** body is Lorem Ipsum placeholder; location is “TBA”.
- **EU Networks** “Project Location” is a date (01/11/2023).
- **Local Government Association** Completion/Location are “N/A”.
- **Britishland 199 & 155** share the same body copy.
- The Privacy Policy is WordPress’s default text (mentions comments, Gravatar, logins).

## Licensing

The **Athelas** and **MetroScript** font files are included from the handoff. **Web licences must be
confirmed with the client before shipping.**
