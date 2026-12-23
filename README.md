# Donna Gabriel Consulting

All homepage copy and program facts (days, venues, prices) live in [content/site.ts](content/site.ts). Confirm them each year before publishing.

Next.js App Router, TypeScript, Tailwind CSS and Inter. Four pages cover Donna’s work in Melbourne, After Hours Events, the first-visit guide and privacy.

## Review the site

Use Node 22.18+ or 24. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000). The build fetches its fonts from Google Fonts. The site works without credentials. Settings are listed in `.env.local.example`.

1. Run `node --test tests/booking.test.mjs tests/contact.test.mjs` for offline checks.
2. Run `npm run build && npm start` with the mail and scheduling variables unset. In another terminal, run `node --test tests/*.test.mjs`. The site checks use port 3000. They make no bookings and send no mail.
3. Review the [release checklist](PRODUCTION_CHECKLIST.md). Use [Cal.com setup](docs/cal.md) for hosted scheduling, [Resend setup](docs/contact.md) for the optional form and [Australian domain forwarding](docs/redirect.md) for the existing host.

## Update After Hours

Use [lib/after-hours.ts](lib/after-hours.ts) for the event listing and first-visit guide. Empty fields show an enquiry or a clearly marked pending detail.

- Add the approved 2027 flyer in `public/after-hours/`. Set `event.flyer` to its site path, such as `/after-hours/flyer.pdf`. Transcribe the information into the page so visitors can read it without opening the file.
- Fill in `dates` with one date and Melbourne start and finish times per entry. Add the full `venue`, verified `access` details and `cost` with inclusions. Check all dates share the same venue, price and booking destination before grouping them.
- Only set `squareUrl` to an approved hosted booking link for this listing. A link needs a date, venue and cost to appear. The site does not process payments. Remove stale links when bookings close.
- In each of the six `visit` entries, fill in the approved `fact` and set `photo` to an object with `src`, descriptive `alt`, and the actual pixel `width` and `height`. Use approved local images only. The access step already shares the event’s access details.

## Maintain the rest of the site

- Contact details and navigation live in `lib/site.ts`. Booking labels and link checks live in `lib/booking.ts`. Unconfigured links open an editable email draft. The retired chat endpoint returns HTTP 410.
- Use approved quotations in `components/Testimonials.tsx`. Confirm permission for any new image or use. Check the privacy notice against the current providers and practices before publishing changes.
- `app/layout.tsx` contains person and organisation details. `lib/utils.ts` builds page metadata. Add new public pages to `app/sitemap.ts`. Only publish dated Event metadata for a real, confirmed event with its own public page.

© Donna Gabriel Consulting. All rights reserved.
