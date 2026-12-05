# Task board

Update this table when a task status changes (one-line edit per task; only touch your own row).

| # | Task | Status | Owner | Depends on |
|---|---|---|---|---|
| 000 | [Foundation: theme, scaffold, task board](000-foundation.md) | done | foundation-agent | none |
| 001 | [Hero (desktop and mobile) plus primary CTA](001-hero.md) | done | hero-media-agent | 000 |
| 002 | [Selected work block and /work/[slug] case template](002-selected-work-and-case.md) | done | work-agent | 000 |
| 003 | [Services section with deep links](003-services.md) | done | services-people-agent | 000 |
| 004 | [Process and people block](004-process-and-people.md) | done | services-people-agent | 000 |
| 005 | [Enquiry form with API route](005-enquiry-form-api.md) | done | forms-analytics-agent | 000 |
| 006 | [SEO, metadata, sitemap, robots, preview noindex](006-seo-metadata.md) | done | seo-assets-agent | 000 |
| 007 | [Asset manifest and asset request message](007-asset-manifest.md) | done | seo-assets-agent | 000 |
| 008 | [Analytics event stubs (disabled until confirmed)](008-analytics-stubs.md) | done | forms-analytics-agent | 000 |
| 009 | [Placeholder media components](009-placeholder-media.md) | done | hero-media-agent | 000 |
| 010 | [Accessibility and QA pass](010-accessibility-qa.md) | in-progress | qa-integration-agent | 001, 002, 003, 004, 005 |
| 011 | [Performance pass](011-performance.md) | in-progress | qa-integration-agent | 001, 002, 003, 004, 005, 009 |
| 012 | [Foundation v2: tokens, dark theme, brand mark, header, footer, primitives](012-foundation-v2.md) | done | foundation-v2-agent | 000 |
| 013 | [Hero v2 and sample-data demo screens](013-hero-demo-screens.md) | in-progress | hero-demo-agent | 012 |
| 014 | [Work showcase and services cards](014-work-services-cards.md) | review | work-services-agent | 012 |
| 015 | [Process timeline, scope estimator, FAQ section](015-process-estimator-faq.md) | done | process-estimator-faq-agent | 012 |
| 016 | [Enquiry v2 (multi-step)](016-enquiry-v2.md) | review | enquiry-v2-agent | 012 |
| 017 | [Extra pages (services, process, about, faq, engagement, legal, 404, error)](017-extra-pages.md) | review | extra-pages-agent | 012, 015 |
| 018 | [SEO, OG images, JSON-LD, consent, analytics gating](018-seo-og-consent-analytics.md) | review | seo-consent-agent | 012, 013-017 |
| 019 | [Visual polish and temporary stock media](019-visual-polish.md) | review | visual-polish-agent | 012-017 |
