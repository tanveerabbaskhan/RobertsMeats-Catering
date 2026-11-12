# SEO and accessibility implementation audit

- One H1, unique title/description and canonical URL per generated page.
- Organization schema uses a stable root identifier. LocalBusiness, opening hours, aggregate ratings and product offers are withheld until facts support them.
- Core catering pages include Service schema and visible hierarchical breadcrumbs include BreadcrumbList data.
- Exactly 47 candidate paths are modeled; only approved routes are generated. Conditional and draft routes produce no thin public pages.
- Thank-You is noindex, removed from the sitemap, disallowed in robots.txt and protected by a short-lived HTTP-only cookie set only after confirmed webhook delivery.
- Historical reviews and promotions retain source/age context. No stale prices or invented star markup.
- Semantic header, main, footer, skip link, visible form labels, associated native validation, live error status, keyboard menu handling and reduced-motion support are included.
- Responsive layouts target 360, 390, 768, 1024 and 1440 pixels without fixed-width page content.

Remaining prelaunch checks: Lighthouse/axe against the deployed build, screen-reader smoke test, owner photo approvals, legal review, webhook delivery test, current operating fact approval, and final live-link crawl.
