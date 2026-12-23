---
version: alpha
name: "Steel & Signal"
description: Enterprise freight-forwarding system for Shenzhen Uni Power Logistics — deep-navy and steel-grey structure, flat layered depth, tabular data voice, and one warm signal colour reserved for conversion.
colors:
  primary-abyss: "#071B33"
  primary-deep: "#0B2545"
  primary: "#123E75"
  primary-hover: "#164C99"
  primary-bright: "#1B5FC1"
  primary-soft: "#E8EFF9"
  accent: "#C2410C"
  accent-hover: "#9A3412"
  accent-active: "#7C2D12"
  accent-soft: "#FDEBE0"
  ink: "#101A2B"
  ink-muted: "#48566B"
  steel: "#5C6B80"
  border: "#D3DAE3"
  border-strong: "#A9B4C4"
  surface: "#FFFFFF"
  surface-muted: "#F3F5F8"
  surface-sunken: "#E7EBF1"
  on-dark: "#FFFFFF"
  on-accent: "#FFFFFF"
  on-dark-muted: "#B9C6D8"
  success: "#1B7F4B"
  error: "#B3261E"
  error-soft: "#FBE9E7"
  whatsapp: "#25D366"
  focus: "#1B5FC1"
  focus-on-dark: "#8FB6E8"
typography:
  display:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.015em
  heading-lg:
    fontFamily: Archivo
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  heading-md:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: -0.005em
  heading-sm:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.32
  eyebrow:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.14em
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  label:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  caption:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.02em
  data-lg:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.01em
    fontFeature: "'tnum' 1"
  data:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0.01em
    fontFeature: "'tnum' 1"
  lane-code:
    fontFamily: Public Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.1em
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 8px
  pill: 9999px
spacing:
  base: 8px
  half: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
  section-phone: 48px
  section-tablet: 72px
  section-desktop: 96px
  section-feature: 128px
  gutter-phone: 16px
  gutter-tablet: 24px
  gutter-desktop: 32px
  container-max: 1312px
  prose-measure: 42rem
  header-height: 72px
  sticky-bar-height: 64px
  touch-target: 44px
  control-height: 48px
  control-height-lg: 56px
components:
  # Buttons
  button-primary: {backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", typography: "{typography.label}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height}"}
  button-primary-hover: {backgroundColor: "{colors.accent-hover}", textColor: "{colors.on-accent}"}
  button-primary-active: {backgroundColor: "{colors.accent-active}", textColor: "{colors.on-accent}"}
  button-primary-disabled: {backgroundColor: "{colors.border-strong}", textColor: "{colors.surface}"}
  button-secondary: {backgroundColor: "{colors.surface}", textColor: "{colors.primary-deep}", typography: "{typography.label}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height}"}
  button-secondary-hover: {backgroundColor: "{colors.primary-soft}", textColor: "{colors.primary}"}
  button-ghost: {backgroundColor: "{colors.surface}", textColor: "{colors.primary-deep}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.touch-target}"}
  button-register: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", typography: "{typography.label}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height}"}
  button-register-hover: {backgroundColor: "{colors.primary}", textColor: "{colors.on-dark}"}
  button-whatsapp: {backgroundColor: "{colors.whatsapp}", textColor: "{colors.ink}", typography: "{typography.label}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height}"}
  # Links and labels
  link-inline: {textColor: "{colors.primary-bright}", typography: "{typography.body}"}
  link-inline-hover: {textColor: "{colors.primary-hover}", typography: "{typography.body}"}
  eyebrow-label: {textColor: "{colors.steel}", typography: "{typography.eyebrow}"}
  eyebrow-label-on-dark: {textColor: "{colors.on-dark-muted}", typography: "{typography.eyebrow}"}
  # Navigation
  nav-header: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", height: "{spacing.header-height}"}
  nav-link: {textColor: "{colors.ink-muted}", typography: "{typography.label}", height: "{spacing.control-height}"}
  nav-link-active: {textColor: "{colors.primary-deep}", typography: "{typography.label}", height: "{spacing.control-height}"}
  nav-dropdown-panel: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  nav-dropdown-item: {textColor: "{colors.ink-muted}", typography: "{typography.body-sm}", padding: "{spacing.sm}"}
  nav-dropdown-group-label: {textColor: "{colors.steel}", typography: "{typography.eyebrow}"}
  nav-register-button: {backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.control-height}"}
  mobile-drawer: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", padding: "{spacing.lg}", width: "320px"}
  mobile-drawer-group-label: {textColor: "{colors.steel}", typography: "{typography.eyebrow}"}
  breadcrumb: {textColor: "{colors.steel}", typography: "{typography.caption}"}
  breadcrumb-current: {textColor: "{colors.ink}", typography: "{typography.caption}"}
  # Hero
  hero-band: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", padding: "{spacing.section-desktop}"}
  hero-headline: {textColor: "{colors.on-dark}", typography: "{typography.display}"}
  hero-lede: {textColor: "{colors.on-dark-muted}", typography: "{typography.body-lg}"}
  entity-panel: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.lg}", padding: "{spacing.lg}"}
  entity-panel-tab: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.ink-muted}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.touch-target}"}
  entity-panel-tab-selected: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.touch-target}"}
  entity-panel-readout: {textColor: "{colors.ink-muted}", typography: "{typography.body-sm}", padding: "{spacing.md}"}
  # Chips and filters
  chip-lane: {backgroundColor: "{colors.primary-soft}", textColor: "{colors.primary}", typography: "{typography.lane-code}", rounded: "{rounded.sm}", padding: "{spacing.xs}"}
  chip-status: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.ink-muted}", typography: "{typography.caption}", rounded: "{rounded.pill}", padding: "{spacing.xs}"}
  chip-status-positive: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.success}", typography: "{typography.caption}", rounded: "{rounded.pill}", padding: "{spacing.xs}"}
  chip-accent: {backgroundColor: "{colors.accent-soft}", textColor: "{colors.accent-hover}", typography: "{typography.caption}", rounded: "{rounded.pill}", padding: "{spacing.xs}"}
  segmented-filter: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.ink-muted}", rounded: "{rounded.pill}", padding: "{spacing.half}"}
  segmented-filter-option: {textColor: "{colors.ink-muted}", typography: "{typography.label}", rounded: "{rounded.pill}", height: "{spacing.touch-target}"}
  segmented-filter-option-selected: {backgroundColor: "{colors.surface}", textColor: "{colors.primary-deep}", typography: "{typography.label}", rounded: "{rounded.pill}", height: "{spacing.touch-target}"}
  region-tab: {backgroundColor: "{colors.surface}", textColor: "{colors.ink-muted}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.control-height}"}
  region-tab-selected: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.control-height}"}
  # Cards
  card-service: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  card-service-hover: {backgroundColor: "{colors.primary-soft}", textColor: "{colors.ink}"}
  card-service-title: {textColor: "{colors.ink}", typography: "{typography.heading-sm}"}
  card-service-body: {textColor: "{colors.ink-muted}", typography: "{typography.body-sm}"}
  card-specialist: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  card-stat: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", padding: "{spacing.lg}"}
  card-stat-value: {textColor: "{colors.on-dark}", typography: "{typography.data-lg}"}
  card-stat-label: {textColor: "{colors.on-dark-muted}", typography: "{typography.caption}"}
  card-step: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  card-step-index: {textColor: "{colors.accent}", typography: "{typography.data-lg}"}
  card-step-title: {textColor: "{colors.ink}", typography: "{typography.heading-sm}"}
  card-step-body: {textColor: "{colors.ink-muted}", typography: "{typography.body-sm}"}
  card-media: {backgroundColor: "{colors.surface-sunken}", rounded: "{rounded.md}"}
  # Tables
  table-spec: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", typography: "{typography.body-sm}"}
  table-spec-head: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.steel}", typography: "{typography.label}", padding: "{spacing.md}"}
  table-spec-cell: {textColor: "{colors.ink-muted}", typography: "{typography.data}", padding: "{spacing.md}"}
  table-spec-row-hover: {backgroundColor: "{colors.primary-soft}"}
  table-lane-code: {textColor: "{colors.primary}", typography: "{typography.lane-code}"}
  table-lane-route: {textColor: "{colors.ink}", typography: "{typography.body-sm}"}
  table-lane-transit: {textColor: "{colors.ink-muted}", typography: "{typography.data}"}
  market-bar: {backgroundColor: "{colors.surface-sunken}", height: "{spacing.xs}"}
  market-bar-fill: {backgroundColor: "{colors.primary-bright}", height: "{spacing.xs}"}
  market-bar-label: {textColor: "{colors.steel}", typography: "{typography.caption}"}
  # Accordion
  accordion-item: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", padding: "{spacing.lg}"}
  accordion-trigger: {textColor: "{colors.ink}", typography: "{typography.heading-sm}", height: "{spacing.control-height}"}
  accordion-trigger-open: {textColor: "{colors.primary-deep}", typography: "{typography.heading-sm}"}
  accordion-panel: {textColor: "{colors.ink-muted}", typography: "{typography.body}", padding: "{spacing.lg}"}
  # Forms
  input-field: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", typography: "{typography.body}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height-lg}"}
  input-field-focus: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.sm}"}
  input-field-error: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.sm}"}
  input-label: {textColor: "{colors.ink-muted}", typography: "{typography.label}"}
  input-label-floating: {textColor: "{colors.steel}", typography: "{typography.caption}"}
  input-helper: {textColor: "{colors.steel}", typography: "{typography.caption}"}
  input-error-message: {textColor: "{colors.error}", typography: "{typography.body-sm}"}
  select-field: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", typography: "{typography.body}", rounded: "{rounded.sm}", padding: "{spacing.md}", height: "{spacing.control-height-lg}"}
  textarea-field: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", typography: "{typography.body}", rounded: "{rounded.sm}", padding: "{spacing.md}"}
  checkbox-field: {textColor: "{colors.ink}", typography: "{typography.body}", size: "{spacing.lg}"}
  fieldset-legend: {textColor: "{colors.ink}", typography: "{typography.heading-sm}"}
  error-summary: {backgroundColor: "{colors.error-soft}", textColor: "{colors.error}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  form-handoff-panel: {backgroundColor: "{colors.primary-soft}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  form-handoff-action: {backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", typography: "{typography.label}", rounded: "{rounded.sm}", height: "{spacing.control-height}"}
  quote-progress: {backgroundColor: "{colors.surface-sunken}", height: 2px}
  quote-progress-fill: {backgroundColor: "{colors.primary-bright}", height: 2px}
  # Bands and global
  cta-band: {backgroundColor: "{colors.primary-deep}", textColor: "{colors.on-dark}", padding: "{spacing.section-tablet}"}
  cta-band-headline: {textColor: "{colors.on-dark}", typography: "{typography.display-sm}"}
  portal-banner: {backgroundColor: "{colors.primary-soft}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.lg}"}
  sticky-action-bar: {backgroundColor: "{colors.surface}", textColor: "{colors.ink}", height: "{spacing.sticky-bar-height}"}
  sticky-action: {textColor: "{colors.ink}", typography: "{typography.label}", height: "{spacing.touch-target}"}
  whatsapp-fab: {backgroundColor: "{colors.whatsapp}", textColor: "{colors.ink}", rounded: "{rounded.pill}", size: 56px}
  footer: {backgroundColor: "{colors.primary-abyss}", textColor: "{colors.on-dark-muted}", padding: "{spacing.section-tablet}"}
  footer-heading: {textColor: "{colors.on-dark}", typography: "{typography.eyebrow}"}
  footer-link: {textColor: "{colors.on-dark-muted}", typography: "{typography.body-sm}"}
  # Empty and error pages
  not-found-panel: {backgroundColor: "{colors.surface-muted}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: "{spacing.section-desktop}"}
  not-found-code: {textColor: "{colors.border-strong}", typography: "{typography.display}"}
---

# Steel & Signal — Uni Power Logistics

## Overview

**Posture.** This is a working document for a freight forwarder, not a brochure. The system reads like an engineered dossier: solid navy structure, flat steel-grey layering, tabular numerals for anything countable, and one warm signal colour that means "act here" and nothing else. The emotional target is *accountability* — the visitor should feel that a company founded in 2013, verified by a third party, and running tens of thousands of shipments to Amazon warehouses and overseas 3PL hubs will pick up the phone and know the answer.

**Audience and language.** Overseas B2B buyers — Amazon and cross-border e-commerce sellers, importers, and manufacturers shipping out of China — plus freight-industry peers who will judge the site by how precisely it states scope, hubs, corridors, and transit windows. All copy is English. Nothing is decorative for its own sake; every block earns its place by reducing a buyer's uncertainty about moving cargo from a Chinese origin to a named destination.

**Conversion architecture.** Three conversions exist and all three must be reachable from every route: (1) **Request a quote**, (2) **Register on the operations portal** at `http://ops.unipowerlogix.com/` (an external link, never an embedded flow), and (3) **Direct contact** by WhatsApp, email, or telephone (+86 755 2589 8350, muriel@unipowerlogix.com, info@unipowerlogistics.com.cn, WhatsApp +86 159 8660 3307). No route may end without a conversion band, and no route may be more than one scroll away from a persistent action. The registration portal is treated as a first-class destination — it appears in the header as its own button, in the mobile drawer, in the sticky action bar, and as a distinct banner on `/platform` and `/about`, never buried in the footer.

**Route coverage.** The system is designed for ten routes and must flex across all of them: `/` (hero entry panel as the centrepiece, then credibility strip, grouped services, statistics band, capability list, four numbered steps, specialist spotlight, region-tabbed coverage preview, platform band, closing conversion band), `/services` (grouped hub with an eyebrow and lede per group), `/services/:slug` (one shared template across the eight services: breadcrumb, hero with name and one-line summary, capability checklist, spec/facts block, media block, "what we need from you" list, service FAQ, closing conversion band), `/network`, `/platform`, `/about`, `/quote`, `/contact`, `/faq`, and a designed `*` not-found page. Detail-route slugs are `sea-freight`, `rail-freight`, `air-freight`, `trucking`, `express`, `sensitive-goods`, `oversize-cargo`, and `warehousing`.

**Credibility without theatre.** Trust is built from verified facts only: TÜV Rheinland verification; Alibaba Supplier Assessment and Onsite Check; a 5.0 storefront rating from 12 reviews; 100% on-time shipment; response within 3 hours; a 21% repeat-purchase rate; company size 11–50 people; 101–500 m² of premises; nearest ports Shenzhen and Hong Kong; payment terms T/T. There is **no client logo wall and no testimonial band** — this system has no client logos or named quotes to show, so the post-hero credibility strip carries verified statistics instead. There is likewise **no pricing surface of any kind**: no rate table, no price chip, no "from $X", no cost calculator, no booking or payment transaction UI. Freight is quoted per enquiry, and the design says so plainly and points at the quote form.

**Interaction model.** The hero's entry panel is a mode-tabbed instrument: Sea / Rail / Air / Truck / Express tabs, keyboard operable as a real tablist, whose selected state updates a short descriptive line and the recommended action. Desktop navigation is grouped — Freight modes and Specialist services open dropdown panels whose group labels match the on-page section words — with a visually distinct registration button. Mobile gets a hamburger drawer with grouped items and both primary conversions, plus a sticky bottom action bar (Call / WhatsApp / Quote). Lane and specification tables carry route codes and transit figures; process content is numbered; FAQ content is an accordion; mode filtering is a segmented control; scroll-reveal is subtle positional confirmation only. Every one of these behaviours is a design requirement of this system, and each is described in the section that owns it.

**Density and data.** Information architecture is dense but scannable: grouped rather than flat, with hairline row separation, wide-tracked labels, right-aligned or tabular figures, and chips for the small units of freight vocabulary (container types, corridors, crossings, delivery terms). The house style for a countable value is `{typography.data}` / `{typography.data-lg}` with tabular figures, so a column of transit days or row counts aligns optically without any bespoke layout.

**What makes this one specific place and not a template.** Three moves: the navy instrument panel that *is* the hero rather than sitting beside it; the tabular-numeral data voice carried by a grotesque rather than a monospace; and the flat layered steel stack — white, then `{colors.surface-muted}`, then `{colors.surface-sunken}`, then navy — used instead of shadow or gradient to say what is in front of what.

## Colors

The palette has four layers with a deliberately lopsided budget: roughly 75% neutral steel, ~10% navy structure, ≤7% signal accent, with semantic colour under 5% and no decorative effects at all.

**Deep navy — structure and gravity.** `{colors.primary-abyss}` is the deepest surface and belongs to the footer and the darkest closing bands. `{colors.primary-deep}` is the hero band, the statistics band, the specialist spotlight, conversion bands, selected tabs, and the registration button. `{colors.primary}` is the mid navy for secondary navy fills and lane-code text; `{colors.primary-hover}` and `{colors.primary-bright}` are the interactive blues for link text and progress fills. `{colors.primary-soft}` is the only tinted surface in the system, used for selected rows, hovered service cards, and the portal banner.

**Steel neutrals — the working surfaces.** `{colors.surface}` is the page canvas; `{colors.surface-muted}` is layer one for cards-in-a-band, table headers, and alternating zones; `{colors.surface-sunken}` is layer two for media wells and track backgrounds. Text runs `{colors.ink}` for headings and primary body, `{colors.ink-muted}` for secondary prose and table cells, and `{colors.steel}` for labels, captions, and metadata. Borders are `{colors.border}` for hairlines and `{colors.border-strong}` for input outlines and disabled fills. The steel family is cool and blue-cast on purpose — it belongs to the same family as the navy, so bands read as one material.

**One warm signal.** `{colors.accent}` is the single saturated warm colour and it is reserved for conversion: the primary "Request a quote" button, the header registration button, the form-handoff action, and one accent marker per view at most (typically the step index or a single accent chip). `{colors.accent-hover}` is the hover tone and the only accent permitted as text — it is what sits on `{colors.accent-soft}` inside accent chips. `{colors.accent-active}` is the pressed fill. **Cap: at most two visible accent uses per screen, and the canonical pairing is one primary CTA plus one accent marker.** Links are *not* accent — links are `{colors.primary-bright}` with an underline in body copy, so the accent never has to compete with them for meaning.

**Semantic colour.** `{colors.success}` marks positive freight status inside chips and tables. `{colors.error}` and `{colors.error-soft}` serve field errors and the submit error summary only. Neither semantic hue is ever used decoratively or as a section background. `{colors.whatsapp}` is a *channel identifier*, not a second brand accent: it is confined to the floating WhatsApp action and the WhatsApp contact button, and because it carries an `{colors.ink}` glyph it never functions as a general-purpose button colour.

**On-dark text.** `{colors.on-dark}` for headings and primary text on navy; `{colors.on-dark-muted}` for supporting prose, eyebrow labels, and footer links on navy; `{colors.on-accent}` for text on accent fills.

**Contrast commitments.** Verified pairs, all measured against WCAG 2.2 AA: body and table text `{colors.ink}` on `{colors.surface}` ≈ 16.6:1 and `{colors.ink-muted}` on `{colors.surface}` ≈ 7.4:1 — both far above the 4.5:1 normal-text floor. `{colors.steel}` on `{colors.surface}` ≈ 5.4:1 and on `{colors.surface-muted}` ≈ 4.9:1, so metadata stays legible on layer-one surfaces. `{colors.on-accent}` on `{colors.accent}` ≈ 5.2:1, which is why the CTA orange is a deep burnt tone rather than a bright one; a brighter orange would fail with white text and is therefore not in the palette. `{colors.on-dark}` on `{colors.primary-deep}` ≈ 15.4:1, and `{colors.on-dark-muted}` on `{colors.primary-deep}` ≈ 8.9:1. `{colors.primary-bright}` on `{colors.surface}` ≈ 6.1:1 for links, and `{colors.accent-hover}` on `{colors.accent-soft}` ≈ 6.3:1 for accent chips. Focus indicators are `{colors.focus}` on light surfaces ≈ 6.1:1 and `{colors.focus-on-dark}` on `{colors.primary-deep}` ≈ 7.3:1 — both clear the 3:1 non-text requirement. Large display text is allowed at the 3:1 large-text threshold but every heading in this system clears 4.5:1 anyway.

**Gradients.** Exactly one is permitted: the hero band's single-hue navy ramp from `{colors.primary-deep}` to `{colors.primary-abyss}`. It is a tonal depth cue inside one hue, never a two-stop "trust" gradient, never purple-to-blue, never cyan, and it is never applied to cards, buttons, or text.

## Typography

Two families, three weights, one numeric signature. **Archivo** is the display and instrument face — sturdy, slightly engineered grotesque that holds up at 56px on a navy band and at 13px in a tracked eyebrow. **Public Sans** is the reading and data face — neutral, government-grade, and quiet enough that a table of ports and transit days stays boring in the right way. Declared stacks: Archivo → `"Helvetica Neue", Arial, sans-serif`; Public Sans → `"Helvetica Neue", Arial, sans-serif`. No system-ui-only headings, no third family, no monospace.

**Scale.** `{typography.display}` (56px/1.06, −0.02em) is the home hero only. `{typography.display-sm}` (40px/1.12, −0.015em) carries route heroes, conversion-band headlines, and the 404 code. `{typography.heading-lg}` (32px/1.2, −0.01em) is a section heading; `{typography.heading-md}` (24px/1.28) subdivides a section; `{typography.heading-sm}` (20px/1.32) is a card or accordion title. Body text is `{typography.body-lg}` (18px/1.6) for the hero lede and section ledes, `{typography.body}` (16px/1.6) for prose, and `{typography.body-sm}` (14px/1.5) for tables, card bodies, and dense lists. `{typography.label}` (14px/1.3, 0.02em) is buttons, navigation, form labels, and chips. `{typography.caption}` (12px/1.4) is metadata and status chips. That is fourteen levels and the ceiling; do not add a fifteenth size to solve a composition problem.

**Numerals are the voice.** `{typography.data-lg}` (40px/1.0) sets every statistic on the navy band, and `{typography.data}` (15px/1.45) sets every figure inside a table — transit windows, container counts, share percentages. Both carry `fontFeature: "'tnum' 1"` so digits hold their column width and a stack of numbers reads as a measured instrument rather than as prose. `{typography.lane-code}` (13px, 0.1em, tabular) sets origin and destination codes such as Shenzhen (CNSZX) to Los Angeles (USLAX) in uppercase with generous tracking; this is the only uppercase text in the system besides eyebrows and footer headings.

**Tracking is non-negotiable.** Display and headings carry negative tracking (−0.005em to −0.02em) so large type stays tight; every all-caps string carries at least 0.1em (`{typography.eyebrow}` uses 0.14em, `{typography.lane-code}` 0.1em), which is the difference between a designed eyebrow and cramped amateur caps.

**Weights.** Three only: 400 for reading text, 500 for tabular data emphasis, 600 for announcements (headings, buttons, labels). Weight 700 is not in the system — if something is not loud enough, it needs space or scale, not a heavier face.

**Measure and rhythm.** Long-form prose is capped at `{spacing.prose-measure}` (≈68 characters). Nothing is justified. Supporting prose under a heading is limited to two lines; anything longer becomes a list, a table, or a card, because a buyer scanning a lane table will not read a paragraph to find the transit window.

## Layout

**Grid and container.** A twelve-column grid inside a `{spacing.container-max}` (1312px) container, gutters `{spacing.gutter-desktop}` (32px) on desktop, `{spacing.gutter-tablet}` (24px) from 640–1023px, and `{spacing.gutter-phone}` (16px) below 640px. Breakpoints: 375 (base, mobile-first), 640, 768, 1024, 1280, 1440. Dense data surfaces (lane tables, specification blocks) may span the full container; prose is capped at `{spacing.prose-measure}`; the hero splits 7/5 with the entry panel on the right at ≥1024px.

**Spacing scale.** `{spacing.base}` 8px with a `{spacing.half}` 4px micro-step, then `{spacing.xs}` 8, `{spacing.sm}` 12, `{spacing.md}` 16, `{spacing.lg}` 24, `{spacing.xl}` 32, `{spacing.xxl}` 48, `{spacing.xxxl}` 64. Section rhythm uses four role-named values: `{spacing.section-phone}` 48px, `{spacing.section-tablet}` 72px, `{spacing.section-desktop}` 96px, and `{spacing.section-feature}` 128px for the hero and the statistics band. Rhythm must vary — alternate a tight data section (48–72px) against a breathing narrative section (96–128px) so the page has tension instead of uniform gaps.

**Control and touch sizing.** `{spacing.control-height}` 48px is the default control height and `{spacing.control-height-lg}` 56px is the form field height; `{spacing.touch-target}` 44px is the floor for any interactive element, including tab pills, segmented options, accordion triggers, and the sticky-bar actions. Icon-only buttons get a 44×44 hit area even when the glyph is 20px. The WhatsApp float is 56px on `{rounded.pill}`. Navigation rows and drawer items are 48px tall.

**Mobile-first lead capture, 375px safe.** The 375px layout is fully usable with **zero horizontal overflow** — no fixed-width panels, no horizontally scrolling tables inside a page that also scrolls, no clipped hero copy, no unreachable CTA. Every multi-column block (hero, service groups, statistics, steps, spec blocks) collapses to a single column at 640px or below. Data tables do not become horizontal scrollers: below 640px each row becomes a stacked record — lane code and route as the row heading, then label/value pairs in a two-column mini-grid — with a hairline separator between records. The hero entry panel stacks directly under the hero lede with its tabs wrapping onto two rows rather than overflowing; mode tabs remain tappable at 44px.

**Persistent action on mobile.** A sticky bottom action bar (`{components.sticky-action-bar}`, 64px tall) carries three actions: Call, WhatsApp, and Quote, each at least 44px tall. The floating WhatsApp action is suppressed below 640px, where the sticky bar takes over the WhatsApp channel, so the two never overlap or collide. Above 640px the float sits 24px above the bottom-right on `{rounded.pill}` and the sticky bar is not rendered. Page content reserves `{spacing.sticky-bar-height}` of bottom padding while the bar is present so nothing is permanently hidden behind it. Desktop keeps a fixed right-hand action rail only on data-heavy routes (`/network`, `/services/:slug`), where it must not overlap table columns at any breakpoint.

**Density policy.** Tables get `{spacing.md}` cell padding, hairline `{colors.border}` row separators, `{spacing.xs}` to `{spacing.sm}` vertical rhythm inside rows, and no zebra striping — hover and selection use `{colors.primary-soft}` instead. Grouped indexes are limited to five items per group with a clear group eyebrow, because ten equivalent options in one flat grid stall a decision. Long pages introduce a new "primary" only at a real section break with its own heading and breathing room.

## Elevation & Depth

Depth here is **tonal, not cast**. Hierarchy is carried by stacking surfaces, not by shadow: `{colors.surface}` → `{colors.surface-muted}` → `{colors.surface-sunken}` → `{colors.primary-deep}` → `{colors.primary-abyss}`. A card on white reads as elevated because it is layered on a muted band with a hairline `{colors.border}` outline; a navy band reads as the deepest plane because it is the darkest surface on the page. Flatness is the identity: no card shadows, no glow, no inner shadow, no bevels, and no gradient except the hero's single-hue navy ramp.

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | `{colors.surface}`, no shadow | Default page, page-load sections |
| 1 — Layer one | `{colors.surface-muted}` or hairline `{colors.border}` | Cards in a band, table headers, alternating zones |
| 2 — Layer two | `{colors.surface-sunken}` | Media wells, track backgrounds, secondary panels |
| 3 — Navy plane | `{colors.primary-deep}` | Hero, statistics, specialist spotlight, conversion bands |
| 4 — Abyss | `{colors.primary-abyss}` | Footer and the closing band of a long page |

Shadow is reserved for elements that genuinely float above content, and it is always soft, wide, and cool-tinted rather than black: dropdown panels and the mobile drawer use `0 12px 32px rgba(7, 27, 51, 0.16)`, the sticky action bar uses an upward `0 -2px 12px rgba(7, 27, 51, 0.10)`, and the WhatsApp float uses `0 8px 20px rgba(7, 27, 51, 0.20)`. If a shadow appears anywhere else, it is a defect.

**Focus.** Because colour alone never signals state, every interactive element shows a visible focus ring on `:focus-visible`: a 2px `{colors.focus}` ring with a 2px offset in the surrounding surface colour on light backgrounds, and a 2px `{colors.focus-on-dark}` ring on navy. Both clear 3:1 against their adjacent surfaces. Removing an outline without an equivalent ring is forbidden.

**Motion.** Depth changes and reveals use a 110ms fast and 180ms base duration with `cubic-bezier(0.2, 0, 0.38, 0.9)`. Scroll-reveal is a single subtle move — 12px upward translate with an opacity ramp on section entry — and it never re-runs on the same element, never fires on the hero, and never delays content. Every transition is disabled under `prefers-reduced-motion: reduce`, where reveals resolve instantly and no element moves.

## Shapes

The shape language is **machined, near-square**. Controls are `{rounded.sm}` (2px), cards and panels `{rounded.md}` (4px), the hero entry panel and the mobile drawer `{rounded.lg}` (8px), and `{rounded.none}` (0px) for table rows, section bands, and dividers. There is exactly one rounded extreme: `{rounded.pill}` for chips, status tags, the segmented filter track and its options, and the WhatsApp float. Nothing else is a pill, and the pill is never a card, a button, or a container.

Radii are chosen by the size of the object and never mixed within one row of components: all cards in a grid share a radius, all chips in a row share a radius, all buttons on a page share a radius. Large radii on small elements, or a rounded corner paired with a coloured left-border accent, are rejected — that combination is the generic dashboard tile and carries no meaning here.

Media and content wells use `{rounded.md}` and clip their contents; images are never circular, never masked into blobs, and never used as a background behind text. Borders are 1px hairlines in `{colors.border}`, and 2px only for an active tab underline or a focused input. Dividers between table rows and list items are 1px; dividers between sections are expressed by surface change, not by a line.

## Components

**Buttons.** `{components.button-primary}` is the accent-filled conversion action — "Request a quote" — at `{spacing.control-height}` tall with `{typography.label}` text on `{spacing.md}` horizontal padding, `{rounded.sm}`, and the defined hover, active, and disabled variants. `{components.button-register}` is the deep-navy registration action for the operations portal and appears in the header, the drawer, the platform banner, and the closing band. `{components.button-secondary}` is the outlined steel action on `{colors.surface}`, and `{components.button-ghost}` is the text-weight tertiary action used for "Read more" links inside cards. `{components.button-whatsapp}` is the only green button and is used once per view. Buttons never carry icon-only meaning without an accessible name, and destructive styling does not exist in this product.

**Links and labels.** Body-copy links use `{components.link-inline}` in `{colors.primary-bright}` with a visible underline on hover; a link that sits beside a primary CTA is demoted to underlined `{colors.ink}` so the accent keeps its single job. `{components.eyebrow-label}` and `{components.eyebrow-label-on-dark}` are the wide-tracked uppercase group labels that open every section and every navigation dropdown group — these are how the page's structure is announced before any heading is read.

**Navigation.** `{components.nav-header}` is a sticky white bar with a hairline bottom border, holding the logo, grouped links, the always-visible registration button, and the hamburger below 1024px. `{components.nav-link}` and `{components.nav-link-active}` define default and current states; the current state is indicated by weight, colour, and a 2px accent-free underline — never colour alone. Dropdown panels (`{components.nav-dropdown-panel}`) open from "Freight modes" and "Specialist services", use `{components.nav-dropdown-group-label}` for the group heading and `{components.nav-dropdown-item}` for rows, are keyboard reachable with Escape to close, and are the only elements besides the drawer that may cast the floating shadow. `{components.nav-register-button}` is deliberately the only accent-filled element in the header, so the second accent use on the page stays in the hero. `{components.mobile-drawer}` is a 320px right-side panel with grouped items, both primary conversions, and the full contact set; it opens from the hamburger, traps focus while open, and closes on Escape or scrim tap.

**Hero entry panel.** `{components.hero-band}` is the navy instrument plane with `{components.hero-headline}` and `{components.hero-lede}`. The centrepiece is `{components.entity-panel}`: a white panel `{rounded.lg}` holding the five mode tabs built from `{components.entity-panel-tab}` and `{components.entity-panel-tab-selected}`, followed by `{components.entity-panel-readout}` — the one-line description of the selected mode and its recommended action. Tabs are a real tablist: arrow keys move between them, the selected tab is marked with `aria-selected`, the panel is wired to its tab, and the selection changes the readout text and the recommended action without a page load. The panel also carries the two primary actions and the WhatsApp/email pair. At 375px the tabs wrap, the readout stays fully visible, and nothing overflows.

**Chips and filters.** `{components.chip-lane}` carries UN/LOCODE-style port and lane codes in `{typography.lane-code}`; `{components.chip-status}` and `{components.chip-status-positive}` carry freight status; `{components.chip-accent}` is the single accent chip allowed per view. `{components.segmented-filter}` plus its option and selected-option states filter the services hub by mode and must announce the change in a polite live region. `{components.region-tab}` and `{components.region-tab-selected}` drive the coverage tabs on `/` and `/network`; all chips, tabs, and segmented options meet the 44px touch floor.

**Cards.** `{components.card-service}` is the base service tile with a hover state on `{colors.primary-soft}` — it carries a title, a one-line scope sentence, and a mode chip, never a price and never a decorative illustration. `{components.card-specialist}` is the navy variant for sensitive and regulated cargo. `{components.card-step}` with `{components.card-step-index}` renders the four process steps, numbering them in accent. `{components.card-stat}` and its value/label pair render the statistics band on navy with tabular figures. `{components.card-media}` is the image well used for capability and service media blocks. Cards are flat on layer one, separated by background and hairline, and never shadowed.

**Tables.** `{components.table-spec}` with `{components.table-spec-head}` and `{components.table-spec-cell}` is the specification table used on service detail routes and the "what we need from you" blocks; `{components.table-lane-code}`, `{components.table-lane-route}`, and `{components.table-lane-transit}` render network rows with lane code, route, and transit figures. Headers are uppercase `{typography.label}` in `{colors.steel}` on `{colors.surface-muted}`; numeric columns use `{typography.data}` and align consistently. Rows are 0-radius with hairline separators and a `{colors.primary-soft}` hover. Below 640px every table becomes a stacked record list with label/value pairs; a horizontally scrolling table is not an acceptable fallback. Long values wrap rather than truncate, and a missing value renders as an explicit em dash with an accessible label rather than an empty cell.

**Accordion.** `{components.accordion-item}`, `{components.accordion-trigger}`, `{components.accordion-trigger-open}`, and `{components.accordion-panel}` build the FAQ on `/faq` and the 3–4 service questions on each detail route. The trigger is a 48px button with an explicit expanded/collapsed indicator that is not colour-only; only one panel is open at a time per group; opening one closes another with the same 180ms easing.

**Forms.** `{components.input-field}`, `{components.select-field}`, and `{components.textarea-field}` are 56px, `{rounded.sm}`, on `{colors.surface}` with a 1px `{colors.border-strong}` outline; focus swaps the outline to `{colors.focus}` with the standard ring; error swaps it to `{colors.error}` and adds `{components.input-error-message}`. Labels use `{components.input-label}` with a `{components.input-label-floating}` condensed state once a field is filled, `{components.input-helper}` carries persistent guidance, and `{components.checkbox-field}` renders 24px boxes on 44px rows. Labels are always present and programmatically associated — placeholder text is never the only label. Validation runs on first blur after edit, then re-validates on input so errors clear the moment the value becomes valid; nothing fires on the first keystroke or on page load. On submit, invalid fields are listed in `{components.error-summary}` — heading-led, focusable, with in-page links to each invalid field, and deliberately without `role="alert"` to avoid double announcement. The long `/quote` form is split into three labelled fieldsets (contact details, cargo and route, service requirements) under `{components.fieldset-legend}`, with `{components.quote-progress}` showing real position; no field is re-asked once answered.

**Honest completion.** The quote and contact forms store nothing and the design must say so. On valid submit, the flow ends at `{components.form-handoff-panel}`: a plain statement that the request will be completed in the visitor's own email client or WhatsApp, the exact recipient addresses shown as copyable text, `{components.form-handoff-action}` to open the email client and a second action to open WhatsApp, and the direct telephone number. All entered values are preserved in the handoff message and remain in the form if the visitor returns, and nothing anywhere claims the request was "sent successfully" — because the site did not send it.

**Bands and global.** `{components.cta-band}` with `{components.cta-band-headline}` closes every route with quote, register, WhatsApp, and email; `{components.portal-banner}` introduces the operations portal on `/platform` and `/about`; `{components.sticky-action-bar}` with `{components.sticky-action}` carries Call / WhatsApp / Quote on mobile; `{components.whatsapp-fab}` is the desktop float; `{components.footer}` on `{colors.primary-abyss}` carries the office address, both email addresses, telephone and fax, the branch and representative offices, the portal link, the storefront link, and the ICP registration 粤ICP备17053988号, with `{components.footer-heading}` and `{components.footer-link}` inside. `{components.breadcrumb}` and `{components.breadcrumb-current}` open every service detail route.

**Empty, error, and not-found.** Every data surface renders five states — loading, empty, error, populated, and edge. Tables show a skeleton on load, an empty state with a headline, a one-line explanation and a lead-capture action when a filter returns nothing, an error state stating what failed and offering WhatsApp as recovery, and a layout that survives 200-character values and missing optional fields. The designed `*` route uses `{components.not-found-panel}` with `{components.not-found-code}` as a large `404`, a plain explanation, and the standard conversion set — a lost visitor is still a lead.

## Do's and Don'ts

### Do

- Do keep `{colors.accent}` for conversion only, capped at two visible uses per screen, with the canonical pairing of one primary CTA plus one accent marker.
- Do use `{colors.primary-bright}` for links and underline the ones that sit inside body copy.
- Do hold normal text at 4.5:1 or better and non-text UI at 3:1 or better; the palette is pre-checked, so use the tokens rather than new colours.
- Do build depth from the surface stack — `{colors.surface}` → `{colors.surface-muted}` → `{colors.surface-sunken}` → `{colors.primary-deep}` → `{colors.primary-abyss}` — and reserve shadow for the drawer, dropdown, sticky bar, and float.
- Do set every countable value in `{typography.data}` or `{typography.data-lg}` with tabular figures, and give port and lane codes `{typography.lane-code}`.
- Do add at least 0.1em tracking to any uppercase string, and negative tracking to anything above 32px.
- Do make every interactive element at least 44×44 CSS pixels, including chips, tabs, accordion triggers, and sticky-bar actions.
- Do show a visible `:focus-visible` ring on every control — `{colors.focus}` on light surfaces and `{colors.focus-on-dark}` on navy.
- Do keep the hero entry panel usable at 375px, with tabs wrapping, the readout visible, and both primary actions reachable in one thumb reach.
- Do repeat a conversion path at the end of every route, and keep register / WhatsApp / email reachable in the header, drawer, sticky bar, and footer.
- Do label every form field visibly and programmatically, validate on blur, and list invalid fields in `{components.error-summary}` on submit.
- Do present the form handoff honestly: state that the request completes in the visitor's own email client or WhatsApp, and show the recipient addresses as visible text.
- Do build trust from the verified facts — TÜV Rheinland verification, Alibaba Supplier Assessment and Onsite Check, 5.0 rating from 12 reviews, 100% on-time shipment, response within 3 hours, 21% repeat purchase, 11–50 staff, Shenzhen and Hong Kong ports, T/T terms.
- Do state scope, hubs, corridors, container types, and published transit windows precisely, because precision is the brand.

### Don't

- Don't publish, imply, or visualise any price, rate, tariff, surcharge, "from $X" figure, or cost calculator anywhere in the system.
- Don't design a pricing section, a rate table, a price chip, or a quote estimator that outputs a number — the quote form collects requirements and hands them to a human.
- Don't invent a client logo wall, a testimonial band, an award, a certification, a membership, a transit time, or a statistic that is not in the verified fact list.
- Don't add payment, cart, checkout, or booking-transaction UI; the operations portal is an external link, never an embedded flow.
- Don't embed a map or fabricate geographic coordinates.
- Don't use a two-stop "trust" gradient, or any gradient other than the hero's single-hue navy ramp.
- Don't introduce a second brand accent; `{colors.whatsapp}` is a channel identifier with an `{colors.ink}` glyph, not a general button colour.
- Don't use shadow, glow, or inner shadow on cards, tiles, or table rows.
- Don't ship a horizontally scrolling table or any element that pushes `document.scrollWidth` beyond the viewport at 375px — the 1329px-at-390px failure mode must not be reproduced here.
- Don't let the mobile sticky bar and the WhatsApp float occupy the same space; the float is suppressed below 640px.
- Don't use a button at weight 700, a fourth font family, more than fourteen typography levels, or a size that is not on the scale.
- Don't style with `:invalid` — error chrome appears only after the first blur or an attempted submit, never on page load.
- Don't render a "sent successfully" or "we'll be in touch" state for a request the site never transmitted.
- Don't remove a focus outline without providing an equivalent visible ring, and don't signal state with colour alone.
- Don't use emoji as feature icons, decorative blobs, mascot illustration, or gradient-filled placeholder blocks; use real freight imagery or a data visualisation that carries real values.
- Don't repeat a heading level within one visual region, and don't let two elements compete as the primary above the fold — the hero headline leads, everything else supports it.
