---
name: Lazunova
description: Lazu's link hub and stream waiting room in the Hắc Kim · Kiếm Nguyệt brand. Obsidian ground, gold hairline frames with tick corners, a metallic Phudu headline.
colors:
  gold: "#D9B66A"
  gold-hi: "#ECD08F"
  gold-deep: "#9E7528"
  live: "#E0614A"
  bao: "#7CC8FF"
  huyen: "#B894FF"
  orb-indigo: "#5B6FD6"
  orb-bronze: "#C39D50"
  bg: "#07070A"
  panel: "#121117"
  panel-2: "#17151C"
  cream: "#F4E7C6"
  ink: "#ECE6D8"
  muted: "#A59E8F"
  line: "rgba(217, 182, 106, 0.22)"
  line-hi: "rgba(217, 182, 106, 0.58)"
typography:
  display:
    fontFamily: "Phudu, Barlow, sans-serif"
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Phudu, Barlow, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  title:
    fontFamily: "Phudu, Barlow, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    letterSpacing: "0.03em"
  numeral:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-strong:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    letterSpacing: "0.02em"
  meta:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    letterSpacing: "0.02em"
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.16em"
  label-unit:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.2em"
  button:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  cell-gap: "8px"
  frame-inset: "10px"
  stack-sm: "12px"
  stack-md: "16px"
  panel-inset: "20px"
  stack-lg: "22px"
  stack-xl: "30px"
  section: "40px"
  column-gap: "48px"
components:
  schedule-line:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
  live-dot:
    backgroundColor: "{colors.live}"
    rounded: "{rounded.full}"
    size: "9px"
  avatar:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.full}"
    padding: "2px"
    size: "44px"
  countdown-cell:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.cream}"
    typography: "{typography.numeral}"
    rounded: "{rounded.none}"
    padding: "12px 0 10px"
  progress-track:
    backgroundColor: "{colors.gold-deep}"
    rounded: "{rounded.none}"
    height: "3px"
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "58px"
  links-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.cream}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    padding: "16px 20px 12px"
  link-row:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    padding: "8px 20px"
    height: "60px"
  about-block:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
---

# Design System: Lazunova

Source of truth for every token below: the brand system **Hắc Kim · Kiếm Nguyệt** (`lazunova-project/assets/motion-pack/DESIGN-SYSTEM-MOTION.md`, section 1, "Brand & Visual Tokens"). That document specifies the system for the Remotion stream screens; this file records how the web page `index.html` resolved it. Where the two differ, the web values here are what shipped, and the difference is named in place.

## Overview

**Creative North Star: "The Moonlit Weapon Frame"**

The brand describes its graphic language as a gacha weapon frame: 1px gold borders, ticked corners, rarity diamonds and a nebula moon ring. Its motion brief reads, in translation, "sharp as twin blades, soft as the night moon." The web system takes both halves literally. Every container is a dark slab outlined in a gold hairline with L-shaped ticks at its corners, the way a game shows a weapon card. Behind the content, a moon astrolabe of thin gold rings turns very slowly around Lazu's model art. Entrances arrive quickly and settle without bounce; ambient loops are slow enough to read as stillness.

The ground is always obsidian. The brand's hard rule is "Midnight Comfort": viewers arrive around 22:00 on Fridays and Saturdays in dark rooms, so there is no light mode, no white flash, no strobe. Density is low and vertical: one column on phones, two on desktop, with gold doing structural work (lines, ticks, icons, the one primary button) rather than filling surfaces. Color beyond gold appears only as status (the LIVE red dot) and as tiny rarity sparks.

The brand's own refusals are binding: no Chinese characters, no red seal stamps, no ornate classical pattern. The graphic vocabulary is the weapon frame and the moon, nothing older.

**Key Characteristics:**
- Obsidian ground (#07070A) with two faint ambient glows: indigo top right, bronze bottom left.
- 1px gold hairline frames with gold L-ticks at the corners; tick size scales with the surface's importance.
- Square corners everywhere except two circles: the avatar and the LIVE dot.
- Exactly two type families: Phudu for display, Barlow for everything else, including digits.
- One metallic gradient headline per page; everything else is flat color.
- Decisive, no-overshoot entrances on one shared ease; ambient loops of 5s to 90s.

## Colors

A near-black, faintly violet ground carrying one metal (gold in three tones), two warm creams for text, one status red, and two rarity hues used as sparks only.

### Primary
- **Kim Gold** (#D9B66A): the structural metal. Frame ticks, countdown-cell ticks, platform icons, link arrows, astrolabe rings, the primary button's body, focus outline base. On obsidian it reads at 10.4:1.
- **Gold Highlight** (#ECD08F): the lit edge of the metal. Top stop of the button gradient, links-panel corner ticks, hover state of platform icons, the focus ring (2px, 3px offset), the bright end of the progress fill.
- **Deep Bronze Gold** (#9E7528): the shadowed edge. Bottom stop of the headline gradient, dark end of the progress fill, scrollbar thumb track color.

### Secondary
- **LIVE Red** (#E0614A): status only. The LIVE dot in the header schedule line and in the live-window note, with a soft 18% ring around it. Never text, never a border, never a button.

### Tertiary
- **Bảo khí Azure** (#7CC8FF): rarity accent. A 6px square spark rotated to a diamond, and the small diamond that marks a special stream.
- **Huyền khí Violet** (#B894FF): rarity accent. A 6px spark, nothing else.
- **Night Indigo orb** (#5B6FD6) and **Warm Bronze orb** (#C39D50): atmosphere only. They appear as large radial glows at 16% and 13% opacity in the page background and as the inner tint of the moon halo. Never as solid fills.

The brand defines six rarity tiers (Phàm, Linh, Bảo, Huyền, Tiên, Thần). The web page uses only Bảo and Huyền, which match Lazu's eyes and hair highlight. The other four are not part of the web system until a surface needs them.

### Neutral
- **Obsidian** (#07070A): the only page ground; also the button's text color, so the gold slab reads as cut metal with dark lettering.
- **HUD Panel** (#121117): surface of cells and the links panel (the panel sits at 72% opacity so the glows show through).
- **HUD Panel Lift** (#17151C): top stop of the countdown-cell gradient, one step lighter than the panel.
- **Moon Cream** (#F4E7C6): headings, countdown digits, the schedule line, the top of the headline gradient.
- **Parchment Ink** (#ECE6D8): running text and link names (15:1 on the panel).
- **Ash Muted** (#A59E8F): secondary text: handles, units, local-time line, lore paragraph, footer, the "GMT+7" tail (7.6:1 on obsidian).
- **Gold Hairline** (rgba(217, 182, 106, 0.22)): default 1px rule. Page frame, cell borders, link-row dividers, the about-block top rule.
- **Gold Hairline Lit** (rgba(217, 182, 106, 0.58)): the stronger rule for the links panel border and the desktop schedule divider.

### Named Rules
**The Gold-Is-Structure Rule.** Gold draws lines, ticks, icons and the one primary button. It never fills a panel, a cell or a background.

**The Spark-Only Rarity Rule.** Bảo khí and Huyền khí appear only as sparks of 6px or less and as the special-stream diamond. They are never text, borders or fills.

**The One Red Rule.** LIVE red marks live status and nothing else.

## Typography

**Display Font:** Phudu (with Barlow, sans-serif)
**Body Font:** Barlow (with system-ui, sans-serif)

**Character:** Phudu at 900 is tall, narrow and caps-only, which gives headlines the stamped authority of a game title card. Barlow is a plain, slightly technical grotesque that handles Vietnamese marks cleanly and sets digits evenly. Both load from Google Fonts with Vietnamese support; the brand mandates exactly these two families.

### Hierarchy
- **Display** (Phudu 900, clamp(4.25rem, 19vw, 6rem), line-height 0.96, tracking 0.005em): the single page headline ("Sắp lên sóng", or "Tới giờ live!" during the live window), two lines, balanced. Filled with the metallic gradient: cream from 18%, gold at 68%, deep bronze at 100%, top to bottom. Carries 0.08em of top padding so Vietnamese stacked marks clear the line box.
- **Headline** (Phudu 700, 1.15rem, tracking 0.08em, uppercase): the links-panel heading.
- **Title** (Phudu 700, 1.3rem, tracking 0.03em): the character name in the about block.
- **Numeral** (Barlow 600, clamp(2rem, 9vw, 2.6rem), line-height 1, tabular figures): countdown digits, in Moon Cream.
- **Body** (Barlow 400, 1rem, line-height 1.55, max 52ch): the lore paragraph; the live-window note runs at 1.05rem, line-height 1.5, max 34ch.
- **Body Strong** (Barlow 700, 1.05rem, tracking 0.02em): platform names in link rows.
- **Meta** (Barlow 600, 0.95rem, tracking 0.02em): the next-stream date line; its local-time companion drops to Barlow 500, 0.875rem, Ash Muted.
- **Label** (Barlow 600, 0.75rem, tracking 0.16em, uppercase): the header schedule line.
- **Label Unit** (Barlow 600, 0.72rem, tracking 0.2em, Ash Muted): the unit under each countdown digit (Ngày, Giờ, Phút, Giây), sentence case.
- **Button** (Barlow 700, 1rem, tracking 0.14em, uppercase): the primary button label.

The brand's guidance for two-line Vietnamese display on stream screens is line-height 1.08 or more. The web build runs 0.96 with 0.08em top padding; this holds because Phudu is caps-only with no descenders, so the marks on the second line sit in the empty space below the first line's baseline. Any display face or size change re-tests this against "SẮP LÊN / SÓNG".

The stream screens set a small Phudu 400 line above the headline. The web system does not: the display headline stands alone at the top of the content column.

### Named Rules
**The Two-Family Rule.** Phudu and Barlow, nothing else. Digits, labels and buttons are Barlow; Phudu is reserved for headings.

**The Metallic Headline Rule.** The page's one display headline takes the cream-to-gold-to-bronze gradient fill; this is the brand's pinned treatment for title lines. No other text on the page uses gradient fill.

**The Even Digits Rule.** Any changing number is Barlow with tabular figures, so a ticking countdown never shifts width.

## Layout

A single centered column up to 1240px wide, gutters of clamp(24px, 6vw, 56px), 30px top padding and 40px bottom padding on phones. The whole page sits inside a fixed hairline frame inset 10px from the viewport.

**Phone (below 960px):** header row (wordmark and schedule line stacked on the left, avatar on the right), then a 340px art stage that bleeds to the viewport edges with the model and halo pushed off the right edge, then the content block pulled up 132px so the headline overlaps the bottom of the art. A bottom-and-left scrim fades the art into obsidian under the headline. Then the four countdown cells in a 4-column grid with 8px gaps, the progress track, the date line, the full-width button, the links panel, the about block and the footer.

**Desktop (960px and up):** two equal columns with a 48px gap. Content and the links panel sit in the left column, capped at 540px. The art stage moves to the right column, spans both content rows, becomes sticky at the top, and grows to the viewport height (900px max) with a 640px halo and a 760px model that overflow toward the right edge. The header spans both columns and its brand group goes horizontal, with a lit-hairline divider before the schedule line. The headline is fixed at 6rem.

**Vertical rhythm:** 22px between the headline group, countdown and button; 16px from cells to track; 12px to the date line; 30px to the links panel; 40px to the about block (which opens with a hairline rule and 28px padding); 36px to the footer. Rows inside the panel are 60px minimum with 14px internal gaps.

## Elevation & Depth

Depth comes from tonal layering and light, not from stacked shadows. Surfaces are flat panels a step lighter than obsidian, outlined in gold hairlines. The sense of space comes from the two ambient glows, the moon halo's radial glow behind the art, the scrims that fade the art into the ground, and the drop shadow under the model. The only element that casts a UI shadow is the primary button, which reads as a gold slab resting slightly above the page.

### Shadow Vocabulary
- **Slab rest** (`box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 246, 223, 0.7)`): the primary button at rest; a tight, dark underside plus a bright top bevel.
- **Slab lift** (`box-shadow: 0 18px 30px -12px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 246, 223, 0.7)`): the primary button on hover, paired with a 2px rise.
- **Model drop** (`filter: drop-shadow(0 24px 40px rgba(0, 0, 0, 0.7))`): separates the character art from the halo.
- **Live ring** (`box-shadow: 0 0 0 4px rgba(224, 97, 74, 0.18)`; 3px in the header): a soft halo around the LIVE dot.

### Named Rules
**The Hairline-Not-Shadow Rule.** Panels and cells are separated from the ground by a gold hairline and a tonal step, never by a drop shadow. Shadow is reserved for the one primary button and the character art.

## Shapes

Square corners (0px) on every rectangle: cells, the links panel, link rows, the button, the progress track, the page frame. Corners are marked, not rounded: each framed surface carries gold L-ticks drawn over its hairline border, and the tick grows with the surface's role.

- **Page frame:** 16px ticks, 1px stroke, Kim Gold, all four corners.
- **Links panel:** 12px ticks, 2px stroke, Gold Highlight, top-left and bottom-right.
- **Countdown cell:** 6px ticks, 1px stroke, Kim Gold, top-left and bottom-right.

Circles (9999px) are reserved for the avatar and the LIVE dot. Diamonds (a square turned 45 degrees) are the brand's rarity mark: the halo's cardinal points, the sparks, the special-stream marker and the head of the progress fill.

### Named Rules
**The Tick Corner Rule.** A framed surface gets a hairline border plus gold corner ticks, never a border radius. Bigger surface, bigger tick.

## Components

### Header Schedule Line
Quiet, always-on statement of when Lazu streams.
- **Style:** Label type in Moon Cream, uppercase, no wrap: a LIVE dot (7px, 3px ring), then "Live Thứ 6 & Thứ 7 · 22:00", then "GMT+7" in Ash Muted.
- **Placement:** under the gold wordmark on phones; beside it on desktop, after a 1px lit-hairline divider with 20px padding.
- **Avatar:** 44px circle, 1px Kim Gold border, 2px HUD Panel padding ring, top right of the header.

### Countdown Cells
The page's signature: four HUD cells counting to the next stream.
- **Shape:** square, 1px Gold Hairline border, 6px Kim Gold ticks at top-left and bottom-right.
- **Background:** vertical gradient from HUD Panel Lift to HUD Panel.
- **Content:** Numeral digits in Moon Cream over a Label Unit in Ash Muted, centered; padding 12px top, 10px bottom.
- **Grid:** four equal columns, 8px gaps, full content width.
- **Progress track:** 3px bar at 16% gold, filled left to right with a Deep Bronze to Gold Highlight gradient; the fill ends in an 8px pale-gold diamond head. Width updates each second on a 1s linear transition.
- **Special stream:** when the next stream is special, a line in Gold Highlight (Barlow 600, 0.95rem) with a 12px Bảo khí diamond names it between the headline and the cells.
- **Live window:** cells and track are removed and replaced by a note led by the LIVE dot.

### Buttons
One button, and it is gold.
- **Shape:** square corners, 58px tall, full width of the content column.
- **Primary:** vertical metallic gradient Gold Highlight to Kim Gold at 55% to a darker gold at the base, Obsidian label in Button type, 22px platform icon in currentColor, 12px gap, Slab rest shadow.
- **Hover:** rises 2px and takes Slab lift; a pale diagonal sheen sweeps across left to right over 0.7s.
- **Active:** returns to rest position at 95% brightness.
- **Focus:** the global 2px Gold Highlight outline at 3px offset.
- There is no secondary or ghost button; all other destinations are link rows.

### Links Panel
A framed list of every other platform.
- **Container:** square, 1px Gold Hairline Lit border, HUD Panel at 72% opacity, 12px/2px Gold Highlight ticks at top-left and bottom-right. Heading in Headline type, Moon Cream, padded 16px 20px 12px.
- **Rows:** four-part grid (24px icon, name, handle, 18px arrow) with 14px gaps, 60px minimum height, 8px 20px padding, a Gold Hairline divider above each row. Icon in Kim Gold at 22px; name in Body Strong Parchment Ink; handle in Barlow 500 0.9rem Ash Muted, right-aligned; arrow stroked in Kim Gold at 1.6px.
- **Hover:** row fills with 8% gold; icon brightens to Gold Highlight; arrow slides 4px right. All on 0.25s to 0.3s with the shared ease.
- **Focus:** the gold outline drawn inside the row (-2px offset) so it never clips against the panel border.

### About Block
A short character card closing the page.
- **Layout:** 72px emblem beside the text, 18px gap, opened by a Gold Hairline top rule with 28px padding.
- **Type:** name in Title type, Moon Cream; lore in Body, Ash Muted, max 52ch.

### Page Frame and Atmosphere
- **Frame:** a 1px Gold Hairline rectangle inset 10px from the edges of the page, with 16px Kim Gold ticks at all four corners. It never takes pointer events.
- **Ground:** obsidian plus two radial glows: Night Indigo at 16% from the top right, Warm Bronze at 13% from the bottom left.
- **Moon halo:** behind the model, an SVG astrolabe: a radial glow disc (bronze to indigo to transparent), a thin outer ring, a dashed ring with four cardinal diamonds, and an inner solid ring with four axis ticks, all in Kim Gold at 30% to 70% opacity.
- **Sparks:** five 6px squares turned to diamonds (gold, gold highlight, Bảo khí, Huyền khí), fixed in the background, twinkling.

### Motion
"Sharp as twin blades, soft as the night moon." The brand's springs (slash, editorial, sparklePop) resolve on the web to one curve: `cubic-bezier(0.16, 1, 0.3, 1)`, a fast start with a long, bounce-free settle.
- **Entrance (once, on load):** the model rises 24px out of an 8px blur over 1.1s (0.15s delay); the headline is cut in left to right by a clip-path wipe with a 12px slide over 0.9s (0.35s delay); the four cells lift 10px in sequence at 60ms intervals from 0.5s; the halo's outer ring draws itself over 1.8s.
- **Ambient loops:** dashed halo ring turns once per 90s, inner ring once per 60s in reverse; sparks twinkle on a 5s cycle with staggered phases.
- **State:** hovers run 0.25s (sheen 0.7s, arrow 0.3s) on the shared ease.
- **Gating:** entrance motion runs only when the page opens visible and the visitor has not asked for reduced motion. Under `prefers-reduced-motion: reduce`, every animation and transition is off.

## Do's and Don'ts

### Do:
- **Do** keep Obsidian (#07070A) as the only page ground; every surface is dark (the brand's Midnight Comfort rule).
- **Do** outline every framed surface with a 1px gold hairline and gold L-ticks at its corners, sized to its role (6px cells, 12px panel, 16px page frame).
- **Do** set every changing number in Barlow 600 with tabular figures.
- **Do** give the Phudu display headline 0.08em of top room for Vietnamese marks, and re-test two-line stacking whenever its size or line height changes.
- **Do** use `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and state changes, and keep ambient loops slow (5s sparks, 60s to 90s rings).
- **Do** gate entrance motion on the page being visible at load and switch all motion off under reduced-motion.

### Don't:
- **Don't** use Chinese characters, red seal stamps or ornate classical patterns (brand hard rule).
- **Don't** flash white or strobe light; nothing bright crosses the whole screen.
- **Don't** add a third type family.
- **Don't** round the corners of cells, panels, rows or the button; only the avatar and the LIVE dot are circles.
- **Don't** use Bảo khí or Huyền khí for text, borders or fills; they are sparks.
- **Don't** use LIVE red for anything but live status.
- **Don't** apply gradient text anywhere except the single display headline.
- **Don't** separate panels from the ground with drop shadows; use the hairline and the tonal step.
