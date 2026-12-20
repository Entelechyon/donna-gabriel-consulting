# Contact form

The direct email link works without JavaScript. The home page also offers a form when SMTP is configured at build time and JavaScript is available. The API checks the settings again on each submission.

## Vercel setup

Use server-side environment variables in the intended project environment. Keep the values out of source control and client-side variables. For a preview, point `EMAIL_TO` at a test mailbox with permission to receive test email before enabling SMTP.

| Variable | Value |
| --- | --- |
| `EMAIL_HOST` | Required SMTP hostname |
| `EMAIL_USER` | Required SMTP username |
| `EMAIL_PASS` | Required SMTP password or provider app password |
| `EMAIL_FROM` | One sender address authorised by the mail service. Defaults to `EMAIL_USER` if that is an email address. |
| `EMAIL_TO` | One recipient address. Defaults to Donna’s public email address in `lib/site.ts`. |
| `EMAIL_PORT` | Defaults to 587, or 465 if `EMAIL_SECURE=true`. |
| `EMAIL_SECURE` | Use `true` for TLS on port 465, `false` for required STARTTLS on port 587. Defaults to `true` on port 465 and `false` elsewhere. |

Redeploy after changes. The build checks for missing or malformed settings. Only an end-to-end check confirms SMTP credentials and inbox delivery.

## Verification

1. Run `node --test tests/contact.test.mjs` on Node 22.18+ or 24+. The tests use synthetic data and send no mail.
2. Without SMTP, check that the email address can be copied, the email link opens a draft and no form appears. Repeat with JavaScript disabled.
3. In a configured preview, leave required details blank. The first error should get focus, with each correction explained next to its field. Simulate offline mode during submission. Check that the text remains available to copy and no success message appears.
4. With an authorised test recipient, send one non-sensitive enquiry. Confirm one inbox copy, the expected sender and reply address, and the on-behalf note when selected. An SMTP acceptance alone does not confirm inbox delivery.
5. Before enabling the form in production, confirm Donna’s receiving address and arrange an authorised delivery check. Removing the SMTP settings and redeploying restores email-only contact.
