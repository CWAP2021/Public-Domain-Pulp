# Multilingual SEO — local batch

Not published. Retain all other approved but unpublished Calder City band, preorder and excerpt changes.

- English/French/Spanish language detection and self canonical URLs.
- Shared actual-route language groups for the three homepages and TAAS, AGMK and FFDB book pages; reciprocal/self-referencing en, fr, es and x-default in both HTML and XML sitemap.
- Language switcher uses these same route groups; other pages link to each language’s homepage without falsely declaring equivalent translated pages.
- Language-specific title/description and social metadata. Supplied edition artwork used for Spanish AGMK and French TAAS; revised FFDB cover used for all homepages. French/Spanish FFDB cover remains explicitly the English-edition artwork pending translated covers.
- Publisher/WebSite/WebPage or ItemPage graph, truthful Book entities with language and translationOfWork, and book breadcrumbs. Existing supplied book attributes retained. No fabricated Offer, rating or review data.
- Sitemap uses unique real public paths, with language relationships. No made-up lastmod timestamps. API/admin paths excluded from crawl discovery; existing no-store/noindex download endpoint behavior unchanged.
- 404 noindex handling normalized. Email signup iframe left unchanged and noindex,nofollow.
- Existing site tests now also run scripts/tests/multilingual-seo.mjs, checking self canonicals, page language, main Book entity relationships, reciprocal alternate links, existing alternate targets and unique sitemap URLs. General checks cover references, image dimensions, titles and JSON syntax.

Primary references consulted:
https://developers.google.com/search/docs/specialty/international/localized-versions
https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

After publisher authorizes deployment: verify the rendered metadata on production, then check Search Console after recrawling. No search ranking, indexing date or rich-result appearance is guaranteed. This batch has not submitted URLs, sent newsletters, changed integrations or deployed.
