# QA report

26 December 2026, on the production build.

## Implemented

24 pages plus a 404 page: home, about, products, 8 product pages, categories, 7 category pages, price list, distributorship, contact, privacy policy, terms.

Features: four-range hero, products menu, search, category filter, product galleries, product enquiry dialog with the product filled in, quick enquiry, contact, distributorship and price request forms, call, email and WhatsApp links, map, mobile menu and action bar, redirects, sitemap, robots.txt, structured data.

## Tests

| Check | Result |
|---|---|
| Type check, lint, production build | Pass |
| Unit and form tests (`npm test`) | 17 pass |
| Browser checks (`npm run test:e2e`) | All pass |
| Redirects, clean addresses, 404 and caching on Apache | Pass, all 27 redirects |
| Lighthouse, mobile, local server | Home and product page: 100 in Performance, Accessibility, Best Practices and SEO. Contact: 96 Accessibility, 100 in the rest |

The browser checks cover, on every page: status, one heading and one title, images, internal links, structured data and an axe accessibility scan. They also cover navigation, keyboard use, search, all filters, hero ranges, all eight product enquiries, form submission to an endpoint including failure and retry, and overflow at 1920, 1440, 1280, 1024, 820, 390 and 320 px.

Lighthouse was run locally. Scores on the live host will vary.

## Issues found and fixed

- A category and a product shared one page title
- At narrow widths the four hero devices did not fit at one scale. The overflow check missed it, so it now covers images too
- Footer link contrast was too low
- Contact bar sat outside a page landmark, and some link labels did not match their visible text
- Mobile header repeated the enquiry button

## Known and accepted

- Contact scores 96 for accessibility because the fixed mobile action bar covers part of one link at the first scroll position. The link is clear once the page is scrolled.
- Product photographs are 500 px, so they look slightly soft at the largest size on high-density screens.

## Not tested

- The Google map: the test environment cannot reach Google. The embed address was recovered from the original page. Check it after deployment.
- Whether the Facebook page is still active
- Delivery of a real enquiry, which needs the endpoint below
- Safari and Firefox. Testing used Chromium only

## Needed from the company

1. **Form endpoint.** Until one is set, forms hand over to WhatsApp or email. See README.md.
2. **HTTPS certificate** for elixirelectric.com. The current one has expired.
3. **Privacy policy and terms text.** The original pages were empty.
4. **Price list**, if it should be published.
5. **Decisions on the content conflicts** in `WEBSITE_AUDIT.md`.
6. **Optional:** factory photographs, larger product images, Twitter and LinkedIn addresses.

## Original content that could not be recovered

- The "Play Now" video. YouTube has terminated the account that held it.
- Product specifications. The original publishes none.
- What the site search and forms do on the server. Forms were not submitted, to avoid sending test messages.
