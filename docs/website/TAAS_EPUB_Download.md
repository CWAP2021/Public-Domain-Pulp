# There’s Always Another Ship promotional download

- Landing page: https://publicdomainpulp.net/books/theres-always-another-ship/
- Direct attachment: https://publicdomainpulp.net/downloads/theres-always-another-ship.epub
- Free through December 31, 2026. Requests at or after 2027-01-01T00:00:00+01:00 (Paris) receive HTTP 410, including direct function invocations and old deploy URLs running this code.
- Kindle and paperback launch planned for January 1, 2027. No unverified retailer link is used.
- The endpoint is public and does not enroll anyone in email. No EmailOctopus form, tag, integration or welcome automation is changed.

## File protection and expiry

The approved publisher file was Downloads/Theres_Always_Another_Ship.epub, 67,264 bytes, SHA-256 0e660ab88e272283fdb1277c4bb4cbfbfef1f4d2368c4e6e5729d3c083a97ea9. The repository contains only its AES-256-GCM encrypted payload. The random decryption key is kept in Netlify's functions environment as TAAS_DOWNLOAD_KEY, never in Git or downloadable source archives. `.env.taas-download` is ignored and must stay private. No unencrypted EPUB is placed in public/, dist/, preview/ or the public repository.

Netlify function responses use no-store headers and check the server time on every request. The landing page also checks the offer-status endpoint to remove its download button after expiry. The server cutoff remains authoritative if scripts are disabled or a cached page still displays the button. Copies readers have already downloaded cannot be recalled.

## Deployment

Use Netlify continuous deployment from this GitHub source or the official Netlify CLI with functions included. A static ZIP/Netlify Drop upload alone does not deploy the function and must not be used for this release. Keep the current Netlify site; do not create a new site or change DNS. Preserve the runtime key for subsequent deploys. To replace the approved EPUB, run `node scripts/prepare-taas-download.mjs /absolute/path/to/approved.epub`, import the newly generated key into Netlify functions scope, and deploy the matching encrypted payload.

Run `node scripts/tests/taas-download.mjs`, build, and site checks. Verify a public unauthenticated GET has EPUB MIME type, attachment filename, no-store, and the exact source SHA-256. Test the cutoff at one millisecond before, exactly at, and after expiry. Neither static inspection nor a local test proves live deployment; record live results separately.
