# Release checks

## Before making a preview public

- Confirm the displayed credentials, existing group photo permission and the published business details with Donna. Review the privacy notice against actual access, retention and deletion practices.
- Check the discovery link on a phone. Confirm the appointment length, fee, time zone, notice period and holiday availability in Calendly. No calendar is loaded on a site visit.
- Check email-only contact with JavaScript off. To enable the form, follow [the mail checklist](docs/contact.md), including an authorised inbox test.
- Test keyboard navigation, Escape from the mobile menu, the skip link, visible focus, reduced motion and 200% zoom. Check 320, 375, 768 and 1440 CSS pixels. Ask people who use the site to try finding an event, asking about access and changing an answer after a form error.
- Review the logo, social preview and page titles on the built site. Rerun PageSpeed Insights on the deployed homepage and events page. Check the sitemap in Search Console. If HTML verification is needed, set GOOGLE_SITE_VERIFICATION to the real token before building.

## Web domain handover

The canonical destination is https://www.donnagabriel.com. The existing .com apex already forwards there. The .com.au redirect in next.config.js can only run when the request reaches this app.

1. Confirm who hosts the .com.au website, DNS and incoming mail. Record existing web records and the rollback values. Check whether an MX target or mail client points to the apex address before replacing it.
2. Prefer HTTPS forwarding at the current host if it supports both .com.au names and preserves paths and query strings. Otherwise attach both names to the existing Vercel project after approval. Use its current web DNS instructions and validate TLS on both names.
3. Leave mail routing, SPF, DKIM, DMARC and nameservers intact. If a mail service depends on the old web address, resolve that dependency with the mail host before a cutover.
4. Check both bare and www hostnames over HTTP and HTTPS. Test the homepage and /after-hours?ref=flyer through to a 200 response on the canonical site. Verify email independently with permission. Restore the previous web settings if delivery or routing changes unexpectedly.

## Each After Hours event

- Confirm the date and Melbourne start and end times, venue and suburb, entrance and transport, step-free route, toilets, lighting, sound and quieter space. Record what happens on arrival and whether a guest or support worker needs their own ticket.
- Check the total AUD price, inclusions, refund and cancellation terms, capacity and booking cut-off. Link to the matching Square checkout only after confirming how a paid place reaches the attendance list. Keep a way to ask a question by email.
- Publish the details as text. A flyer image alone cannot replace them. Link each dated event to its own page, add matching Event metadata and sitemap entry and take down stale purchase links. Keep the enquiry option between listings.
- Never imply ordinary tickets are NDIS funded. Confirm any separately invoiced supports and plan-manager process with Donna. Review the current NDIA guidance linked in the FAQ.
