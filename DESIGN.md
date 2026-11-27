---
name: Fidelity
description: A loyalty app that feels like the friendly paper punch card of a small neighborhood shop, whatever it sells.
colors:
  ground: "#FFF5EA"
  surface: "#FFFDF9"
  sunk: "#F6E6D4"
  ink: "#5A2F1B"
  ink-2: "#8A5F48"
  ink-3: "#AD8A76"
  line: "#F0DDC8"
  line-2: "#DFC2A7"
  leaf: "#3A8347"
  leaf-mid: "#86C98A"
  leaf-soft: "#CDEBC0"
  leaf-ink: "#2C6A38"
  sun: "#F8CF5F"
  sun-soft: "#FDEDB6"
  peach: "#FBD5C5"
  peach-deep: "#F4B49C"
  butter: "#FCEBB4"
  butter-deep: "#F3D27A"
  blush: "#FBD3DA"
  blush-deep: "#F0A3B4"
  mint: "#D5EFCB"
  mint-deep: "#A9D99A"
  berry: "#E8648A"
  danger: "#B3261E"
  danger-line: "#EBC4BC"
  white: "#FFFFFF"
typography:
  hero-number:
    fontFamily: "Fredoka_700Bold"
    fontSize: "76px"
    fontWeight: 700
    lineHeight: "80px"
    letterSpacing: "-1px"
  display:
    fontFamily: "Fredoka_700Bold"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "50px"
    letterSpacing: "-1px"
  title-large:
    fontFamily: "Fredoka_700Bold"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: "42px"
    letterSpacing: "-0.6px"
  headline:
    fontFamily: "Fredoka_700Bold"
    fontSize: "30px"
    fontWeight: 700
    letterSpacing: "-0.6px"
  sheet-title:
    fontFamily: "Fredoka_700Bold"
    fontSize: "22px"
    fontWeight: 700
    letterSpacing: "-0.3px"
  card-title:
    fontFamily: "Fredoka_600SemiBold"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "26px"
  nav-title:
    fontFamily: "Fredoka_600SemiBold"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "21px"
  button:
    fontFamily: "Fredoka_600SemiBold"
    fontSize: "17px"
    fontWeight: 600
  row-title:
    fontFamily: "Fredoka_600SemiBold"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "20px"
  body:
    fontFamily: "Fredoka_500Medium"
    fontSize: "15px"
    fontWeight: 500
  small:
    fontFamily: "Fredoka_500Medium"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "17px"
  label:
    fontFamily: "Fredoka_600SemiBold"
    fontSize: "12px"
    fontWeight: 600
rounded:
  tile: "14px"
  tile-large: "16px"
  field: "16px"
  card: "24px"
  sheet: "32px"
  pill: "9999px"
spacing:
  screen: "20px"
  gutter: "16px"
  card-padding: "18px"
  card-gap: "14px"
  row: "12px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "58px"
    padding: "0 24px"
  button-leaf:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "58px"
  button-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "58px"
  button-line:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "58px"
  button-danger:
    textColor: "{colors.danger}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "58px"
  button-disabled:
    backgroundColor: "{colors.sunk}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.pill}"
    height: "58px"
  chip-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "30px"
    padding: "0 12px"
  chip-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "30px"
  chip-leaf:
    backgroundColor: "{colors.leaf-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "30px"
  chip-soft:
    backgroundColor: "{colors.sunk}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "30px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  card-pastel:
    backgroundColor: "{colors.peach}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "54px"
    padding: "0 16px"
  segmented-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "40px"
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "64px"
  raised-tab-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "76px"
  sheet:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.sheet}"
    padding: "10px 16px 16px"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "24px"
    height: "48px"
---

# Design System: Fidelity

## Overview

**Creative North Star: "The Neighborhood Punch Card"**

Fidelity looks like the paper loyalty card a small shop hands you at the counter. Warm cream paper, cocoa brown ink, soft pastel cards, and a small hand drawn picture for every shop and every reward. It is friendly and a little cute, but always easy to read in one look. The same look must fit any kind of shop: a cafe, a clothes shop, a barber, a vape shop, a pet shop. So no part of the system may assume food or coffee.

Screens are calm and roomy. One big number tells the customer where they are, and green tells them what is ready. The design says no to the cold wallet look: no grey rows, no plain thin progress lines, no blue system buttons.

The owner side uses the same paper, ink and type, with white cards and lists for fast counter work. The customer side leans on the pastel cards, tickets and drawings.

**Key Characteristics:**
- Cream ground, cocoa ink for all text and every main button.
- Pastel shop cards given in turn: peach, butter, blush, mint.
- Each color has one job: green is ready, yellow is promotions and the wheel, pink is the "you are here" pin and hearts.
- Fredoka in three weights for every text.
- Round everything: 24px cards, full pill buttons and chips, ticket cards with scalloped edges.
- Flat cards with no shadow.
- Brown outlined drawings with flat fills, and small spark marks beside titles.

## Colors

A warm paper palette: cream and cocoa, four soft pastels, and three small signal colors that each mean one thing.

### Primary
- **Cocoa Ink** (ink): every text, every main button, the round code and scan button, the chosen option of a segmented control, the outline of every drawing, the undo toast.

### Secondary
- **Leaf Green** (leaf, with leaf-mid, leaf-soft, leaf-ink): ready, reached and progress. The "Reward ready" pill (leaf-soft), the fill of the progress bar (leaf-mid), reached stops on a path, the free slot of a purchase card, the green button for acting on something ready, "See all" links (leaf-ink).

### Tertiary
- **Sun Yellow** (sun, sun-soft): promotions (the "Double points" chip) and the prize wheel. Also the default color of the spark marks and the count badge in a segmented control.
- **Berry Pink** (berry): only the "you are here" pin, the hearts, and the pointer of the prize wheel.

### Pastel fills
- **Peach, Butter, Blush, Mint** (each with a `deep` step): the fills of a customer's shop cards and reward tickets, given in turn by place in the list. The `deep` step is for edges and small parts inside drawings. Blush is also the marker stroke behind "Hi {name}" and the soft cloud behind the picture at the top of a shop or reward screen.

### Neutral
- **Cream Ground** (ground): the background of every screen and of bottom sheets, and the line between rows in a list.
- **Paper White** (surface): white cards, inputs, the tab bar pill, the progress bar track.
- **Sunk Tan** (sunk): disabled buttons, empty purchase dots, quiet chips.
- **Ink 2 and Ink 3** (ink-2, ink-3): small lines, hints, section titles, units (ink-2); placeholders, chevrons and disabled text (ink-3).
- **Line and Line 2** (line, line-2): card borders and input borders (line), outline buttons and the sheet handle (line-2).
- **Danger Red** (danger, danger-line): only delete, end and log out, and always behind a confirm alert.

### Named Rules
**The One Job Rule.** Green only means ready, reached or progress. Yellow only means promotions or the wheel. Pink berry only marks "you are here", hearts and the wheel pointer. Never use them as decoration.

**The Ink Button Rule.** Every normal main action is a cocoa pill. Green is only for acting on something ready. There is no blue and no teal anywhere.

**The Taking Turns Rule.** Pastel fills belong to shops, not to meaning. A shop gets its color from its place in the list (peach, butter, blush, mint, then again).

**The No Raw Hex Rule.** Screens and components never write a hex code. Classes use the Tailwind tokens; props that need a raw color use `colors` (drawings may also use `drawingColors`).

## Typography

**Display Font:** Fredoka Bold (700)
**Body Font:** Fredoka Medium (500)
**Label Font:** Fredoka SemiBold (600)

**Character:** One soft, round family in three weights. It reads like friendly shop lettering and stays clear at small sizes.

### Hierarchy
- **Hero number** (700, 76px, 80px line, -1px): the points beside the "you are here" marker on a path.
- **Display** (700, 44px, 50px line, -1px): the points or purchase count on a shop card, with the unit word at 20px SemiBold beside it.
- **Title large** (700, 34px, 42px line, -0.6px): customer tab titles ("My cards", "Rewards"), centered between spark marks or under the greeting.
- **Headline** (700, 30px, -0.6px): large titles of owner tab screens (28px when a tile sits beside it).
- **Sheet title** (700, 22px, -0.3px): the title of a bottom sheet.
- **Card title** (600, 22px, 26px line): the shop name on a shop card. Reward titles on tickets use 24px Bold.
- **Nav title** (600, 18px): the title of a pushed screen.
- **Button** (600, 17px): button text.
- **Row title** (600, 16px, 20px line): the name in a list row.
- **Body** (500, 15px): the default for every text.
- **Small** (500, 13px, 17px line): subtitles, hints, units and section titles, in ink-2.
- **Label** (600, 12px): chips and tab labels.

### Named Rules
**The One Door Rule.** Every text goes through `AppText`, which sets Fredoka, 15px and cocoa ink by default. Only tab labels and text inside drawings use the `fonts` names directly.

**The Steady Numbers Rule.** Points and counts use tabular digits, so a number does not jump when it changes.

**The No Shouting Rule.** No all caps, no wide letter spacing, no small labels above titles. Titles stand on their own.

## Layout

Phone only, one column. Screen content keeps a 20px side margin for titles and section titles, and lists of cards use a 16px gutter. Cards sit 14px apart and have 18px of padding inside. List rows are at least 60px high with 12px of vertical padding.

Tab screens start with their own header that includes the top safe area. Customer tabs use a centered title with sparks, or the "Hi {name}" greeting on a blush stroke above "My cards". Owner tabs use a left aligned large title. Pushed screens use a slim bar with a 44px back button and the title on the left.

The main button of a screen is pinned at the bottom, 16px from the sides, above a soft fade. One task that needs a few inputs opens in a bottom sheet, with one main button.

The tab bar is a white pill floating 16px from the screen sides, 64px high, on the cream ground. The round cocoa button in the middle (76px, with a 5px cream ring) is taller than the pill. It opens the QR code for customers and the scanner for owners.

## Elevation & Depth

The system is flat. Cards, tickets, inputs and sheets have no shadow. Depth comes from color: pastel cards and white cards sit on the cream ground, and white cards carry a thin 1.5px line. Only things that float above the screen get a soft brown shadow.

### Shadow Vocabulary
- **Raised button** (`0 8px 16px -8px rgba(90,47,27,0.7)`): the round code and scan button in the tab bar.
- **Tab bar** (`0 6px 18px -10px rgba(90,47,27,0.35)`): the floating tab bar pill.
- **Toast** (`0 14px 30px -18px rgba(90,47,27,0.45)`): the undo toast.
- **Leaf marker** (`0 6px 14px -6px rgba(58,131,71,0.7)`): the "you are here" ring on the owner's customer path.
- **Dot ring** (`inset 0 0 0 1px rgba(90,47,27,0.14)`): a thin inner ring so light color dots show on white.

### Named Rules
**The Only Floating Things Rule.** A shadow is only for something that floats: the tab bar, its round button, the toast, the path marker. A card never gets a shadow.

## Shapes

Everything is round and soft. Cards have 24px corners. Buttons, chips, the tab bar, segmented controls and progress bars are full pills. Inputs have 16px corners. Icon tiles have 14px corners (16px at the large size). Bottom sheets have 32px top corners and a small 40px handle.

Borders are 1.5px everywhere. Reward tickets and the QR code card are cut like paper tickets: round corners with small half circle bites along the sides (a reward) or the top and bottom (the code).

Drawings sit on a 96 by 96 grid with one round cocoa outline (3px, round caps and joins) and flat fills from the palette. Spark marks are three short round strokes that fan out away from a title or a drawing.

## Components

### Buttons
Big, round and sure of themselves.
- **Shape:** full pill, 58px high, 24px side padding, 17px SemiBold text, optional 22px icon, optional small second line.
- **Primary:** cocoa fill, white text. Every normal action.
- **Leaf:** green fill, white text. Only for acting on something ready.
- **White:** white fill, cocoa text. Used on a colored area.
- **Line:** no fill, 1.5px line-2 border, cocoa text. A quiet second action.
- **Danger:** no fill, 1.5px danger-line border, red text. Delete, end, log out, always after a confirm alert.
- **Pressed / Disabled:** pressed drops to 80% opacity. Disabled turns sunk tan with ink-3 text instead of fading.

### Chips
- **Style:** 30px pill, 12px side padding, 12px SemiBold label, optional 14px icon.
- **Tones:** ink (default), sun (promotions only), leaf-soft ("Ready"), sunk ("Paused" and other quiet states), outline (neutral info).
- The "Reward ready" pill on a shop card is a larger 34px leaf-soft pill with 16px text.

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** white with a 1.5px line border, or a pastel fill with no border.
- **Shadow Strategy:** none (see Elevation).
- **Internal Padding:** 18px on shop cards and tickets.
- **Lists:** a white card holding rows, split by a 1px cream line.

### Inputs / Fields
- **Style:** bold 13px label above, 54px white box, 16px corners, 1.5px line border, 16px Medium text, ink-3 placeholder, small ink-2 hint below.
- **Focus:** the border turns cocoa.
- **Stepper:** minus and plus in 44px cream circles around a typed number.

### Navigation
- **Tab bar:** floating white pill, cocoa active labels, ink-2 inactive labels, 12px SemiBold.
- **Raised tab button:** 76px cocoa circle with a 30px white icon and a cream ring, floating over the pill.
- **Segmented control:** white pill with a thin line; the chosen option is a 40px cocoa pill with white text; counts sit in a small sun-soft circle.
- **Nav bar:** 48px row, 44px back button, 18px title with an optional 13px subtitle.

### Shop Card (signature)
A pastel card per shop: shop name, the huge points number with the unit beside it, the shop drawing (92px) on the right with a cocoa spark, then either a green "Reward ready" pill or a green progress bar with the distance to the next reward. A purchase card shows a row of dots instead.

### Reward Ticket (signature)
A pastel ticket with scalloped sides in the shop's color: the reward drawing, a thin divider, the reward title and shop name, then a "Show my code" button when ready or the progress toward it.

### Path (signature)
The way to rewards as a line of stops. Reached stops are green checks, the next ones are open circles, and "you are here" is the pink pin (customer) or a white marker with a green ring and the hero number (owner).

### Progress
- **Progress bar:** 14px white pill track with a faint ink border and a leaf-mid fill.
- **Purchase dots:** one dot per purchase, cocoa when done, sunk when not, and a green ringed free slot at the end that fills green when the card is full.

### Undo Toast
A floating cocoa pill above the footer button with white text and a soft white "Undo" pill inside. It fades in and leaves by itself after 8 seconds.

### Drawings
Small kawaii pictures, picked by the owner for the shop and its rewards. The list starts with ones that fit any shop (shop, bag, gift, tag, star), then pictures by kind of shop (clothes, phones, books, barber, nails, flowers, cars, pets, gym, vape, food).

## Do's and Don'ts

### Do:
- **Do** put every text through `AppText` and use the Fredoka weights only.
- **Do** make every normal main action a 58px cocoa pill.
- **Do** keep green for ready, reached and progress, yellow for promotions and the wheel, berry for the pin and hearts.
- **Do** give shops their pastel by place in the list with `pastelTone`.
- **Do** give every shop and reward a drawing on the 96 grid with the cocoa outline.
- **Do** use 24px corners on cards and full pills on buttons and chips.
- **Do** use tabular digits for points and counts.
- **Do** take raw colors from `colors` and never write a hex in a screen or component.

### Don't:
- **Don't** add shadows to cards. Only the tab bar, its round button, the toast and the path marker float.
- **Don't** use blue, teal or grey system colors.
- **Don't** use green, yellow or berry as decoration.
- **Don't** pick a drawing or a word that assumes a cafe when the shop could sell anything.
- **Don't** use red outside delete, end and log out, and never without a confirm alert.
- **Don't** use all caps, wide letter spacing, or small labels above titles.
- **Don't** use photos or emoji in place of the drawings.
