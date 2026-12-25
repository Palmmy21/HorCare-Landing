---
name: HorCare — Lit Windows
description: An owner's whole property at a glance. Sky blue, green, navy and orange.
colors:
  page: "#ffffff"
  navy: "#12355b"
  muted: "#48627b"
  line: "#d3e1ec"
  sky: "#a8dafa"
  sky-soft: "#e8f5fe"
  blue: "#1d74b5"
  green: "#1a6b45"
  grass: "#2c9a66"
  green-soft: "#dcf3e6"
  orange: "#ffab32"
  orange-soft: "#ffeed3"
  lit: "#ffd36e"
typography:
  display:
    fontFamily: "LINE Seed Sans TH, sans-serif"
    fontSize: "clamp(50px, 5.1vw, 72px)"
    fontWeight: 700
    lineHeight: 1.24
  headline:
    fontFamily: "LINE Seed Sans TH, sans-serif"
    fontSize: "clamp(31px, 3.7vw, 48px)"
    fontWeight: 700
    lineHeight: 1.36
  body:
    fontFamily: "IBM Plex Sans Thai Looped, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
rounded:
  control: "14px"
spacing:
  mobile-gutter: "20px"
  section-mobile: "72px"
  section: "112px"
---

# Design System: HorCare

## The idea

Owners want to hold the whole building in their head: which rooms have paid, which have not. The page draws that literally. The hero is a dormitory, and **a lit window is a room that has paid**. Pressing a room shows its bill. The same windows return in the closing night street, the article covers and the social image.

Tokens live in `src/index.css`; shared pages in `src/App.css`; the landing page in `src/landing.css`.

## Colors

The palette (sky blue, green, navy, orange) was chosen by the owner of the project. Each colour has a job:

- **Navy** is ink, the Pro plan and the night street.
- **Orange** is the primary action. Navy text on it, never white.
- **Lit yellow** means paid, or "included". It is not a general highlight.
- **Sky** is the hero and the demo section. **Soft sky** is for quiet panels.
- **Green** is the ground, the import service, and completed work.

Room status always carries a symbol or a word as well as colour: `!` late, a slip icon waiting for a check, "ว่าง" vacant.

## Typography

- **LINE Seed Sans TH** (400, 700) for headings, buttons, labels and numbers. Tenants receive their bills on LINE, so the letterforms are already familiar, and its round terminals match the logo.
- **IBM Plex Sans Thai Looped** (400, 600) for reading text. Looped Thai letters are easier to tell apart, which matters to older owners.
- **Kanit 600**, Latin only, for the HorCare wordmark.

All are self-hosted WOFF2 files in `public/fonts`. Do not set negative letter-spacing on Thai, and keep line-height at 1.24 or more so stacked vowels and tone marks do not collide.

Wrap Thai headings in `<Phrases>`. Browsers break Thai at any word, which can split a phrase; the component keeps each space-separated phrase on one line where it fits.

## Layout

The container is 1200px, with 40px gutters, 20px at 760px and below, and 16px at 370px and below. Breakpoints: 1180, 1080 (navigation), 900, 760, 420, 370.

Landing order: building, before and after, one month you can click through, billing cycles, feature list, import service, pricing, data ownership, questions, articles, night street. Each section answers one question. Add to an existing section before adding a new one.

## Components

- **Building** (`landing/Building.jsx`, data in `landing/rooms.js`): every room is a real button with a spoken label. Totals are computed from the room data, so change `ROOMS` rather than the numbers.
- **Property switch** (`landing/places.js`, `landing/Scenes.jsx`): dormitory, condo, houses, market and resort. Each has its own headline, picture and bill, and a lit unit always means paid. Link to one with `/?for=condo`, `house`, `market` or `resort`.
- **Billing cycles** (`landing/Billing.jsx`): how monthly, daily and nightly collection work, each with its own demo link.
- **Click-through demo** (`landing/Experience.jsx`): steps on the left, a sample screen on the right. The button inside the screen moves to the next step.
- **Before and after** (`landing/BeforeAfter.jsx`): the notebook, spreadsheet, slip and chat owners use now, each joined to what replaces it.
- **Article covers** (`JournalArt.jsx`): four drawings that repeat in order.
- **Buttons**: 54px high; orange is primary, outline or white is secondary.
- **Shadows** are for paper scraps, menus and the cookie notice. Panels are separated by colour.

Sample data is always labelled as a sample.

## Motion

Windows light up once, floor by floor, when the page opens. Below that, elements marked `data-reveal` rise into place once, and demo screens fade in when the step changes. Nothing autoplays. `prefers-reduced-motion` turns all of it off, and all content is visible without JavaScript.

## Logo

`public/HORCARE small.png` is the supplied original and stays unchanged. `logo-mark.png` and `apple-touch-icon.png` are resized from it to keep pages light.
