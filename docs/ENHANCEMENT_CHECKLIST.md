# Visual and motion enhancement checklist

Written after running the previous build and viewing every route at 1440 px and 390 px.

## What the audit found

| Area | Finding |
| --- | --- |
| All inner pages | Same flat grey title band, same scale, nothing in it |
| Home | Sections share one two-column grid; only the hero shows a product at size |
| Categories | Seven identical thin rows; product images at 80 px |
| Catalogue | Uniform small cells; filtering swaps content instantly; hover moves the image 6 px |
| Product page | Gallery swaps instantly, no enlarged view; right column ends early and leaves a gap |
| About | Long run of text blocks and ruled lists; the figures sit in one small table |
| Contact, price list, distributorship | Plain form beside plain text |
| Motion | One keyframe (hero devices) and a few colour transitions. No page transitions, reveals, menu or dialog motion |
| Mobile | Sound layout, but eight stacked products make a very long homepage |

## Direction

The visual language is the **single-line diagram**, the drawing used to specify switchgear, together with the
DIN rail already on the site. Contacts close when something is chosen, conductors draw themselves, devices clip
on to the rail, figures roll like a meter. Nothing decorative that is not from this world.

## Checklist

- [x] Motion tokens, reveal system, meter numbers, split headings, switch symbols
- [x] Page transitions, shared product image between catalogue and product page
- [x] Header: underline, menu reveal with product preview, drawer motion, reading progress
- [x] Hero: full-height stage with range name behind the devices, switching animation, pointer depth
- [x] Home: company, OEM diagram, assembly line capacity section, category stage, product rail, milestones, enquiry
- [x] Page headers: a different composition for each page
- [x] Catalogue: large stages, contact-closing cards, animated filtering, varied grid
- [x] Product page: split layout, animated gallery, lightbox, specification reveal, related products
- [x] Categories page: large alternating bands
- [x] About: narrative with sticky manufacturing chapters, quality statement, annotated features
- [x] Contact, distributorship, price list: own compositions; price list products become selectable
- [x] Forms: validation feedback, sending and result states, dialog entrance and exit
- [x] Back-to-top control
- [x] Reduced motion, no-JavaScript, print, touch
- [x] Tests, performance, `docs/MOTION_DESIGN_QA.md`
