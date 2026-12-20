# Send both Australian web addresses to the main site

Use the existing Australian web host to point `donnagabriel.com.au` and `www.donnagabriel.com.au` to **https://www.donnagabriel.com**. The destination already uses www. Keep each path and query string. The Next.js redirect in this repo only works for requests that reach Next.js.

**DNS changes for the redirect: none.** Leave nameservers, A, AAAA, CNAME, MX, SPF, DKIM, DMARC and all mail settings as they are. Keep the Australian hosting and certificates active. The optional Resend records belong to a separate subdomain of .com.

## At the current web host

1. Wait for release approval and verify that the destination homepage and `https://www.donnagabriel.com/after-hours?ref=flyer` both load. Sign in directly to the **current .com.au web host**. Keep login details private.
2. Open the domain’s hosting settings. In cPanel use **Domains → Domains → Document Root**. Check which directory serves the Coming Soon page, whether both names use it and whether HTTPS certificates cover both names. Renew or enable certificates there first if needed. If the names use separate directories, apply the following steps in each.
3. Confirm Apache rewrite rules are supported. In cPanel use **Files → File Manager → Settings → Show Hidden Files**. Download a backup of the existing `.htaccess` outside the web directory. If there is no file, record that and create one. Leave the Coming Soon files in place for rollback.
4. Paste the following at the very top of that directory’s `.htaccess`, before any existing redirect or application rules. Save it. The temporary code allows testing before browsers cache a permanent redirect. Certificate validation paths stay with the Australian host.

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(?:www\.)?donnagabriel\.com\.au(?::[0-9]+)?$ [NC]
RewriteCond %{REQUEST_URI} !^/\.well-known/ [NC]
RewriteRule ^ https://www.donnagabriel.com%{REQUEST_URI} [R=302,L,NE]
```

5. If the host manages redirects itself or ignores this file, restore the backup. Ask its support team for a **web-only 302 redirect** on HTTP and HTTPS for both names to the destination above, preserving paths and queries, with certificate renewal retained. Use only one redirect method. Do not enable domain parking, masking or a DNS transfer.

## Check, then make permanent

Run this in a terminal. It makes read-only requests.

```sh
for scheme in http https; do
  for host in donnagabriel.com.au www.donnagabriel.com.au; do
    for path in / '/after-hours?ref=flyer'; do
      curl -sS -L --max-redirs 5 -o /dev/null -D - \
        -w 'Final %{http_code} %{url_effective}\n' "$scheme://$host$path" |
        grep -Ei '^(HTTP/|location:|Final )'
    done
  done
done
```

Each address should reach the corresponding www.donnagabriel.com URL and finish with 200. Check for the 302 and the exact path and query, including `?ref=flyer`. An existing HTTP-to-HTTPS hop may occur first. Check both names in a private browser and confirm Donna’s mailbox is still working. If any check fails, restore the backup or remove only the new file if none existed. Keep the temporary redirect until the results are correct.

Once approved, change only `R=302` to `R=301` (or ask the host to make its rule permanent). Repeat all checks. A cached 301 may survive a rollback.

[Apache redirect examples](https://httpd.apache.org/docs/2.4/rewrite/remapping.html) · [Query strings and redirect flags](https://httpd.apache.org/docs/2.4/rewrite/flags.html)
