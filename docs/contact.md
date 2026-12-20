# Send website enquiries with Resend

The website sends one plain-text email to the configured inbox. Reply goes to the visitor. When a setting is missing or JavaScript is off, visitors can still copy or use Donna’s email address. Nothing in this setup changes the mailbox at `donnagabriel.com.au`.

## 1. Verify a sending subdomain

In [Resend Domains](https://resend.com/domains), add `mail.donnagabriel.com`. Choose **Tokyo** (`ap-northeast-1`) and keep the default return path `send`. Enable sending only. Leave inbound email, click tracking and open tracking off. Resend’s [region guide](https://resend.com/docs/dashboard/domains/regions) explains that account data, including logs and metadata, is stored in the US regardless of sending region.

Add the following **new records only** in the DNS zone for **donnagabriel.com**. Use automatic TTL. If the DNS editor adds the domain automatically, enter the short names below. Otherwise append `.donnagabriel.com` to each name exactly once.

| Type | Name | Value | Priority |
| --- | --- | --- | --- |
| TXT | `resend._domainkey.mail` | Copy the entire DKIM value generated for this domain in Resend. It is unique to the account. | — |
| TXT | `send.mail` | `v=spf1 include:amazonses.com ~all` | — |
| MX | `send.mail` | `feedback-smtp.ap-northeast-1.amazonses.com` | 10 |

For the current Namecheap DNS, open **Domain List → Manage** for **donnagabriel.com**, then **Advanced DNS → Host Records → Add New Record** for the two TXT entries. The .com domain already uses mail forwarding. **Keep Email Forwarding selected.** If adding the subdomain MX would require switching Mail Settings to Custom MX, stop there and ask Namecheap support to add just the `send.mail` MX while preserving root forwarding. If that is unavailable, use a separately managed, unused sending subdomain and copy the records generated for it. Do not disable forwarding. See [Namecheap’s mail settings guide](https://www.namecheap.com/support/knowledgebase/article.aspx/322/2237/how-can-i-set-up-mx-records-required-for-mail-service/) and [Resend’s Namecheap guide](https://resend.com/docs/guides/dns/namecheap).

The new MX handles bounces at `send.mail.donnagabriel.com` only. Leave all existing MX records, root SPF, DMARC, nameservers and **all .com.au records** alone. If a proposed name already has conflicting records, choose a fresh sending subdomain in Resend and use its generated records and matching sender address. Never overwrite an existing mail record.

Check each entry against the [records Resend generates](https://resend.com/docs/api-reference/domains/create-domain) for the chosen region and return path. Those values take precedence if different. Select **Verify** in Resend and wait for the domain to show **Verified**.

## 2. Configure Vercel

Create an [API key](https://resend.com/api-keys) with **Sending access** restricted to `mail.donnagabriel.com`. Use separate keys for preview and production. In the Vercel project `donna-gabriel-consulting`, open **Settings → Environment Variables**. Add these three server-side values to the intended environment. Keep the API key secret. Do not paste it into the repository or use a `NEXT_PUBLIC_` prefix.

| Variable | Preview for `fix/events-and-enquiries` | Production after approval |
| --- | --- | --- |
| `RESEND_API_KEY` | Preview sending key | Production sending key |
| `CONTACT_FROM_EMAIL` | `hello@mail.donnagabriel.com` | `hello@mail.donnagabriel.com` |
| `CONTACT_TO_EMAIL` | One authorised test inbox you control | `donna@donnagabriel.com.au` |

Use plain addresses without names or angle brackets. There is no default recipient. The form stays disabled on Vercel Preview when the recipient is Donna’s production address. The legacy SMTP settings are unused.

## 3. Redeploy and verify

1. Redeploy the PR preview after setting its variables. The page checks configuration at build time and the API checks again for every request.
2. Submit one synthetic enquiry to the authorised preview inbox. Use a test address you control in the visitor email field. Check the Resend delivery status and confirm exactly one email arrived. Choose Reply and check that the visitor address appears. A successful [send API](https://resend.com/docs/api-reference/emails/send-email) response means acceptance, not proof of inbox delivery.
3. With Donna’s approval, repeat the check after production is configured and released. To return to direct email only, remove the API key from the relevant environment and redeploy.

For offline checks, run `node --test tests/contact.test.mjs` on Node 22.18+ or 24+. These tests simulate Resend without sending mail.
