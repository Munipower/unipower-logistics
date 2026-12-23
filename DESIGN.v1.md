---
version: alpha
name: Uni Power Logistics — China-Origin Freight Forwarding
description: B2B industrial freight-forwarding visual system for Uni Power Logistics, derived from rendered desktop and mobile evidence of an international freight-forwarding reference. Deep navy authority surfaces, one signal blue for interaction, a sparing ember accent, Poppins display type over Inter UI type, and dense but scannable lane data.
colors:
  primary: "#1A4EC0"
  primary-hover: "#16409F"
  primary-active: "#112F86"
  primary-deep: "#112F86"
  primary-abyss: "#05164A"
  primary-marine: "#133599"
  accent: "#FF4D00"
  accent-ink: "#C2410C"
  accent-soft: "#FF9E6B"
  accent-magenta: "#E00051"
  secondary: "#627495"
  on-dark-muted: "#AEB8CB"
  border: "#AEB8CB"
  border-strong: "#8A97AF"
  surface: "#FFFFFF"
  surface-muted: "#F6F6F8"
  surface-chip: "#ECEEF2"
  surface-tint: "#EEF7FF"
  ink: "#1C2333"
  ink-muted: "#404B64"
  success: "#1E7A46"
  error: "#C0362C"
  whatsapp: "#25D366"
  whatsapp-ink: "#0F7A6C"
typography:
  display-lg:
    fontFamily: Poppins
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.01em
  display-md:
    fontFamily: Poppins
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.01em
  display-sm:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.5
  headline-lg:
    fontFamily: Poppins
    fontSize: 46px
    fontWeight: 400
    lineHeight: 1.5
  headline-md:
    fontFamily: Poppins
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.5
  headline-sm:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.5
  stat-lg:
    fontFamily: Poppins
    fontSize: 62px
    fontWeight: 300
    lineHeight: 1.5
    fontFeature: "tnum 1"
  stat-md:
    fontFamily: Poppins
    fontSize: 46px
    fontWeight: 300
    lineHeight: 1.5
    fontFeature: "tnum 1"
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.8
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
  eyebrow:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.06em
  data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
    fontFeature: "tnum 1"
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 3px
  md: 4px
  lg: 8px
  xl: 10px
  xxl: 20px
  full: 9999px
spacing:
  base: 8px
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 60px
  section: 100px
  section-lg: 150px
  container: 1200px
  container-padding: 15px
  container-padding-mobile: 20px
  grid-gap: 20px
  grid-gap-mobile: 16px
  control-height: 56px
  control-height-mobile: 52px
  touch-target: 44px
  columns-desktop: 12
  columns-tablet: 8
  columns-mobile: 4
components:
  header:
    backgroundColor: "transparent"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
    height: 90px
  header-scrolled:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  header-mobile:
    height: 72px
  header-nav-link:
    typography: "{typography.label}"
    textColor: "{colors.surface}"
    padding: "{spacing.xs}"
  header-nav-link-hover:
    textColor: "{colors.on-dark-muted}"
  nav-mega-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
    width: 1170px
  mobile-drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "{spacing.xl}"
  mobile-drawer-item:
    typography: "{typography.headline-sm}"
    textColor: "{colors.ink}"
    height: 56px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
    width: 228px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.primary-abyss}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  chip-mode:
    backgroundColor: "{colors.surface-chip}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.data}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  chip-status-dg:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.data}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  badge-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  card-service:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
    width: 273px
  card-service-hover:
    textColor: "{colors.primary}"
  card-quote-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.md}"
  card-stat:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.surface}"
    padding: "{spacing.section}"
  card-media:
    backgroundColor: "{colors.primary-abyss}"
    textColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    size: 580px
  card-lane:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
    height: 61px
  card-lane-hover:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.primary}"
  table-lane-header:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.eyebrow}"
    padding: "{spacing.sm}"
  table-lane-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.data}"
    padding: "{spacing.md}"
  table-lane-row-hover:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
  tab-segmented:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "{spacing.control-height}"
  tab-segmented-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  tab-lane:
    backgroundColor: "transparent"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.headline-sm}"
    padding: "{spacing.sm}"
  tab-lane-active:
    textColor: "{colors.surface}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  input-field-focus:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
  input-field-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  field-label:
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
  field-help:
    textColor: "{colors.secondary}"
    typography: "{typography.caption}"
  field-error-text:
    textColor: "{colors.error}"
    typography: "{typography.caption}"
  form-success:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.success}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  accordion-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
    padding: "{spacing.xl}"
    height: 64px
  accordion-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-md}"
    padding: "{spacing.xl}"
  link-inline:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  link-inline-hover:
    textColor: "{colors.primary-active}"
  sticky-action-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    height: 64px
  whatsapp-fab:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.primary-abyss}"
    rounded: "{rounded.full}"
    size: 56px
  breadcrumb:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.caption}"
    padding: "{spacing.md}"
  footer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.section}"
  footer-column-heading:
    textColor: "{colors.ink-muted}"
    typography: "{typography.headline-sm}"
---

# Uni Power Logistics — China-Origin Freight Forwarding

## Overview

Uni Power Logistics sells certainty to overseas buyers who ship out of China: Amazon and e-commerce sellers, importers, and manufacturers. The visual system therefore reads as **industrial, documented, and accountable** rather than consumer-friendly. It was derived from the rendered desktop (1440×900) and mobile (390×844) state of an established international freight-forwarding reference, then re-tuned for B2B enterprise tone, China-origin export emphasis, Class 9 dangerous-goods capability, and lead capture instead of instant pricing.

The identity rests on three ideas:

- **Navy authority.** Large surfaces are deep harbor navy (`primary-deep` #112F86) or the hero's abyss-navy gradient (`primary-marine` → `primary-abyss`, 236deg). Navy carries the hero, the statistics band, the coverage/lane data section, and every high-emphasis band. White and near-white surfaces carry the working content.
- **One signal blue.** `primary` (#1A4EC0) is the single interactive color — links, primary buttons, card titles, active tabs. It is never used decoratively.
- **One ember accent, used sparingly.** The reference's magenta→orange gradient (`accent-magenta` → `accent`) survives as the signature for eyebrow labels and small emphasis. Because `accent` is only 3.3:1 on white, on light surfaces the accent degrades to `accent-ink` (#C2410C, 5.2:1), and on navy to `accent-soft` (#FF9E6B, 5.9:1). The accent never carries body text.

The mood is flat and structural: white cards on `surface-muted` bands, thin `border` rules, low-opacity shadows (never more than 7% black for resting cards), and a rhythm of dense, high-contrast data — lane tables, statistics, capability lists — that a procurement or logistics manager can scan in seconds. Every route ends in the same conspicuous conversion path: Request a Quote, plus an always-available WhatsApp, phone, and email channel.

Motion is subtle and professional: 225ms `cubic-bezier(0.4, 0, 0.6, 1)` for transforms, hovers, and state changes; 300ms `ease-in-out` for scroll-reveal; 800ms entrance reveals with a 150ms stagger between siblings. Nothing bounces, nothing loops, and no animation delays reading or blocks the quote CTA.

## Colors

The palette is a two-blue corporate system — a deep navy family for authority surfaces plus one signal blue for interaction — supported by neutral greys, a single ember accent, and the WhatsApp channel green.

- **Primary (#1A4EC0) — Signal Blue:** the only interaction color. Primary buttons, inline links, card titles, active nav and tab states. 7.2:1 on white, so it also passes as body-adjacent text.
- **Primary Deep (#112F86) — Deep Harbor Navy:** full-bleed bands (statistics, coverage, CTA), table headers, and dark hero fills. 12.0:1 on white for text reversed onto it.
- **Primary Marine / Primary Abyss (#133599 / #05164A):** the endpoints of the hero gradient, giving the top of every page depth without photography.
- **Accent (#FF4D00) — Ember Orange:** badges, the eyebrow gradient, DG/battery emphasis, and large display graphics only. Never normal-size text on a light surface.
- **Accent Ink (#C2410C):** the accessible ember for small text on white or `surface-muted` (5.2:1).
- **Accent Soft (#FF9E6B):** the accessible ember for text on navy (5.9:1), e.g. the eyebrow above a navy-band headline.
- **Secondary (#627495) — Steel Slate:** field labels, helper text, breadcrumbs, metadata. 4.7:1 on white — that is the small-text floor, so never lighten it.
- **On-Dark Muted (#AEB8CB):** inactive tabs, secondary copy, and table captions on navy (6.0:1 on `primary-deep`).
- **Border (#AEB8CB):** 1px input, table, and segmented-control outlines. **Border Strong (#8A97AF)** replaces it on hover and as the divider rule inside dense tables.
- **Surface (#FFFFFF), Surface Muted (#F6F6F8), Surface Chip (#ECEEF2), Surface Tint (#EEF7FF):** the four neutral layers. Alternating sections use `surface-muted`; cards are always `surface`; chips and icon halos use `surface-chip` and `surface-tint`.
- **Ink (#1C2333) / Ink Muted (#404B64):** headline ink and long-form body ink (8.7:1 on white).
- **Success (#1E7A46), Error (#C0362C):** form confirmation and validation only (5.4:1 and 5.5:1 on white).
- **WhatsApp (#25D366) with WhatsApp Ink (#0F7A6C):** the direct-contact channel. `whatsapp` is a filled button/FAB color carrying a `primary-abyss` glyph; `whatsapp-ink` is the label and icon color when WhatsApp appears as text on white (5.2:1). This channel is a deliberate deviation the reference does not have.

**Contrast rule.** Normal-size text must reach 4.5:1; large text (≥24px, or ≥19px bold) and non-text UI boundaries must reach 3:1. Never place `accent`, `accent-magenta`, or `whatsapp` on a light surface as text.

## Typography

Two families, strictly divided: **Poppins** for the display and headline voice (a geometric, industrial tone matching the reference's 46px section titles) and **Inter** for UI, body, tables, and data (a neutral, high-legibility workhorse). Weights stay between 300 and 600 — light 300 is reserved for statistics numerals, 400 for headlines and body, 600 for labels, buttons, data cells, and emphasis.

- **Display / headline:** `display-lg` (46/1.5/600) for the desktop hero H1, `headline-lg` (46/1.5/400) for desktop section titles, `display-md` and `headline-md` (34/1.5/600) for the mobile hero and mobile section titles, `display-sm` / `headline-sm` (24/1.5/600) for sub-headings and the mobile H1. Section titles are typographic, not decorative — no drop shadows, no outlines.
- **Statistics:** `stat-lg` (62/1.5/300) desktop and `stat-md` (46/1.5/300) mobile, always with tabular figures and an uppercase `label` caption. Numbers are the loudest element on any navy band.
- **Body:** `body-lg` (18/1.8) for intros and lead paragraphs, `body-md` (16/1.7) as the default paragraph, `body-sm` (14/1.8) inside cards, tables, and forms.
- **Labels and data:** `label` (14/600) for field labels, nav items, and card CTAs; `data` (14/600, tabular) for lane codes, weights, transit days, and any value compared down a column; `caption` (12/500) for helper text, breadcrumbs, and dates.
- **Eyebrow:** `eyebrow` (14/600 uppercase, 0.06em) sits above every section headline. On light surfaces it uses the ember gradient or `accent-ink`; on navy it uses `accent-soft`. Eyebrows are one to three words.
- **Buttons:** `button` (14/600 uppercase, 0.04em) — a small-caps, wide-tracked control voice matching the reference's enterprise button treatment.

## Layout

The layout is a **fixed-max-width 12-column grid** on desktop and a **4-column fluid grid** on mobile.

- **Container:** `container` 1200px max width with `container-padding` 15px per side (1170px of content at a 1440px viewport). Mobile uses `container-padding-mobile` 20px, and cards may go full-bleed where the content allows.
- **Section rhythm:** `section-lg` 150px vertical padding on desktop, `section` 100px on mobile; the statistics band uses `section` at both sizes. Sections alternate `surface-muted` and `surface`; navy `primary-deep` bands interrupt the alternation at most twice per page.
- **Header:** 90px desktop, 72px mobile, transparent over the navy hero and switching to `header-scrolled` (white, `ink` text, faint shadow) once the page is scrolled, so the Request-a-Quote CTA is always visible. Content never hides beneath it.
- **Vertical stack inside a section:** eyebrow → headline → the `4xl` 60px gap → content. Card grids use `grid-gap` 20px desktop and `grid-gap-mobile` 16px; service and capability grids are 4-up desktop, 2-up tablet, 1-up mobile.
- **Cards:** `card-service` is 273px wide with `md` 16px internal padding on desktop; on mobile each card goes full width with the same padding.
- **Controls:** interactive controls are `control-height` 56px on desktop (primary buttons, inputs, segmented tabs) and `control-height-mobile` 52px on mobile. **Every tappable element must present at least a 44×44 CSS-pixel hit area**, including icon-only buttons, chip filters, accordion rows, and the WhatsApp affordance.
- **Dense data:** lane and coverage tables are two columns on desktop and degrade to stacked cards on mobile — origin over destination with a down-arrow, mode chip bottom-left, action link bottom-right. Never horizontally scroll a data table; re-compose it.
- **Spacing scale:** 8px base with a 4px half-step (`xxs` 4, `xs` 8, `sm` 12, `md` 16, `lg` 20, `xl` 24, `2xl` 32, `3xl` 48, `4xl` 60). No values outside this scale.

## Elevation & Depth

Depth is **tonal, not dramatic**. Hierarchy comes from surface alternation first (white card on a `surface-muted` band, navy band between two light sections), thin `border` rules second, and shadow last.

- **Resting cards** use `0 3px 10px rgba(0, 0, 0, 0.07)`; a raised or hovered card uses `0 6px 10px rgba(0, 0, 0, 0.07)`. Both are deliberately faint — the reference's enterprise cards rely on a 7% black shadow, never on heavy blur.
- **Overlay surfaces** (the hero quote panel, the navigation mega-panel, the mobile drawer edge) use `0 19px 38px rgba(0, 0, 0, 0.15)`. The quote panel over the navy hero is the one place a strong shadow is allowed.
- **Persistent mobile affordances** (the sticky action bar and the WhatsApp FAB) use `0 4px 12px rgba(0, 0, 0, 0.22)` and sit at the top of the stacking order; the sticky action bar carries a negative-Y shadow (`0 -4px 12px`).
- **On navy surfaces there is no shadow at all:** separation comes from hairline rules in `rgba(255, 255, 255, 0.18)` or from the `surface-chip` fill of mode chips.
- **Never** stack two shadows on one element, never use colored shadows, and never use a shadow to indicate focus — focus is always a ring.

## Shapes

The shape language is **engineered and rectangular**, matching a freight/industrial subject: the reference uses 3px on data rows and reversible buttons, 4px on primary controls, 8px on cards and tab pills, 10px on the hero overlay card, and 20px on media. Uni Power Logistics keeps that ladder, and nothing rounder than chips and the contact FAB.

- `rounded.none` 0px — full-bleed bands, table separators, ghost buttons.
- `rounded.sm` 3px — lane rows, secondary/outline buttons.
- `rounded.md` 4px — primary buttons, inputs, textareas, the WhatsApp button.
- `rounded.lg` 8px — cards, segmented tab pills, confirmation panels, the mega-panel.
- `rounded.xl` 10px — the hero quote panel and other floating panels.
- `rounded.xxl` 20px — photographic media cards and full-bleed image blocks.
- `rounded.full` 9999px — mode chips, status chips, icon halos, and the WhatsApp FAB.

Corners are never mixed inside one component family, and no element uses a radius between 20px and fully round.

## Components

**Sticky header.** Transparent white-on-navy over the hero; once scrolled it becomes `header-scrolled` (white surface, `ink` text, faint shadow) and stays pinned. Left: the Uni Power Logistics wordmark (typeset, no third-party marks). Right: nav links in `header-nav-link` with `header-nav-link-hover`, then a permanently visible `button-primary` labelled "Request a Quote" at full `control-height` — it never shrinks on desktop. Nav dropdowns open a `nav-mega-panel`: white, `rounded.lg`, `xl` 24px padding, grouped link columns with `label` headings and `body-sm` links, 12px between rows.

**Mobile drawer navigation.** A full-height white sheet opened from a 44×44 hamburger and closed with a 44×44 X. Items are `mobile-drawer-item` rows (56px tall, `headline-sm` weight 600, `ink`), grouped into expandable chevron sections with 12px vertical separation. The drawer always ends with the three contact actions (Call, WhatsApp, Email) as full-width buttons, so no lead is more than one tap from a channel.

**Buttons.** `button-primary` (blue fill, white `button` type, `rounded.md`, `control-height` tall, `md` 16px padding) is reserved for Request a Quote and form submission — at most one per viewport. Hover darkens via `button-primary-hover` (#16409F) and press via `button-primary-active` (#112F86); both transitions run 225ms. `button-secondary` is the 2px `primary`-outline, `primary`-text form used by secondary actions on white. `button-ghost` is the white-text, transparent-background variant used on navy and photography. `button-whatsapp` is the `whatsapp`-filled channel button, always labelled "WhatsApp" with the channel glyph, never a bare icon on desktop. Every button and link exposes a visible focus ring: 2px `primary` with a 2px offset (or `surface` on navy).

**Chips and badges.** `chip-mode` (FCL / LCL / Air / Express / DDP) is a `surface-chip` pill with `data` type — the fastest scan cue in lane rows. `chip-status-dg` marks Class 9 / battery cargo with an `accent` fill and dark glyph. `badge-accent` is the small `accent` label for capability callouts such as "Class 9 DG consolidation". Chips are non-interactive by default; a chip used as a filter must switch to an outline style, meet the 44px hit area, and expose an `aria-pressed` state.

**Cards.** `card-service` carries one capability: an 18–24px `primary` title, `body-sm` `ink-muted` body copy, and a `link-inline` uppercase CTA with a right arrow. Hover applies `card-service-hover` (title shifts to `primary`) plus the raised shadow. `card-quote-panel` is the hero's white panel (`rounded.xl`, `md` 16px padding) holding the quote entry points as stacked rows with a `surface-tint` icon halo, a `label`-weight title, `body-sm` description, and a trailing arrow; each row is a full-width link with a 56px minimum height. `card-media` is a `rounded.xxl` photo block with a dark bottom gradient from `primary-abyss` and a white `headline-sm` caption.

**Statistics band.** `card-stat` on `primary-deep` with `section` 100px vertical padding: three to four `stat-lg` numerals on desktop and `stat-md` on mobile, each followed by a `+` and an uppercase `label` caption. Numerals use tabular figures, and any count-up animation must finish inside 800ms.

**Lane and coverage data.** Desktop: a two-column grid of `card-lane` rows (61px tall, `rounded.sm`, `md` padding) containing the mode chip, origin city plus UN/LOCODE in `data` type, a direction arrow, destination city plus code, and a trailing `primary` action tile. Region switching uses `tab-lane` / `tab-lane-active` — 24px/600 text, white when active, `on-dark-muted` when idle, with a 3px white underline and a 56px row height. Row hover applies `table-lane-row-hover` / `card-lane-hover`. Column headers use `table-lane-header`. On mobile each row recomposes into a stacked card (origin over destination, down-arrow, chip bottom-left, "Request a quote" link bottom-right), and the region tabs become a horizontally scrollable strip with 44px targets. Every row links to the quote route with the lane pre-filled.

**Segmented control.** `tab-segmented` — a white `rounded.lg` track with a `border` outline holding up to three equal-width `rounded.lg` segments at `control-height`; the active segment is `tab-segmented-active` (blue fill, white text). Used for the services split (Ocean / Air / Value-added) and never for more than three options.

**Input fields.** `input-field` is a `control-height` 56px, `rounded.md` white box with a 1px `border` outline and a **floating label**: `field-label` in `secondary` at 14/600, resting vertically centered and rising to the top edge on focus or when filled (input padding 27px 10px 10px). This is the exact anatomy measured on the reference's sign-in form, and it is the standard for every field on the quote route: name, company, email, phone/WhatsApp, origin city, destination country/region, shipping mode (sea FCL / sea LCL / air / express / DDP door-to-door), cargo type with a Class 9 / battery option, weight or volume, target date, and message. Selects use the same shell with a chevron; the message field is a textarea with the same outline and a 120px minimum height.

**Validation and states.** `input-field-focus` (a `surface-tint` fill) is paired with a `primary` border and a 3px 18%-alpha blue ring; this ring is the only focus treatment on the site. `input-field-error` keeps the white fill and switches the border to `error`, renders `field-error-text` beneath the field, turns the label `error`, and sets `aria-invalid`. Inline validation is never color-only — an icon and text always accompany the color. A submitted quote request shows `form-success`: a white `rounded.lg` panel with a `success` border and check glyph, a `headline-sm` confirmation, and the three contact channels repeated so the visitor can escalate immediately.

**FAQ accordion.** `accordion-header` rows are 64px tall with `body-lg` question text, a 44×44 chevron target, and a `border` hairline between rows; `accordion-panel` holds `body-md` `ink-muted` answers with `xl` 24px padding. The open question turns `primary` and the chevron rotates over 225ms. Each row is a real button, keeps the standard focus ring, and only one panel is open at a time.

**Persistent contact affordances.** A `whatsapp-fab` (56×56, `whatsapp` fill, `primary-abyss` glyph, strong float shadow) sits bottom-right on every route and expands into a small labelled card on hover or tap. On mobile it docks into a `sticky-action-bar` (64px, white, upward shadow) with three equal segments — Call, WhatsApp, Quote — each at least 44px tall, so phone, WhatsApp, and the quote route stay one tap away at every breakpoint.

**Links, breadcrumbs, footer.** `link-inline` (`primary`, 14/600) is the only inline link style; hover moves to `link-inline-hover` and adds a 1px underline. `breadcrumb` sits on white beneath inner-page headers in `caption` / `secondary` with a slash separator. `footer` is white with `footer-column-heading` column titles and `body-sm` `secondary` links across four columns — Company, Services, Coverage, Contact — plus the legal name, the Shenzhen HQ address, the licence and membership line (Ministry of Commerce licence, JC Trans Premium, SIFFA), and the three contact channels. No third-party logo walls, no customer logos, no testimonials.

## Do's and Don'ts

- Do reserve `primary` (#1A4EC0) for one primary action per screen; everything else is `button-secondary`, `button-ghost`, or `link-inline`.
- Do keep every conversion path (Request a Quote, WhatsApp, phone, email) one tap away on mobile and visible without scrolling on desktop.
- Do maintain WCAG AA: 4.5:1 for normal text, 3:1 for large text and UI boundaries. On light surfaces use `accent-ink`, never `accent`, for small text.
- Do keep every interactive target at least 44×44 CSS pixels, including icon-only controls, accordion chevrons, chip filters, and table row actions.
- Do let navy bands carry statistics and lane data with the same 100–150px section rhythm as light sections.
- Do use tabular figures (`data`, `stat-lg`) for every number a buyer might compare vertically.
- Don't reveal or imply pricing, rates, tariffs, calculators, carts, or checkout — the only conversion is a quote request expressed as a form submission plus off-site contact links.
- Don't use the ember accent for body copy, for small labels on white, or as a large background fill.
- Don't add a second accent color, gradient headlines, or colored shadows.
- Don't use radii outside the `rounded` ladder, and never mix `rounded.full` chips with square buttons in the same cluster.
- Don't show customer logos, named testimonials, carrier marks, or certifications that are not in the company's own fact list; build trust with quantified capability statements, licences, memberships, and contact accessibility.
- Don't animate more than a subtle 800ms staggered reveal with a 150ms stagger; no bounces, no looping motion, and no motion that delays the quote form.
- Don't horizontally scroll dense lane data on mobile — recompose rows into stacked cards.
- Don't rely on color alone for validation, DG/battery marking, or table row hover; pair color with an icon, label, or border change.
- Don't let focus disappear: fill inputs keep the floating label visible, and every other interactive element keeps a visible focus ring.
