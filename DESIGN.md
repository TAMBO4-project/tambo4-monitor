# TAMBO-4 Monitor design contract

This document is authoritative for frontend visual work. Scientific behavior is governed by the existing tested aggregation, timestamp, availability, provenance and exact-publication contracts; visual changes must preserve those contracts.

## Intent and references

A restrained scientific instrument interface: current experiment state first, exact evidence accessible, clear actions, readable numbers and modest density. Study [approved Geist reference](https://designmd.app/library/geist/), [official Geist introduction](https://vercel.com/geist/introduction) and [typography](https://vercel.com/geist/typography). These were accessible during UI-6.

Adapt Geist's neutral surfaces, thin rules, precise 6/8/12 px geometry, Sans/Mono pairing and consistent component states. Use TAMBO-4 branding, blue interaction and scientific status semantics. Do not copy Vercel branding/marketing composition, hero type, decorative gradients/grain, React/Tailwind requirements or frameworks. This remains static HTML/CSS/Vanilla JavaScript with repository-relative assets.

## Tokens and typography

`design-tokens.css` owns reusable colors, spacing, geometry, typography, series colors and motion tokens. `styles.css` owns component composition and responsive rules. JavaScript charts read tokens rather than hardcode theme colors.

| Semantic role | Light | Dark |
|---|---|---|
| Background / surface | #FAFAFA / #FFFFFF | #0A0A0A / #141414 |
| Border | #E4E4E7 | #2A2A2A |
| Text / secondary | #18181B / #71717A | #FAFAFA / #A1A1AA |
| Interaction | #2563EB | #60A5FA |
| Success / warning / error | #15803D / #B45309 / #DC2626 | #4ADE80 / #FBBF24 / #F87171 |

Structural rules can be subtle; identifiable control boundaries use stronger `--control-border`. Blue selected backgrounds, focus rings and pressed outlines are separate from operational colors. Additional named tokens cover elevation, hover, disabled state, tables, map, warning/error surfaces, chart grid/axis/series, missing and partial observations. Avoid raw colors outside the token file.

Locally hosted **unmodified Geist Sans and Geist Mono variable WOFF2**, approximately 138 KiB combined, use SIL OFL 1.1. Include `assets/fonts/OFL.txt` and pinned source/revision/SHA256 in `assets/fonts/README.txt`. Font display is swap. No third-party runtime font requests. Korean falls back to locally installed Noto Sans KR, Malgun Gothic, Apple SD Gothic Neo or system sans; do not download a large Korean font bundle. Spanish glyphs are supported. Never subset or modify font files without reviewing OFL requirements.

Body 14 px, controls 13–14 px, metadata 12–13 px, sections 17 px, page titles 28 px (24 mobile), KPI 32 px (28 mobile). Use 1.5 body line height, semibold headings, tabular numerals and Mono for IDs/measurement timestamps. No metadata below 12 px. Chart labels must be legible at their actual displayed size, not only their SVG viewBox size.

Spacing scale: 4/8/12/16/20/24/32/40 px. Standard card radius 12 px, controls 6 px, inset surfaces 8 px. Use borders before shadows; popovers may have restrained elevation. Controls 40 px desktop, 44 px mobile where practical. No arbitrary pill treatment.

## Shell and responsive composition

One compact TAMBO-4 masthead, language/theme controls, separate automatic telemetry polling information, and exactly three readily visible hash destinations. Current navigation uses an underline plus text contrast, not color alone. All page titles occupy the same position. Maximum content width 1680 px; fluid grids and 32/20/16/12 px gutters adapt to available width.

At >=1200 px, Overview places acquisition, detectors and latest dataset alongside one another; today's science retains the full width. The detector grid is 2×2 in compact desktop columns, four across at >=1440 px. At smaller desktop/tablet widths, operational sections share space and latest remains full width. Below 768 px, preserve semantic order with compact stacked sections. Summary pair/triple/quad groups remain explicit; all eleven combinations stay accessible. Analysis preserves Dataset → Mode → Detectors → Visualization → Result. Map is secondary/collapsible and remains synchronized with buttons. Existing iframe sandbox must never be relaxed for styling.

Content-driven breakpoints: 1440, 1200, 1024, 768 and 360 px. Verify 320×568, 390×844, 768×1024, 844×390, 1280×900, 1440×900, 1920×1080 and 200% zoom. Native inputs/selects and long Korean/Spanish labels must wrap safely. Dense charts/tables may scroll internally; never clip or truncate scientific records to eliminate scrolling. Avoid fixed page heights and nested plot viewport scrolling. Embedded historical plots retain Open full plot when intrinsic titles/layout cannot fit safely.

## Components

- **Actions:** neutral bordered secondary controls; blue outline/text for prominent actions. Text buttons for secondary actions. Selected segment/control uses blue outline/background plus aria-pressed; never universal green. Clear hover/pressed/focus/disabled states, without opacity-only unreadability.
- **Native fields:** visible label, consistent height/radius and contrasting boundary. Date inputs retain native accessibility. Checkboxes use blue and readable text. Detector A/B/C/D buttons have accessible pressed states; unavailable channels have dashed boundaries and existing availability semantics.
- **Sections/KPIs:** surface and thin structural rules; avoid card-inside-card chains. KPI count prominent, unit/coverage nearby, scientific qualifications retained. Overview unavailable inclusive values may use an accessible em dash with one section-level explanation instead of eleven large repeated messages.
- **Metadata:** essential identity/quality visible. Native details for long provenance or policy explanations. Include clear summary labels, keyboard behavior and accessible expanded state. Do not hide important errors solely inside details.
- **Tables:** aligned headings, right-aligned numeric count, Mono identity/time, 12–13 px labels, adequate row padding, restrained row hover and native details for full provenance. Internal horizontal scrolling allowed.
- **Export:** native details disclosure with summary action and three existing buttons; Escape closes and restores focus, outside activation closes. Preserve disabled original inclusive export for exclusive series, and show its reason. No CSV schema/content/filter changes for presentation.
- **Loading/empty/error:** explicit text/status announcements; unavailable is never zero. No decorative skeleton implies actual scientific values.

## Scientific visualization and status

Counts only until authoritative valid exposure exists. Keep inclusive subset candidates separate from exclusive multiplicity events. Never sum inclusives into unique events. Preserve full-chunk assignment by authoritative measurement start in America/Lima, partial boundary semantics, 90-day/2160-hour handling, publication deduplication, configuration filtering and exact drill-down.

Separate cards for total, maximum, mean per valid chunk/hour/day bucket and usable/unavailable chunk coverage. Null buckets are excluded from mean; confirmed zero included. Full explanatory and provenance text stays accessible. Mixed configurations remain explicitly exploratory, unknown provenance labeled. Table visibility filters do not change chart totals.

Integer count-axis ticks must be integer **positions and labels from the same value**. Never round labels independently of positions, and never use compact notation that alters a small integer label. Use distinct theme-aware series colors and text legends; keyboard/title inspection names the series and exact count. Selected interval is blue; amber means partial coverage. Confirmed zero (0/hollow), no records (×), unavailable (?), invalid timing (T), calibration unverified (C), partial (dashed) remain textually distinguishable. Missing periods do not prove detector downtime. No interpolation across gaps, no count-up animation, no changed values to simplify a chart.

Acquisition uses the established six states and freshness evaluator. Green is verified running/receiving; amber waiting/stopping/partial; red actual error/invalid. Stale Running must become unverified current status with separate last-confirmed text. HTTP connectivity and temperature availability are not acquisition proof. No fabricated rates, exposure, progress or pending counters.

## Accessibility and UI-7 motion preparation

Target applicable WCAG 2.2 AA contrast (4.5:1 normal text, 3:1 large text and control indicators). Verify both themes. Preserve logical source/focus order, accessible labels/status messages, hash history, hidden-page behavior and native disclosures. Focus outline 2 px with 3 px offset. Do not claim certification from automated checks. Test keyboard navigation, chart activation, export disclosure, 200% zoom and translated wrapping.

UI-7 motion: page 200 ms (fade and 5 px entrance), navigation 190 ms, hover 140 ms, press 90 ms, detector 120 ms, expand/content entrance 200 ms, Export popover 120 ms, theme 180 ms, tooltip 100 ms. Easing `cubic-bezier(.2,.8,.2,1)`. `motion.js` owns presentation only: immediate route activation, cancellable entering-view Web Animations, one transform-only indicator, coalesced resize/font/language alignment and a bounded theme-class cleanup timeout. No new polling or idle animation loops. Initial load, repeated active-route selection and data refresh do not replay page entrance; rapid route changes cancel obsolete effects. CSS underline remains the fallback when the controller is unavailable.

Native details state changes are immediate. Animate content entrance through `::details-content` where supported (direct-child fallback), never fragile height scripts or delayed close. Export retains native keyboard/outside/Escape behavior; collapsing a focused disclosure restores summary focus. Theme transitions target body and named surfaces/components, not the complete DOM. No initial theme-transition class is applied. Plot iframe theme synchronization/security remains unchanged.

Reduced-motion sets every motion token to zero and disables CSS/pseudo-element animation and transitions. Live preference changes also cancel owned Web Animations and theme cleanup; functionality stays the same. Never animate counts, whole-page telemetry refresh, scientific result arrival or bar heights. Selected partial chart buckets retain blue interaction plus the amber dashed partial outline. Loading uses real localized state text/aria-busy and static accents, with no fabricated skeleton numbers. Screen-reader coverage must distinguish accessibility-tree inspection from manual assistive-technology testing; headless keyboard zoom probing must not be reported as browser-menu zoom when it has no effect.

## Reject these patterns

Excessively small text, oversized empty banners, green active controls, amber selected bars, repetitive unavailable paragraphs, decorative badges for every field, inaccessible custom dropdown replacements, clipped navigation, page-level table overflow, redundant archive/iframe loads on visual changes, scientific data removal to fit a viewport, external font dependencies, new frontend frameworks, and unsafe iframe access.
