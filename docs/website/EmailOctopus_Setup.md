# Direct email signup — October 31, 2026

The publisher supplied form fdf47ef2-d4bf-11f1-8030-d90c823c872d at eomail5.com. The site uses that exact public embed, without an API key or any imported subscribers. Substack remains a separate reader choice. Prior instructions to keep the mailing list exclusively on Substack are superseded by the publisher's October 31 request.

## Implementation

The EmailSignup component is used by the homepage and shared newsletter sections, including Community, books, Journal, About and author pages. The footer links directly to Community's signup section. The actual embed runs on the separate /email-signup/ page, framed in each location to isolate provider-generated field IDs and scripts when a page has multiple forms. That page is deliberately noindex and excluded from the sitemap. Each frame has a descriptive title and a separate-tab alternative; no site-generated success message pretends the provider accepted a submission.

Form content, colors, requested fields, confirmation messages, subscriber destination, double opt-in and bot protection are controlled in EmailOctopus. They were not changed through this integration. Public form identifiers are stored in content/settings/site.json. No API credentials belong in source code. Signup information goes directly to EmailOctopus. No submissions were made, and no account settings or sending permissions were changed.

## Publisher checks after uploading the updated ZIP

1. Open the actual HTTPS site; check the homepage and Community form on desktop and phone. The local-file preview may be restricted by browser/provider rules and is not an end-to-end signup test.
2. Enter your own consenting test email in the EmailOctopus form. Check its response and confirm the address appears in EmailOctopus Contacts. If confirmation is enabled, complete it and check contact status. Test the other signup location for consistent behavior.
3. In EmailOctopus, confirm the correct audience, the requested fields and the desired opt-in settings. Test unsubscribe when the first test campaign is available.
4. Verify your sending domain before sending campaigns. Add only the exact DNS records EmailOctopus supplies at the authoritative DNS provider, currently Netlify. Preserve the existing Namecheap Private Email MX and DKIM records. If a new SPF instruction is supplied, review the existing SPF and provider instructions rather than adding a second SPF record blindly.
5. Update privacy copy if extra fields, bot protection, tracking or sending services are enabled. No campaign tracking changes were made here.

All generated-site checks passed (31 pages). Provider rendering, subscription delivery, confirmation, bot protection and sending-domain verification remain untested. The integration is packaged locally, not deployed by this task.
