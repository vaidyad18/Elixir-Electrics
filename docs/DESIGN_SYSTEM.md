# Design notes

**Idea.** The products are DIN rail devices, so the site mounts them on one. The hero, product rows and gallery share a rail, and in each row the devices keep one scale, so pole widths can be compared by eye. Panel-mounted and enclosed products have no rail behind them.

**Colour.** Taken from the logo and the product. The original site's orange came from its stock theme and is not a brand colour. The brief's suggested blue was set aside because the logo is green and graphite.

| Token | Value | Use |
|---|---|---|
| `ink` | `#293133` | Text, footer (RAL 7016, anthracite) |
| `panel` | `#e2e5e0` | Product backgrounds (after RAL 7035, switchboard grey) |
| `lime` | `#97c11f` | Logo green. Main actions and active states only |
| `green` | `#2c6413` | Links and focus. The dark green printed on each unit |
| `steel`, `line`, `paper` | | Secondary text, rules, nameplates |

**Type.** One family, Archivo, at three widths: wide for headings, normal for text, narrow for ratings and figures.

**Nameplate.** Facility figures and unit markings use a ruled table modelled on an equipment rating plate.

**Motion.** Devices drop onto the rail when the visitor changes range. Nothing moves on its own, and reduced-motion settings are respected.

Tokens are defined in `src/styles/index.css`.
