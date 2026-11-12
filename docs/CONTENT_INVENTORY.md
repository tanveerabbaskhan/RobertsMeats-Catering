# Content inventory

The canonical inventory lives in `src/data/pages.ts` and contains exactly 47 candidate paths. Each record carries a publication status, indexability rule, evidence IDs, grounded copy, internal links, CTA, and approval requirements.

## Public launch set

The public launch set contains the homepage; About; Contact; Gallery; Reviews; Testimonials; FAQ; Quote; Accessibility; Catering Hub; Full-Service; Corporate; Wedding; BBQ; Private Events; On-Site Chef; Holiday; Catering Menu; Platters; and Specialty Meats. The Thank-You route exists as a noindex conversion destination and is excluded from the sitemap.

## Gated content

Conditional and draft records remain in typed planning data but are not generated, linked in navigation, or included in the sitemap. They cover unverified delivery/service-area details, event and holiday offers, product availability, food-truck operating details, retail and market claims, and legal pages awaiting review.

Run `npm run validate` to verify the 47-path count, uniqueness, and trailing slashes.
