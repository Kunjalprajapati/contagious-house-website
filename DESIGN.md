# Contagious House — Website Design System

Direction: **black-and-white editorial**, taken from the logo (heavy black
wordmark, house-in-C icon) and the 2026 portfolio. Light backgrounds behind
all text. Bold sans for the message, an italic serif for the one word that
matters in each headline. One warm accent, used sparingly.

Not based on UXKIN references (not connected); based on the brand's own
logo and portfolio.

## Color

| Token | Value | Role |
|---|---|---|
| `--ink` | `#0E0E0E` | Headings, body text, primary buttons, logo |
| `--ink-2` | `#4A4A4A` | Secondary text, descriptions (8.9:1 on white) |
| `--ink-3` | `#6B6B6B` | Captions, footnotes (5.3:1 on white) |
| `--paper` | `#FFFFFF` | Page background |
| `--paper-2` | `#F6F5F1` | Alternate section background, image wells |
| `--paper-3` | `#EFEEE9` | Icon tiles, chips |
| `--line` | `#E4E3DE` | Borders and dividers |
| `--accent` | `#8F2C10` | Italic serif highlight words, link hover, focus ring. Never a background for body text. (8.4:1 on white) |
| `--on-ink` | `#FFFFFF` | Text on black buttons and the one black stat band |

No gradients. The only black surfaces are buttons, the stat band and the
footer — never a block of reading text.

## Typography

- **Archivo** (400–900): everything.
- **Instrument Serif Italic**: one highlighted word or phrase per headline, and big numerals in section counters.

| Token | Size / line-height | Use |
|---|---|---|
| `--fs-display` | clamp(44px, 7vw, 104px) / 0.98, 800 | Hero headline |
| `--fs-h2` | clamp(34px, 4.6vw, 64px) / 1.04, 800 | Section headlines |
| `--fs-h3` | 24px / 1.25, 700 | Card titles |
| `--fs-lead` | clamp(18px, 1.6vw, 22px) / 1.5, 400 | Intro paragraphs |
| `--fs-body` | 17px / 1.6, 400 | Body |
| `--fs-small` | 15px / 1.5 | Card text, captions |
| `--fs-label` | 13px / 1, 700, 0.14em tracking, uppercase | Eyebrow labels |
| `--fs-stat` | clamp(40px, 5vw, 72px) / 1, 800 | Numbers |

Reading width max 62ch.

## Spacing

8px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
Section padding `clamp(72px, 10vw, 128px)` top and bottom.
Content width 1200px, gutters `clamp(20px, 4vw, 40px)`.

## Shape and depth

Radius: `--r-sm` 10px (chips, inputs), `--r-md` 18px (cards, images), `--r-pill` 999px (buttons).
Shadow: one — `--shadow` `0 18px 40px rgba(0,0,0,.08)` for floating cards in the hero. Cards otherwise use a 1px `--line` border, no shadow.

## Components

- **Button primary**: black pill, white text, 16px/700, 16×28 padding. Hover: accent background. Focus: 3px accent outline, 3px offset.
- **Button secondary**: white pill, 1.5px black border. Hover: black fill.
- **Link**: ink, underline 1px, accent on hover.
- **Eyebrow**: small uppercase label with a 24px black rule before it.
- **Card**: white, 1px line border, 18px radius, 32px padding.
- **Stat**: big number + one-line label + optional small source line.
- **Nav**: sticky, white with bottom line on scroll, logo left, 4 links + WhatsApp button right; collapses to a menu button under 860px.
- **Footer**: black band, white logo (inverted), contact, Instagram.

## Imagery and icons

- Real client photos (square, 18px radius, light grey well) and real Instagram dashboard screenshots. Never stock photos.
- Icons: inline stroke SVG, 1.75px, 24px grid (Lucide-style), black on `--paper-3` tiles.
- The house-in-C icon is the favicon and the only decorative mark; concentric "ripple" circles echo it as the hero graphic (reach spreading out).
