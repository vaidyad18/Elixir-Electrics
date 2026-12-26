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

## Second edition: the single-line diagram

This section takes precedence over anything above that it contradicts.

- **Symbols.** `SwitchSymbol` draws the circuit breaker, isolator, residual current device and changeover as they appear
  on a wiring diagram. An open contact means "not chosen" or "not connected"; a closed one means "chosen" or "sent".
- **Grounds.** Ink, lime, panel grey and white alternate at full width. Lime is used as a whole surface, not as an accent line.
- **Scale.** Only the hero range name is set at window width. Homepage headings use `home-title` (at most 2.125 rem) and each homepage section fits one laptop screen below the header, which the browser suite checks, headings between 1.6 and 5 rem. `display-xl`, `display-lg`,
- **Screens.** Supported from 280 px to 3840 px wide. Above 1920 px the root font size grows with the window, so everything set in rem grows too.
  `figure-xl`, `figure-lg` and `phone-xl` hold those sizes.
- **Module hairlines.** `modules` repeats one vertical line per pole width behind devices.
- **Motion.** Tokens, patterns and rules are in `MOTION_DESIGN_QA.md`.
- Compositions are in `src/styles/sections.css`, motion in `src/styles/motion.css`.
