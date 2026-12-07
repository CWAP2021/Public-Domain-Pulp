# Netlify cost control

Reviewed December 7, 2026. Netlify's published credit-based rates: 15 credits per successful production deployment; preview deployments have no deployment charge, but preview traffic/compute can still consume credits. Bandwidth is 20 credits/GB; requests are 2 credits/10,000; compute 10 credits/GB-hour; Netlify AI inference 180 credits/USD of model usage. Confirm actual account plan and billing cycle in Usage & billing.

Batch related edits and verify locally before one production release. Routine editing runs in Codex locally, not Netlify Agent Runners. Reading download counts requires no deployment. Existing site is static; only the EPUB and signup use functions. Preserve EPUB no-store behavior for accurate request counting and expiry enforcement.

A long browser cache rule for Astro's content-hashed /_astro/ assets is staged for the next planned release. Do not spend a production deployment just to publish this small optimization. Unversioned artwork and HTML are deliberately not given immutable caching.

No plan, payment setting, auto recharge setting, or production feature was changed during this audit.
