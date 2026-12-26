# Route mapping

The redirect list is defined once, in `src/routes/legacy.json`. The build writes it to `dist/.htaccess` (Apache) and `dist/_redirects` (Netlify, Cloudflare Pages). `vercel.json` holds the same list for Vercel, and a test keeps it in step.

| Original | New |
|---|---|
| `/index.php`, `/index.html` | `/` |
| `/about-us` | `/about` |
| `/categories.php`, `/category/url-key`, `/category/categories.php`, `/product/categories.php`, `/category-details.php` | `/categories` |
| `/category/double-pole-enlosure-with-mcb` | `/categories/double-pole-enclosure-with-mcb` |
| `/category/electrical-circuit-breaker` | `/categories/electrical-circuit-breaker` |
| `/category/isolator-2p` | `/categories/isolator` |
| `/category/mcb-changeover-switch` | `/categories/mcb-changeover-switch` |
| `/product.php`, `/product`, `/product/index.php`, `/product/index.html`, `/shop-cart.html` | `/products` |
| `/product/electric-mcb-changeover` | `/products/electric-mcb-changeover` |
| `/product/63a-automaticfour-pole-rccb` | `/products/63a-automatic-four-pole-rccb` |
| `/product/residual-current-circuit-breaker--rccb-` | `/products/residual-current-circuit-breaker-rccb` |
| `/product/vsafe-double-pole-miniature-circuit-breaker` | `/products/vsafe-four-pole-miniature-circuit-breaker` |
| `/product/mcb-changeover-switch` | `/products/mcb-modular-double-pole` |
| `/product/double-pole-enlosure-with-mcb` | `/products/double-pole-enclosure-with-mcb` |
| `/product/mcbsinglrpole` | `/products/mcb-single-modular-pole` |
| `/product/isolatorfourpole` | `/products/isolator-four-pole` |
| `/distributor.php` | `/distributorship` |
| `/contact-us.php` | `/contact` |
| `/price-list`, `/privacy-policy`, `/terms-and-conditions` | Unchanged |

New pages with no original equivalent: `/categories/changeover`, `/categories/dp-c32a-with-enclosure` and `/categories/modular-mcb`. The original linked all three to one empty page.
