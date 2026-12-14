# AGMK giveaway — local launch preparation

Prepared December 8, 2026; publisher authorized one combined production release December 9. Publishing the landing page, excerpt, Episode Seven and date-gated backend now; the giveaway box stays off until December 15. The production AGMK secret remains a launch activation task.

## Approved file

Publisher supplied:
`/Users/kevinvaughn/Library/CloudStorage/Dropbox/SECOND EDITIONS/FRONT MATTER BACK MATTER/Tales_from_Calder_City_A_Good_Man_to_Know_ARC_2026-12-03.epub`

4,329,142 bytes. SHA-256: `3c30391b34b16c37fb6c1d9a8bf40d934a0e5ab9ca1a2d726f5fdfd9b0609661`.
EPUB ZIP, mimetype and metadata validated. Publisher's promotional/NOT FOR RESALE content is preserved verbatim. AES-256-GCM encrypted payload is prepared under `netlify/functions/download-agmk/payload.json`. Plain EPUB is never placed in public assets or Git.

## Prepared URLs (not live yet)

- Landing: `https://publicdomainpulp.net/books/a-good-man-to-know/`
- EPUB: `https://publicdomainpulp.net/downloads/a-good-man-to-know.epub`
- Availability: `/api/agmk-offer`

Server clock opens the download December 15, 2026, 00:00 Europe/Paris (`2026-12-14T23:00:00Z`). It returns 404 before opening, 410 from January 1, 2027, 00:00 Europe/Paris, and 503 if the payload/key is unavailable. HEAD returns no file body. All download and status responses prohibit caching. The page displays the download button only after the server reports ready and active.

The local book card and Wednesdays with Wes announcement link to the new landing page. No retailer URL, ISBN, paperback availability, EmailOctopus automation or AGMK delivery-email trigger has been invented. This preparation uses a direct EPUB download. An email-gated AGMK signup would require identifying its separate list/tag automation before wiring it; TAAS signup and all existing integrations remain unchanged.

## Counter and reports

Uses existing private Netlify Blobs store `epub-downloads`, with separate `agmk/YYYY-MM-DD/UUID` records (Paris dates). One event per successful GET/200 EPUB response; HEAD, status checks, prelaunch, expired and failed responses do not count. Concurrent requests use independent keys. No IP, email, user-agent or subscriber data is stored. Repeats and bots count; a response does not prove a unique reader or completed transfer. Storage failure logs a generic error without interrupting delivery. Existing TAAS code and records are untouched.

```
netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs agmk
netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs taas
netlify blobs:list epub-downloads --json | node scripts/report-epub-downloads.mjs all
```

## Local verification

- Launch and expiry boundary tests; missing readiness/key/payload behavior.
- 20 simultaneous simulated GET events remain separate; no live counter writes.
- HEAD, status endpoint, errors, bad methods and expired requests excluded.
- Decryption and simulated download match publisher's source byte-for-byte.
- Existing TAAS endpoint and counter regression tests pass.
- Full build: 34 pages. Site checks: 1,248 local references, 100 images, 34 JSON-LD blocks.
- Mixed TAAS/AGMK reporting tested with fixtures, no live API requests.

## Launch steps — await publisher's release instruction

1. Review the local preview. Resolve any desired AGMK email signup separately, if required.
2. Add the local ignored `.env.agmk-download` value to the existing Netlify site's **production secret environment**, name `AGMK_DOWNLOAD_KEY`. Do not print it, put it in Git, ZIP it, or change TAAS's key. This has not been done remotely.
3. Run local tests/build and review the complete batch (including staged asset caching).
4. Commit/push the approved batch, then one production CLI deployment including both functions. Do not deploy just to inspect counts.
5. Verify the live file against the approved hash after opening, check the AGMK event, and record each intentional test download. Verify prelaunch/status/HEAD exclusions without treating them as readers.

The private key exists only in ignored local `.env.agmk-download`; the GitHub mirror contains encrypted payload only. The package script reuses the AGMK key for future replacements and writes the payload atomically; it never changes TAAS or deploys anything.

## December 9 update

Episode Seven, “Like a Son,” verified against the public Substack feed (publication December 8). Added latest-episode CTA to the landing page and matching journal/serial records. Excerpt retained. `content/features/agmk-giveaway.json` explicitly sets `showBox: false`: the giveaway box is not rendered and its availability fetch does not run without the box. Enable this setting only for the authorized December 15 release. Download function skips counter-store initialization for HEAD/status/rejected responses. All changes remain local and unpushed.

## December 13 launch preparation

December 9 production release is complete; its giveaway box remains hidden. December 15 launch batch is prepared locally with `showBox: true`, date-specific bookshelf/serial calls to action and the existing landing-page excerpt. The server still rejects prelaunch downloads. A noscript download link is present, and availability errors are visible. Production `AGMK_DOWNLOAD_KEY` is still not set: add the ignored local key as a production secret before the launch deployment. Do not copy it to Git or print it. No push, deployment, remote setting change or live test download was made during this preparation. Direct download delivery is prepared; no new EmailOctopus automation or signup has been created.

## AGMK separate email signup preparation — December 13

Local forms now use `AgmkGiveawaySignup.astro` on the novella page and below Wednesdays with Wes artwork, posting to `/api/giveaways/agmk/signup`. Dedicated handler/library fixes the existing list `fe6c4908-ca17-11f1-8c09-3783faf29a95` and new intended tag `AGMK-free-EPUB`. It uses the existing private Netlify EmailOctopus key, preserves default confirmation policy, tags subscribed/pending contacts without status changes and never silently resubscribes unsubscribed contacts. Prelaunch returns 404; expired returns 410. TAAS code and welcome integrations are untouched. Mock provider tests passed.

IMPORTANT: EmailOctopus AGMK automation and delivery email are NOT yet created or verified. Browser reached a login page. Next: sign in, inspect existing workflows to avoid duplicates, create the AGMK tag if absent, create a separate tag-added automation with only an AGMK EPUB delivery email using the direct AGMK URL, retain normal confirmation flow, repeat disabled, and leave inactive until launch verification. Do not tag existing contacts or send a campaign. End-to-end test remains pending; authorized publisher test address is info@publicdomainpulp.net. No GitHub push or Netlify deployment performed.

## December 14 EmailOctopus setup

Signed-in Safari confirmed only TAAS existed before setup. Created **A Good Man to Know — Free Novella**, ID `88260f30-f7ea-11f1-9b3f-7f0461be6cab`, with repetition OFF and trigger **Tag AGMK-free-EPUB is added**. Added exactly one Send email step, ID `9527824a-f7ea-11f1-8fd1-19cf3505ecaa`. Workflow is NOT started; email step currently says **No email created**. It is not ready to deliver. No contacts were tagged and no campaign sent. TAAS unchanged.

Safari workflow canvas renders blank while accessibility lists saved nodes; opening Send email via accessibility exposes a combined Edit step menu but does not open a usable editor. Need user to open that Send email/Edit step control (or restore a working workflow view) before completing the email. Delivery email must link to `https://publicdomainpulp.net/downloads/a-good-man-to-know.epub`, preserve unsubscribe details, use existing verified sender, and explain December 31 cutoff. Then verify template, activate only this tag-specific workflow, configure production download key, deploy exactly once with the approved batch, and test using publisher's authorized address. Publisher authorized production publication today, but do not publish the incomplete delivery flow.

## December 14 production release authorization

Publisher confirmed delivery email **AGMK — Your free novella** is saved in automation `88260f30-f7ea-11f1-9b3f-7f0461be6cab`, trigger `AGMK-free-EPUB`, using the direct AGMK EPUB URL. Automation remains inactive. Production-only `AGMK_DOWNLOAD_KEY` has now been configured as a masked secret using the official authenticated Netlify CLI, with no credential in shell arguments, Git or output. The new separate homepage and landing-page email forms plus AGMK signup endpoint are approved for one combined deployment. Full build/site and AGMK/TAAS regression tests pass.

The full request-and-delivery test is pending December 15 opening and automation activation/test coordination. Before December 15 the live signup and EPUB endpoints must reject requests without contacting EmailOctopus or recording downloads. Do not claim provider delivery was tested while automation is inactive. Use info@publicdomainpulp.net for the authorized test once the schedule permits.
