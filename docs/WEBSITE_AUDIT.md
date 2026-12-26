# Website audit: elixirelectric.com

Audited 26 December 2026, before any implementation work.

## Method and coverage

- Every internal link was followed from the homepage until no new routes appeared. That gave 23 working pages.
- The search index for the domain was checked for unlinked pages, and links in page comments were read.
- For each page the HTML was read in full. Images were taken from the page's own network responses.
- Homepage figures come from the server's HTML. On screen they are animated counters, so a rendered page shows a different number each time it is read.

Limits:

- **HTTPS fails.** The site's TLS certificate has expired, so all pages were read over `http://`. Renewing it is a launch requirement.
- **Forms were not submitted**, to avoid sending test messages to the business. Their server-side behaviour is unknown.
- **Site search** posts to the same page. What it returns was not tested.

## Problems found on the original site

| # | Problem | Handling in the rebuild |
|---|---|---|
| 1 | TLS certificate expired | Owner to fix at hosting |
| 2 | Three categories (Changeover, DP_C32A_With_Enclouser, Modular MCB) share the slug `url-key`, which shows no products | Each has its own page with the matching products |
| 3 | All seven tiles on the Categories page link to `category-details.php`, a 404. Hidden cart links go to `shop-cart.html`, also a 404 | Tiles link to real category pages. Cart links dropped |
| 4 | Price List, Privacy Policy and Terms pages have a heading and no content | Pages kept, stating plainly that the text is not yet published |
| 5 | Google map embed is broken by malformed HTML | Embed address recovered and used |
| 6 | "Play Now" video: YouTube reports the account was terminated | Removed. Heading kept |
| 7 | Twitter and LinkedIn icons go to those sites' homepages, not a company profile | Not shown. Add real addresses in `src/data/company.ts` |
| 8 | Five of the eight product pages show no photograph | All eight have photographs |
| 9 | Phone, email and Support links go nowhere | Phone and email are live links. Support is replaced by call, WhatsApp and enquiry |
| 10 | `robots.txt` and `sitemap.xml` return the 404 page with status 200 | Both generated |
| 11 | No meta descriptions. All product pages share the title "Product Details" | Unique titles and descriptions |
| 12 | A full-screen preloader covers every page | Removed |
| 13 | `/product/`, `/product/index.php`, `/category/categories.php` and similar show empty templates and are indexed by Google | Redirected |

## Content conflicts for the owner to resolve

Original values were kept in each case.

1. The homepage counters say **3 categories and 12 products**. The catalogue has 7 categories and 8 products.
2. About Us lists **RCCBs as "Developing in Pipe Line"**, but two RCCBs are in the catalogue.
3. **63A Automatic Four Pole RCCB**: its listing photograph is marked 40A, and its detail photograph is a two pole unit marked 63A.
4. **Vsafe Four Pole MCB**: the description says "Double Pole".
5. **MCB Modular Double Pole, MCB Single Modular Pole and Double Pole Enclosure With MCB** share one description, about an MCB Changeover Switch.
6. The **63A RCCB is filed under Double Pole Enclosure With MCB**.
7. The Double Pole Enclosure product used a photograph of a bare MCB. The company's enclosure photograph existed only on the category tile.
8. "MMCBs" on About Us may mean MCCBs. It was left as written.
9. The distributor form asks applicants to choose from Electronics, Brass / Other Metal Parts, Powder and Packaging. These read like supplier categories.
10. The product photographs show ISI marks and licence numbers. The site makes no certification claim in text, so the rebuild makes none.

## Page by page

Every page carries the shared header, contact strip and footer described in `CONTENT_INVENTORY.md`.

| Original URL | Title | Sections | Interactive elements | New route |
|---|---|---|---|---|
| `/`, `/index.php`, `/index.html` | Elixir Engg. & Electricals Industries | Four-slide hero, Our Categories carousel, enquiry banner, Our Products (8), counters and video | Slider, carousel, video link, Get Enquiry | `/` |
| `/about-us` | About us \| Elixir | Company profile, Quality policy, Product manufacturing unit, Core competence and business areas, Features | None | `/about` |
| `/categories.php` | Categories | Seven category tiles | Tile links (all 404) | `/categories` |
| `/category/url-key` | Category | No products | Enquiry popup | `/categories` |
| `/category/double-pole-enlosure-with-mcb` | Category | 63A RCCB, Double Pole Enclosure | Enquiry popup | `/categories/double-pole-enclosure-with-mcb` |
| `/category/electrical-circuit-breaker` | Category | RCCB, Vsafe Four Pole MCB | Enquiry popup | `/categories/electrical-circuit-breaker` |
| `/category/isolator-2p` | Category | Isolator Four Pole | Enquiry popup | `/categories/isolator` |
| `/category/mcb-changeover-switch` | Category | Electric MCB Changeover, MCB Modular Double Pole, MCB Single Modular Pole | Enquiry popup | `/categories/mcb-changeover-switch` |
| `/product.php` | All Product | Eight products | Product links | `/products` |
| `/product/electric-mcb-changeover` | Product Details | Photograph, description | Gallery, enquiry popup, Description tab | `/products/electric-mcb-changeover` |
| `/product/63a-automaticfour-pole-rccb` | Product Details | Photograph, description | As above | `/products/63a-automatic-four-pole-rccb` |
| `/product/residual-current-circuit-breaker--rccb-` | Product Details | Description, no photograph | As above | `/products/residual-current-circuit-breaker-rccb` |
| `/product/vsafe-double-pole-miniature-circuit-breaker` | Product Details | Photograph, description | As above | `/products/vsafe-four-pole-miniature-circuit-breaker` |
| `/product/mcb-changeover-switch` | Product Details | Description, no photograph | As above | `/products/mcb-modular-double-pole` |
| `/product/double-pole-enlosure-with-mcb` | Product Details | Description, no photograph | As above | `/products/double-pole-enclosure-with-mcb` |
| `/product/mcbsinglrpole` | Product Details | Description, no photograph | As above | `/products/mcb-single-modular-pole` |
| `/product/isolatorfourpole` | Product Details | Title repeated as description, no photograph | As above | `/products/isolator-four-pole` |
| `/price-list` | Price List \| Elixir | Heading only | None | `/price-list` |
| `/distributor.php` | Join Us | Join Us form | Form with file upload | `/distributorship` |
| `/contact-us.php` | Contact Us | Address, email, phone, message form, broken map | Form | `/contact` |
| `/privacy-policy` | Privacy Policy \| Elixir | Heading only | None | `/privacy-policy` |
| `/terms-and-conditions` | Terms & Conditions \| Elixir | Heading only | None | `/terms-and-conditions` |
| `/category-details.php`, `/shop-cart.html`, any unknown address | 404 | "404 Page Not Found" | None | 404 page |
