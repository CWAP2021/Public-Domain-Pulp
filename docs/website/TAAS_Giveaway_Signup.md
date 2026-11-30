# TAAS dedicated email signup — November 30, 2026

## Placement and provider

- Homepage: https://publicdomainpulp.net/#taas-home-signup (beneath the Sundays with Samara novella art).
- Landing page: https://publicdomainpulp.net/books/theres-always-another-ship/#taas-book-signup.
- Dedicated site form: GiveawaySignup.astro; POST /api/giveaways/taas/signup.
- EmailOctopus list ID: fe6c4908-ca17-11f1-8c09-3783faf29a95 (the account's existing contact list).
- Existing trigger tag: TAAS-free-EPUB.
- Existing automation: There’s Always Another Ship — Free Novella, 420e874a-e514-11f1-a010-351edb435c95. Activated with publisher authorization. No trigger, template or delivery step was replaced or duplicated.
- Existing delivery: TAAS Free EPUB Delivery; original direct EPUB URL retained.

Starter supports only one provider-hosted form. The general newsletter form Marie (fdf47ef2-d4bf-11f1-8030-d90c823c872d) remains unchanged and is not assigned the giveaway tag. This dedicated site form uses a server-side API connection rather than modifying Marie or requiring an upgrade.

## Consent, privacy and behavior

The form explicitly requests consent for the emailed novella and Public Domain Pulp news, with unsubscribe and privacy information. New-contact status is omitted from API creation, preserving the list's existing default confirmation/double-opt-in policy. A separate tag-only update triggers the original tag-added workflow for new contacts. Existing subscribers receive the tag without changes to their other tags, fields or status. Already-unsubscribed contacts are not silently resubscribed; they must use an appropriate re-confirmation route or contact the publisher. Repeated requests do not remove/re-add the tag or deliberately duplicate delivery.

Only this form's submitted address is sent to the fixed list and fixed tag. No arbitrary list/tag parameters are accepted. Responses do not reveal whether an address exists or disclose subscriber records. Names are not collected. Emails, API responses and credentials are not logged. Error responses are generic. The endpoint enforces consent, input limits, same-site Origin, a honeypot, a 5-per-minute IP/domain Netlify rate limit, and the existing giveaway expiration (January 1 midnight Paris).

A separate API key named PDP website giveaway signup is masked in Netlify as EMAILOCTOPUS_GIVEAWAY_API_KEY, production context only. The free Netlify plan locks scope selection: masked secrets are available to Builds, Functions and Runtime, but not post-processing. No value was put in source, Git, static output or local files; no value is set for preview/branch/local contexts. Existing Story Origin API key and other environment variables were preserved.

## Verification

Production deployment: 6b0ccdbc968ea6903741488e, existing Netlify project b2fdc499-13b3-4a42-96de-b61590103f8a.

- Local tests passed for consent validation, foreign-origin rejection, expiration, honeypot, list-default status, new-contact creation then tag assignment, existing-contact updates, and no silent resubscription.
- Site checks passed: 33 pages, 1186 local references, 92 images, 33 JSON-LD blocks.
- Desktop at 1440px: covers retained matching top coordinates and 300px width; form appears under TAAS art.
- Mobile at 390px: document width exactly 390px, no horizontal overflow, email field, checkbox, button and status fit. Temporary viewport override was reset.
- Publisher-authorized test address submitted through the live landing-page form, yielding success. EmailOctopus Journey history showed that exact test contact Completed; the same automation reported one email Sent, zero bounces at inspection. This verifies provider dispatch, not inbox placement or opening.
- Existing email attachment URL checked against approved EPUB SHA-256 51b4804c018e2a872d1fe7ab950122ff9eb0446ea550b66a035e821ff9614399. No EPUB or email template changes.

Future AGMK giveaway must use its own fixed form/tag and delivery automation. This release does not send AGMK or apply its tag. No broadcast was sent to the existing list.
