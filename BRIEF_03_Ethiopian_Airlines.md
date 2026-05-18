# DESIGN BRIEF — Ethiopian Airlines Website Redesign
> This file is a brief for the AI design agent using Impeccable + OpenCode.
> Read this fully before starting. Then run `/impeccable craft` to begin.

---

## PROJECT OVERVIEW

**Client:** Ethiopian Airlines
**Current Website:** https://www.ethiopianairlines.com
**Location:** Addis Ababa, Ethiopia — Africa's largest airline by fleet and revenue
**Type:** National Carrier — Full-service international airline
**Goal:** Redesign the website to be faster, more consistent, and easier to use —
particularly for passengers completing bookings and check-ins on mobile devices.

---

## WHO USES THIS WEBSITE

- **Travellers booking flights** — the primary and most critical user group
- **Business travellers** managing bookings, upgrades and ShebaMiles points
- **Tourists** exploring African and international destinations
- **Passengers about to fly** urgently looking for check-in or flight status
- Users are split between **desktop (booking)** and **mobile (check-in, status)**
- International passengers from Europe, Asia, the US and the African diaspora visit regularly

---

## WHAT TO KEEP (Strengths — Do Not Remove These)

- Flight search widget — front and centre on the homepage; keep this position
- Step-by-step booking flow structure — it works logically; improve the UI not the logic
- Destination photography — beautiful images of African cities and landscapes
- Multi-language support — essential for international passengers, keep it
- ShebaMiles frequent flyer section — keep it accessible from the main navigation

---

## WHAT TO FIX (Weaknesses — These Must Be Solved in the Redesign)

### Fix 1 — Online Check-In Is Hard to Find
**Where to point on the current site:** Open the homepage navigation — show the
audience that "Check-In" is not in the primary menu. Ask them to find it. Show
how it is tucked under a secondary or dropdown menu that requires hovering or
scrolling to discover.
**Where to point on the redesign:** Point immediately to the slim top bar at the
very top of every page — show "Check-In | Flight Status | Manage Booking" as
three always-visible text links in the header, before the main navigation.
No hunting, no clicking, it is simply there.

**Solution:** Add a slim utility bar at the top of every page with direct links
to: Online Check-In, Flight Status, Manage Booking. These links must be visible
without any interaction.

---

### Fix 2 — Mobile Booking Flow Breaks on Phones
**Where to point on the current site:** Open the booking form on a phone or at
375px width — show the too-small date fields, the dropdown that requires precise
tapping, and the form layout that does not adapt to the screen properly.
**Where to point on the redesign:** Walk through the mobile booking flow — show
the large thumb-friendly input fields, the native date picker, the +/- passenger
counter, and the step progress bar at the top (e.g. "Step 2 of 4 — Passenger Details").

**Solution:** Full mobile-first rebuild of the booking flow with large input fields,
native date pickers, +/- passenger counter and a visible step progress indicator.

---

### Fix 3 — Vague Error Messages on Forms
**Where to point on the current site:** Try submitting the booking or registration form
with a missing or incorrect field — show the plain red text that appears, which gives
no guidance on what is wrong or how to fix it.
**Where to point on the redesign:** Trigger the same error — show a friendly,
specific inline message appearing directly below the problem field, such as:
"Please enter a valid date — your travel date cannot be in the past."
The correct field is highlighted in red; all others remain normal.

**Solution:** Replace all generic error messages with specific, friendly inline
validation that appears below the relevant field immediately when triggered.

---

### Fix 4 — Inconsistent Page Layouts
**Where to point on the current site:** Open the homepage, then a destination page,
then a promotion page side by side — show the audience that the spacing, card styles
and header treatments look different on each, as if they were built separately.
**Where to point on the redesign:** Navigate across the same three page types —
show that the header, footer, card style and section spacing are identical across
all of them. The site feels like one product, not several.

**Solution:** Apply one unified design system across all page types — same header,
footer, card component, section padding and typography scale on every page.

---

### Fix 5 — No Progress Indicator During Booking
**Where to point on the current site:** Begin a flight booking — show that there
is no indication of how many steps are in the process or which step the user is
currently on. Users have no idea if they are halfway through or just starting.
**Where to point on the redesign:** Show the progress bar at the top of the
booking flow — "1. Search → 2. Select Flight → 3. Passenger Details → 4. Payment"
with the current step highlighted. Users always know where they are and what is next.

**Solution:** Add a step progress indicator at the top of the booking flow
showing all steps and highlighting the current one throughout the journey.

---

### Fix 6 — Footer Is Overwhelming
**Where to point on the current site:** Scroll to the bottom of any page — show
the audience the footer filled with dozens of ungrouped links in no clear order,
with nothing to guide the eye.
**Where to point on the redesign:** Scroll to the footer — show four clearly
labelled columns: "Book | Travel Info | ShebaMiles | Company" each with a
maximum of 7 links. Clean, scannable, purposeful.

**Solution:** Redesign the footer into four clearly labelled columns with a
maximum of 7 links each. Add social icons, app download badges and regulatory
text at the very bottom.

---

## DESIGN DIRECTION

### Colours
- **Primary:** Ethiopian Green — `#007A3D` (national flag, Africa, growth)
- **Secondary:** Ethiopian Gold — `#FCDD09` (used sparingly as highlight only)
- **Dark Surface:** Deep Forest — `#0A2010` (premium, sophisticated)
- **Neutral:** Clean White — `#FFFFFF`
- **Background:** Very light green-tinted white — `#F7FAF7`
- **Text:** Near-black — `#111111`
- Do NOT use red as a primary colour — green is the identity here

### Typography
- **Headings:** Fraunces — warm, characterful, editorial without being stiff
- **Body & UI:** DM Sans — modern, clean, legible across all sizes
- Minimum body size: 16px everywhere
- Do NOT use Inter, Roboto or Arial

### Tone & Feel
- **African pride, global reach** — the continent's largest airline deserves confidence
- **Efficient and clear** — travellers are often time-pressured; remove every obstacle
- **Warm, not corporate** — Ethiopian hospitality should come through in the interface

### Layout
- Hero: Full-viewport destination image, flight search widget in the foreground,
  slim utility bar above the main navigation (Check-In | Flight Status | Manage Booking)
- Section order: Hero (Search) → Popular Destinations → Current Deals → ShebaMiles → Footer
- Destination cards: large image, city name, price from, one CTA
- Footer: four clean labelled columns

---

## PAGES TO BUILD

1. **Homepage** — Hero with search, Destinations, Deals, ShebaMiles promo, Footer
2. **Destinations Page** — Filterable grid of all routes with photos and fares
3. **Book a Flight Page** — Full booking flow (search → select → passenger details → payment)
4. **Online Check-In Page** — Clean form: booking reference + last name
5. **Manage My Booking Page** — View, change or cancel
6. **Contact & Help Page** — FAQ accordion, regional phone numbers, live chat button

---

## AGENT COMMANDS TO RUN (in order)

```
/impeccable teach
/impeccable craft
/audit homepage
/critique homepage
/polish homepage
/adapt mobile
/harden contact-form
/typeset
/layout
/polish all
```

---

## ANTI-PATTERNS TO AVOID

- No Inter or Arial as primary typeface
- No autoplay sliders or destination carousels
- No vague error messages — every error must tell the user how to fix it
- No booking flow without a visible step progress indicator
- No inconsistent card or section styles across pages
- No overwhelming footer with ungrouped links

---

## OUTPUT EXPECTED

A complete, multi-page HTML/CSS website ready for developer deployment.
Mobile-first, fast-loading, with all identified weaknesses resolved.
The design must reflect Africa's leading airline — confident, warm and globally competitive.
