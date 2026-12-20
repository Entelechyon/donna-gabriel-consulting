# Donna Gabriel Consulting

Next.js App Router site for Donna Gabriel in Melbourne. Built with TypeScript, Tailwind CSS and Inter. The homepage links to After Hours Events and website privacy.

## Local development

Use Node 22.18+ or 24 for the tests. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000). The site works without credentials. The first build fetches Inter.

- Run `node --test tests/contact.test.mjs` for validation and mail construction tests.
- Run `npm run build && npm start` without mail settings. From a second terminal run `node --test tests/site.test.mjs` against that local build. These checks do not book or send anything.
- For the optional mail form follow [SMTP setup and verification](docs/contact.md). The older environment example refers to a retired chat service. No chat key or third-party widget is required.
- Follow the [release checklist](PRODUCTION_CHECKLIST.md) before a domain cutover or event announcement.

## Content and maintenance

- Update the email address, external booking link and navigation in `lib/site.ts`. Calendly opens as a regular link. The retired chat endpoint returns HTTP 410 for old tabs.
- Maintain the home sections in `components`. Use only approved quotations in `Testimonials.tsx`. Check permission before changing a photo or its use.
- Update `app/after-hours/page.tsx` with confirmed event information. `components/Funding.tsx` is shared between the event page and home FAQs.
- The website notice at `app/privacy/page.tsx` should be reviewed when changing the form, scheduling, attendance, payment or analytics process.
- `app/layout.tsx` contains the person and organisation details. `lib/utils.ts` builds metadata for each page. The social card and icon use existing assets in `public/images`. Only add real web pages to `app/sitemap.ts`.

© Donna Gabriel Consulting. All rights reserved.
