# Elixir Engineering & Electrical Industries website

React, TypeScript, Vite, Tailwind CSS and React Router. Every page is prerendered to HTML at build time, so `dist/` can go on any static host.

## Commands

```bash
npm install
npm run dev        # development server
npm run build      # type check, build and prerender into dist/
npm run preview    # serve dist/ with redirects and a real 404, on port 4173
npm test           # unit and form tests
npm run test:e2e   # browser checks against dist/ (run the build first)
npm run lint
```

`test:e2e` uses an installed Chrome. Set `CHROMIUM_PATH` to use another Chromium.

## Connecting the forms

Forms work in two modes.

- **No endpoint (current state).** After validation the visitor is told the message is not sent yet, and gets WhatsApp and email buttons with everything filled in.
- **With an endpoint.** Set `VITE_ENQUIRY_ENDPOINT` (see `.env.example`) and rebuild. Forms then post straight to it.

The endpoint receives a `multipart/form-data` POST. Any 2xx response counts as received; anything else shows an error and keeps what was typed. If it is on another domain it must allow cross-origin requests from the site. A hosted form service that accepts this format will work.

| Field | Sent by |
|---|---|
| `form` (`quick`, `product`, `contact`, `distributor`), `subject_line`, `page` | All forms |
| `full_name`, `phone_no`, `email`, `message` | All forms |
| `product` | Product enquiry, price request |
| `subject` | Contact |
| `city`, `state`, `year_in_trade`, `category`, `brochure_img` (file) | Distributorship |

The endpoint must validate input again, limit file size and type, and filter spam. The site cannot do that for it.

## Editing content

| To change | Edit |
|---|---|
| Company details, figures, profile, features, social links | `src/data/company.ts` |
| Products, descriptions, hero ranges | `src/data/products.ts` |
| Categories | `src/data/categories.ts` |
| Product photographs and the ratings printed on them | `src/assets/products/`, `src/data/images.ts` |
| Page titles and descriptions | `src/lib/seo.ts` |
| Redirects from old addresses | `src/routes/legacy.json` and `vercel.json` |
| Privacy policy, terms | `src/pages/Legal.tsx`, then remove `noindex` in `src/lib/seo.ts` |

New products and categories get their page, sitemap entry and menu link automatically.

## Deploying

Upload the contents of `dist/`, including the hidden `.htaccess` file. Redirect rules are included for Apache (`.htaccess`), Netlify and Cloudflare Pages (`_redirects`) and Vercel (`vercel.json`). On another host, add the list in `docs/ROUTE_MAPPING.md`. Set `VITE_SITE_URL` if the domain changes.

## Documents

`docs/` holds the audit of the original site, the content, feature, asset and route inventories, the design notes and the QA report.
