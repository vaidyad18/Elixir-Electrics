# Motion design and QA

## Approach

No animation library was added. React's `<ViewTransition>`, CSS keyframes and transitions, CSS scroll timelines and one shared
`IntersectionObserver` cover everything here. Only `transform`, `opacity` and `clip-path` move continuously; the few exceptions are
listed under Limits. There are no scroll listeners.

| Token | Value | Used for |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.16, 0.84, 0.3, 1)` | Anything arriving |
| `--ease-snap` | `cubic-bezier(0.34, 1.36, 0.5, 1)` | Contacts closing and devices clipping on: passes centre once, then settles |
| `--t-fast` / `--t-mid` / `--t-slow` | 180 / 340 / 760 ms | Feedback / state change / reveal |

## What moves, and why

| Where | Motion |
| --- | --- |
| Page change | Old page fades in 140 ms, new page rises. The header stays still. A product image travels from its card to the product page |
| Header | Underline draws from the left; menu unrolls and previews the device under the pointer; mobile drawer slides; a line shows reading progress |
| Home hero | Words rise from a mask; range name slides up; rail draws; devices clip on in turn. Changing range reverses, then repeats it. Name and devices shift by different amounts with a mouse |
| Switch symbols | Contact closes on hover, focus or selection: hero tabs, OEM diagram, product cards, category bands, filters |
| OEM diagram | Busbar draws, then each feeder drops from it |
| Capacity | Digits roll like a meter register; MCB poles travel along the rail as the page scrolls |
| Home categories | The stage changes device with the pointed or focused row |
| Product rail | Runs edge to edge. Native scrolling with snap points and a button on each side; the buttons wrap round at the ends |
| Homepage milestones | Three modules drop onto the DIN rail in turn, each closes its contact, its lime strip lights and the digits roll. Plays once; shown finished with reduced motion |
| Product cards | Lime rises behind the device, the device lifts, arrow travels, contact closes |
| Catalogue filter | Remaining products travel to their new place; others fade; new ones rise |
| Product page | Device stays in view while information scrolls (desktop); photographs clip on; ratings arrive row by row; enlarged view with arrow keys |
| Categories page | Alternating bands; device lifts and contact closes |
| About | Manufacturing chapters pin and cover one another; floor area is drawn as an outline with dimension lines; 50 marks of 10,000 make up 5.0 lakh poles; feature call-outs draw toward the device |
| Forms | A field is checked when left: tick or message. Moving bar while sending. Sent: the contact closes. Not sent yet: the contact stays open |
| Dialogs | Enter and leave with a short move and fade |
| Back to top | Appears after the first screen; its ring shows progress |

Left out on purpose: automatic slides, custom cursors, magnetic buttons, smooth-scroll hijacking, and floating decoration.

## Content

All original wording, products, figures and links are kept. New visuals use only existing photographs and published figures.
The symbols show the type of device, not the internal wiring of a V-Safe unit. The area outline has no side lengths because none are published.

## Safeguards

- **Reduced motion:** reveals are never set up, scroll-linked effects and pinned chapters are off, and state changes are immediate.
- **No JavaScript, search engines, print:** content is hidden only by script, and only when it is below the window. Nothing is hidden in the HTML.
- **Touch:** hover effects are limited to devices that hover. Parallax runs only on wide windows.
- **Small or short windows:** chapters pin only from 1024 px wide and 704 px tall, so no text can be cut off.
- **Older browsers:** without view transitions or scroll timelines, pages change at once and the finished state is shown.

## Test results

Production build, Chromium. Run with `npm test` and `npm run test:e2e`.

| Check | Result |
| --- | --- |
| Type check, lint, build | Pass |
| Unit and form tests | 17 of 17 |
| Browser suite: every route, links, forms, filters, menus, axe on every page, overflow at twelve sizes from 280 px to 3840 px | 2,518 checks, 0 failed |
| New: gallery and lightbox, price list picker, product rail | Pass |
| New: nothing stays hidden after scrolling 8 routes at 1440 and 390 px; layout shift under 0.05 on each | Pass |
| New: reduced motion runs no animation; nothing hidden without JavaScript | Pass |
| Scrolling Home and About with a 4x slower CPU | 16.7 ms median and 95th percentile, no long tasks |
| Lighthouse mobile, local | Performance 98 to 100, accessibility 100, best practices 100, SEO 100, on Home, About, Products, a product page and Contact |

### Found and fixed while testing

- A fast scroll could jump past an element without revealing it. The observer now covers everything above the window.
- Back to top stayed visible after a jump to the top. It also did not scroll: its target was the skip link, which took focus instead. Both controls are now clicked in the browser suite.
- The rail ran behind text on category bands.
- Catalogue filters wrapped over six rows on phones; they are now one swipeable row.

## Limits

- The homepage was viewed in Firefox 162 and WebKitGTK 2.52 (the engine family behind Safari); other pages, and Safari itself, were not. The Google map cannot load in the test environment.
- Button and field colours, underlines (`background-size`), and the mobile menu's accordion height are not transform-based. They are small and short.
- Product photographs are at most 500 px, so the enlarged view is softer than a high-resolution original would be.
