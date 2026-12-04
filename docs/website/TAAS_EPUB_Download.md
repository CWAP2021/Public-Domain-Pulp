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

## Deployment verification — November 30, 2026 (Paris)

Published to the existing Netlify site b2fdc499-13b3-4a42-96de-b61590103f8a, production deploy 6b0cb9c8c13d2994899c6994, from GitHub source commit 0acd01c (master). No repository build connection existed; source was pushed to the established GitHub repository, then the official Netlify CLI deployed the matching static build and function to the existing project. Future publishing must include functions.

Unauthenticated HTTPS download returned HTTP 200, application/epub+zip, Content-Disposition attachment and no-store headers. Downloaded bytes matched the source SHA-256 and passed ZIP/mimetype checks. Landing page and offer-status endpoint were live; expiry returned 2026-12-31T23:00:00.000Z (January 1 midnight Paris). The existing EmailOctopus form script ID was verified unchanged. Local cutoff tests passed before, exactly at and after expiry, including direct handler access. Draft Netlify deploy URLs required the account login; public production downloads did not. No live post-expiry test is possible before the cutoff; the server logic was tested with injected boundary times.

## Publisher replacement — November 30, 2026

Publisher supplied the definitive EPUB from Dropbox/SECOND EDITIONS/FRONT MATTER BACK MATTER/Theres_Always_Another_Ship.epub. Valid EPUB ZIP, correct title/author, 13 spine entries, 918,704 bytes. SHA-256: 51b4804c018e2a872d1fe7ab950122ff9eb0446ea550b66a035e821ff9614399. Re-encrypted with the existing private runtime key, preserving the URL and cutoff. Earlier verification above describes the superseded file.

## Promotional copy replacement — December 4, 2026

Publisher supplied Downloads/Theres_Always_Another_Ship_Promo_NOT_FOR_RESALE.epub. Title: There’s Always Another Ship (Promotional Copy), author Samara Bellingham. Valid EPUB ZIP, 918,766 bytes; SHA-256 47aa949f5646de9867fc45547f1d13cff387b77b68f828ed4ea5a725abe2a05e. Re-encrypted with existing private key. Download URL, expiry, signup function and EmailOctopus automation/template remain unchanged.

## Download counter — December 4, 2026

The production download function records one immutable event for each successful GET of the EPUB in the site-wide Netlify Blobs store `epub-downloads`, grouped as `taas/YYYY-MM-DD/UUID` (Paris dates). Concurrent requests cannot overwrite one another. HEAD, offer-status checks, expired requests and errors are excluded. No IP addresses, email addresses, cookies or user agents are stored. Repeat requests and bots count; this measures served responses, not confirmed completed reading or unique people. A storage outage is logged generically and does not block delivery. Earlier downloads cannot be reconstructed by this counter.

View records in the signed-in Netlify project's Blobs panel, or run with the authenticated Netlify CLI:

```
netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs
```

The counter persists across deployments. No public reporting endpoint or subscriber data is exposed. The existing download URL, EPUB, expiry and email automation remain unchanged.

Deployment verification: production deploy `6b13446c3e6ad424ee4f9b3b`. Two simultaneous unauthenticated GET downloads returned the approved promotional EPUB SHA-256 `47aa949f5646de9867fc45547f1d13cff387b77b68f828ed4ea5a725abe2a05e`; the persisted total increased from 8 to 10 during that check. Other live requests were also recorded after deployment, so totals include live traffic and verification downloads. Local tests explicitly exclude HEAD/status/error/expired responses and preserve 20 simultaneous events. Full site build and 33-page link/content checks passed.
