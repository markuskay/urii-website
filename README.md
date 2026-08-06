# URII Website

A fresh rebuild of the URII site for **ubandawki.org**, built with Next.js 15, React 19, and
Tailwind CSS v4 — ready for Vercel's free hosting plan.

## Design concept

URII's actual work is turning spoken languages into written ones — building orthographies and
dictionaries. The site borrows that world instead of using a generic NGO template:

- **Parchment & ink palette** — warm paper background, deep indigo and gold pulled from your
  logo, plus a clay-red accent pulled from the earth tones in your hero photo.
- **Dictionary-entry labels** — every section eyebrow is styled like a dictionary headword:
  `WORD /pronunciation/`.
- **Index-card components** — program and info cards are styled like catalogue cards, with a
  hairline "spine" rule, echoing the physical dictionaries URII helps communities create.
- **Fraunces** (display serif, book/print feel) paired with **Inter** (body) and
  **IBM Plex Mono** (for the pronunciation-guide labels).

## Pages

- `/` — Home
- `/about` — Story, vision, mission, values
- `/our-work` — The four programme areas in detail
- `/communities` — Where URII works and how partnership works
- `/get-involved` — Donate / Volunteer / Partner (anchors: `#donate`, `#volunteer`, `#partner`)
- `/contact` — Contact form (posts to `/api/contact`)

## Getting started (in VS Code)

1. Install [Node.js](https://nodejs.org) 20 or later if you don't have it.
2. Open this folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the local dev server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## Wiring up the contact form

The form at `/contact` posts to `src/app/api/contact/route.ts`. Right now it validates the
submission and logs it to the server console, so it works immediately with no setup — but you
won't receive the messages anywhere yet. To actually get them by email:

1. Create a free account at [resend.com](https://resend.com).
2. Get an API key.
3. In your Vercel project, add an environment variable `RESEND_API_KEY` with that key.
4. In `src/app/api/contact/route.ts`, uncomment the "Resend" block and update the `to` address.

(Any other email API works too — Resend is just the least fiddly to set up.)

## Replacing placeholder content

A few things were written as reasonable placeholders and should be reviewed:

- **Location & contact details** — currently set to Jalingo, Taraba State and
  `info@ubandawki.org` in `src/components/layout/Footer.tsx` and `src/app/contact/page.tsx`.
  Update if incorrect.
- **Social links** — the Facebook/Instagram/YouTube icons in the footer currently link to `#`.
  Add your real URLs in `src/components/layout/Footer.tsx`.
- **Photos** — only your logo and one hero photo were available. Add more real photos of your
  work to `public/images/` and swap them into the `about`, `communities`, and `our-work` pages
  as you get them — real photos of your actual communities will make the biggest difference to
  how the site feels.
- **Donate flow** — there's no payment processor wired up yet (Stripe, Paystack, or a donation
  platform like Donorbox all work well and integrate cleanly with Vercel). Until then, the
  Donate button routes people to your contact form.

## Deploying to Vercel (free plan)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New → Project**.
3. Import your repository. Vercel auto-detects Next.js — no config needed.
4. Click **Deploy**.
5. Once live, go to your project's **Settings → Domains** and add `ubandawki.org` (and
   `www.ubandawki.org`), then update your domain's DNS records as Vercel instructs.

## Project structure

```
src/
  app/                 routes (App Router) — one folder per page
    api/contact/       the contact form's backend endpoint
    globals.css         design tokens & the site's shared styles
  components/
    layout/             Navbar, Footer
    home/                homepage sections
    shared/              PageHero banner used on interior pages
    ui/                  Button, Container, EntryLabel (the dictionary-label component)
    contact/             the contact form
public/images/          logo, logo mark, hero photo
```
