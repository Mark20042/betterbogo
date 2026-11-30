# Bogo City Logo — Colour Palette

Palette sampled from `src/assets/bogo_city_logo.webp` (the official City of Bogo
seal, 300 × 300 px, RGBA with a transparent background outside the circle).

The shares are the proportion of opaque pixels each colour occupies in the
source file, so they double as a guide for which colour should dominate a
layout.

## Core colours

| Name        | Hex       | RGB           | Share  | Where it appears                        |
| ----------- | --------- | ------------- | ------ | --------------------------------------- |
| Seal Yellow | `#FEF62C` | 254, 246, 44  | 24.7 % | Outer ring behind "CITY OF BOGO · CEBU" |
| Seal White  | `#FAFCFC` | 250, 252, 252 | 16.7 % | Inner field and the ring's lettering    |
| Seal Red    | `#F01E22` | 240, 30, 34   | 10.0 % | Ring text, dot dividers                 |
| Leaf Green  | `#496930` | 73, 105, 48   | 9.5 %  | Mid-tones of the acacia tree            |
| Deep Fir    | `#23360F` | 35, 54, 15    | 9.3 %  | Tree shadows and outlines               |
| Field Green | `#829551` | 130, 149, 81  | 7.2 %  | Sunlit tree highlights                  |
| Seal Blue   | `#12578F` | 18, 87, 143   | 7.0 %  | Blue arcs, stars, "2007"                |
| Pale Gold   | `#E7E053` | 231, 224, 83  | 6.9 %  | Inner gold band and star ring           |
| Bark Brown  | `#852905` | 133, 41, 5    | 4.7 %  | Tree trunk and ribbon shadows           |
| Pale Mist   | `#A8BDAD` | 168, 189, 173 | 4.0 %  | Soft light on the canopy                |

## Working set

For UI work, these three carry the identity and are the ones to reach for:

- **Seal Yellow `#FEF62C`** — the seal's ground colour. Never as text on white,
  but it is a legitimate _surface_: stamped onto a band, a badge or a button it
  carries `ed-ink` type at 11.5:1.
- **Seal Red `#F01E22`** — its strongest accent; reserve it for emphasis, matching
  how `--color-ed-red` is used for urgency.
- **Seal Blue `#12578F`** — the most usable for links, rules and small marks.

## Typography

Two faces, two jobs. They are loaded once in `src/fonts.css` and exposed as
tokens, so a component never names a font file:

| Face               | Weights                 | Job                                                   |
| ------------------ | ----------------------- | ----------------------------------------------------- |
| **Manrope**        | 400, 500, 600, 700, 800 | Everything: headings, figures, body, interface, forms |
| **JetBrains Mono** | 400, 500                | Labels and metadata only — never a sentence           |

Manrope is the face BetterBaguio.org sets its portal in; using it puts this
portal in the same family as its sibling BetterGov projects. Display and body
share it, so type weight and size carry the hierarchy, not a second family.

```css
--font-display: 'Manrope', ui-sans-serif, sans-serif; /* titles */
--font-sans: Manrope … /* body */ --font-mono: 'JetBrains Mono', … /* labels */;
```

### Type sizes

Every value below is the one actually rendered by the components, so this table
is the reference for new copy rather than a set of suggestions.

| Element                                            | Face    | Size                       | Weight | Line height / tracking |
| -------------------------------------------------- | ------- | -------------------------- | ------ | ---------------------- |
| Hero title (`h1`, home)                            | Manrope | `clamp(36px, 6vw, 72px)`   | 700    | 1.02 / −0.02em         |
| Page title (`h1` on documents, categories, search) | Manrope | `clamp(32px, 5vw, 56px)`   | 700    | 1.05 / −0.02em         |
| Section title (`h2`)                               | Manrope | `clamp(26px, 3.5vw, 40px)` | 700    | 1.1 / −0.02em          |
| Sub-heading (`h3`)                                 | Manrope | 24px → 28px from `md`      | 600    | 1.25 / −0.01em         |
| `h4` / `h5` / `h6`                                 | Manrope | 20 / 18 / 16px             | 600    | snug                   |
| Section index figure (`01`)                        | Manrope | `clamp(32px, 4vw, 48px)`   | 700    | 1                      |
| Lede / section subheader                           | Manrope | 18px (16px below `md`)     | 400    | 1.625                  |
| Body copy                                          | Manrope | 16px                       | 400    | 1.625                  |
| Card title                                         | Manrope | 20px                       | 600    | snug                   |
| Card description                                   | Manrope | 15px                       | 400    | 1.625                  |
| Nav link (primary row)                             | Manrope | 16px                       | 600    | 1                      |
| Nav dropdown / mobile sub-item                     | Manrope | 14px                       | 400    | 1                      |
| Mono label / eyebrow                               | J. Mono | 11px                       | 500    | uppercase, 0.14em      |
| Utility strip text                                 | Manrope | 12px                       | 400    | 1                      |
| Utility strip label                                | J. Mono | 10px                       | 500    | uppercase, 0.14em      |
| Footer body / legal                                | Manrope | 14px / 13px                | 400    | 1.625                  |
| Footer column heading                              | J. Mono | 11px                       | 500    | uppercase, 0.14em      |
| Search field input                                 | Manrope | 20px (18px below `md`)     | 600    | 1                      |

Rule of thumb: **display sizes are clamped, body sizes are fixed.** A heading
never drops below 24px on a phone and never needs a media query; body copy is
always 16px so it stays readable at arm's length.

### Buttons and CTAs

There is exactly one button size in the system, and it is deliberately generous
— the target is 44px tall so it clears the touch minimum on a phone.

| Control                         | Face    | Size | Weight | Box                                                     |
| ------------------------------- | ------- | ---- | ------ | ------------------------------------------------------- |
| Primary CTA (navbar **Search**) | Inter   | 14px | 500    | 44px tall, 20px side padding, 10px icon gap, 1px border |
| Table toggle buttons            | Inter   | 14px | 500    | 12px × 8px padding                                      |
| Mobile menu rows                | Figtree | 16px | 600    | 12px vertical padding, full width                       |

Button colour is never yellow text on white. A CTA is either a **Seal Blue fill
with white type** (7.5:1) or, in Combination B, a **yellow fill with Deep Fir
type** (11.5:1).

## How the palette is applied in the interface

`src/index.css` holds the `--color-ed-*` tokens, and every component styles
itself from those tokens — so the palette below sets links, CTAs, titles and
subheaders in one place. Titles are rendered as Seal Blue pressed to ink rather
than black, so the type carries the seal's cast.

### Combination A — Seal Blue forward (default)

| Role                    | Token                  | Value     | Contrast on white       |
| ----------------------- | ---------------------- | --------- | ----------------------- |
| Titles, primary text    | `--color-ed-ink`       | `#0B3357` | 12.9:1                  |
| Subheaders, lede, body  | `--color-ed-ink-2`     | `#2C4A66` | 9.2:1                   |
| Mono labels, meta       | `--color-ed-ink-3`     | `#1E3A52` | 11.8:1                  |
| Links, CTAs, focus ring | `--color-ed-navy`      | `#12578F` | 7.5:1 (white on it 7.5) |
| Hero / masthead band    | `--color-ed-navy-2`    | `#0F4B7D` | white on it 9.0:1       |
| Text on a band          | `--color-ed-on-band`   | `#FFFFFF` | —                       |
| Footer band             | `--color-ed-navy-ink`  | `#0A3557` | white on it 12.7:1      |
| Link hover wash         | `--color-ed-navy-tint` | `#E7F0F8` | navy text 6.5:1         |
| Urgent notices, alerts  | `--color-ed-red`       | `#D21B22` | 5.4:1 (white on it 5.4) |
| Accent (hero eyebrow)   | `--color-ed-seal`      | `#FEF62C` | on band navy 7.9:1      |
| Page wash, table heads  | `--color-ed-paper-2`   | `#F2F7FB` | ink-2 on it 8.6:1       |
| Rules, dividers         | `--color-ed-rule`      | `#D6E2EE` | —                       |

### Combination B — Leaf Green forward (shipped)

Seal Yellow is the seal's largest area but only one part of it. The canopy is
what the eye lands on next, so this combination gives the ground to **Leaf
Green `#496930`**, the type to **Deep Fir `#23360F`**, the links to the same
green pressed a step darker, and leaves **Seal Yellow** as the spark laid on
top of the green — the two biggest areas of the artwork, stacked the way the
artwork stacks them: green behind, ring above.

It is a token swap only; no component knows which combination is running.
`index.html` turns it on with one attribute:

```html
<html lang="en" data-combination="leaf-green"></html>
```

Remove that attribute to return to Combination A. If you changed it and saw
nothing, that attribute is the reason — the tokens are inert until it is there.

| Role                   | Token                  | A `#`    | B `#`    | Contrast in B          |
| ---------------------- | ---------------------- | -------- | -------- | ---------------------- |
| Titles, primary text   | `--color-ed-ink`       | `0B3357` | `23360F` | on white 13.1:1        |
| Subheaders, lede, body | `--color-ed-ink-2`     | `2C4A66` | `3B4F26` | on white 9.0:1         |
| Mono labels, meta      | `--color-ed-ink-3`     | `1E3A52` | `2E421C` | on white 11.0:1        |
| Links, CTAs, focus     | `--color-ed-navy`      | `12578F` | `3E5F28` | on white 7.3:1         |
| Masthead band          | `--color-ed-navy-2`    | `0F4B7D` | `496930` | Seal White on it 6.1:1 |
| Text on a band         | `--color-ed-on-band`   | `FFFFFF` | `FAFCFC` | on the band 6.1:1      |
| Footer band            | `--color-ed-navy-ink`  | `0A3557` | `23360F` | white on it 13.1:1     |
| Link hover wash        | `--color-ed-navy-tint` | `E7F0F8` | `EAF1DF` | navy text 6.3:1        |
| Alerts, urgency        | `--color-ed-red`       | `D21B22` | `D21B22` | on white 5.4:1         |
| Accent (hero eyebrow)  | `--color-ed-seal`      | `FEF62C` | `FEF62C` | on the band 5.5:1      |
| Page wash, table heads | `--color-ed-paper-2`   | `F2F7FB` | `F1F5E9` | ink-2 on it 8.1:1      |
| Rules, dividers        | `--color-ed-rule`      | `D6E2EE` | `DCE3C6` | —                      |

Why each move is safe:

- **Green carries the ground.** Leaf Green `#496930` is the exact canopy colour
  from the artwork; under Seal White type it reads at 6.1:1, so the masthead can
  be the seal's green without becoming unreadable.
- **Yellow keeps the spark, on top of the green.** `#FEF62C` is 5.5:1 against
  that band — the same yellow-on-green relationship as the tree against the
  ring. It stays the eyebrow, the highlight and the button fill (ink on yellow
  11.5:1); it never becomes body text on paper.
- **Links are the green, pressed.** `#3E5F28` clears AA on white at 7.3:1 and
  6.3:1 on the hover wash, so a link, a CTA fill and an icon all match the band
  without disappearing into it.
- **Type is the trunk, not black.** Deep Fir `#23360F` at 13.1:1 keeps headings
  crisp and gives the page the seal's own cast; the footer closes in the same
  value, so the green band above it reads as a headline rather than a slab.
- **White is the seal's white.** Seal White `#FAFCFC` instead of pure white
  keeps the light surfaces from looking bleached next to the green.

### Notes that apply to both

Seal Yellow is never used for text on white (1.1:1) and never for an
interactive element on paper — always paired with `ed-ink` text (11.3:1).
Seal Red is pressed from the artwork's `#F01E22` (4.3:1 on white, just under
AA) to `#D21B22` so alerts and badges stay legible.

The tree greens (`Leaf Green`, `Deep Fir`, `Field Green`, `Pale Mist`) and
`Bark Brown` are illustration-only in Combination A — they belong to the
canopy, not to the interface. Combination B is the exception: it promotes
`Leaf Green` to the band and `Deep Fir` to the ink, which is why B has to be
verified as a set and not token by token.

## Usage notes

- The file already has a transparent background outside the seal circle, so it
  can sit on any surface without a white plate.
- At small sizes the red ring text and the tree merge; below ~32 px treat the
  mark as a circular badge rather than readable artwork.
- Navy or red rings around the logo will clash with the seal's own ring — on
  coloured backgrounds give the seal clear space instead of a border.

## SEO assets built from the seal

Generated from the seal so the browser tab, an iPad home screen and a social
card all carry the same mark:

| File                          | Size       | Used for                            |
| ----------------------------- | ---------- | ----------------------------------- |
| `public/favicon.ico`          | 16/32/48   | Legacy tab icon                     |
| `public/favicon-16x16.png`    | 16 × 16    | Tab icon, small                     |
| `public/favicon-32x32.png`    | 32 × 32    | Tab icon, standard                  |
| `public/apple-touch-icon.png` | 180 × 180  | iOS home screen (opaque background) |
| `public/og-image.jpg`         | 1200 × 630 | Open Graph / Twitter card preview   |

`public/robots.txt` allows crawling, keeps `/search` out of the index and points
at `public/sitemap.xml`. Both files ship the placeholder origin
`https://your-website.gov.ph` — replace it with the production origin, or set
`VITE_WEBSITE_URL` so the runtime metadata in `src/components/SEO.tsx` builds
absolute canonical and Open Graph URLs from it instead.

## Regenerating the numbers

```bash
python - <<'EOF'
from PIL import Image
import numpy as np
im = Image.open('src/assets/bogo_city_logo.webp').convert('RGBA')
a = np.asarray(im)
data = a[..., :3][a[..., 3] > 200].astype(np.float32)
np.random.seed(0)
C = data[np.random.choice(len(data), 10, replace=False)]
for _ in range(40):
    lab = ((data[:, None] - C[None]) ** 2).sum(2).argmin(1)
    for k in range(10):
        if (lab == k).any():
            C[k] = data[lab == k].mean(0)
for k in np.bincount(lab, minlength=10).argsort()[::-1]:
    r, g, b = C[k].round().astype(int)
    print(f'#{r:02X}{g:02X}{b:02X}')
EOF
```
