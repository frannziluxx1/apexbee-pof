# APEX BEE PROOF OF SERVICE — Motion Design System

An interactive brand film, not a website. Cream / deep black / gold.
Typography is the primary visual element; photography is masked, cropped
and layered into the compositions; gold is a controlled accent (lines,
markers, selection states), never the dominant field.

## Animation language

- **Kinetic typography** — headlines split into masked word lines that rise,
  slide and settle with staggered easing; oversized ghost numerals and
  outlined words drift at a different speed to the foreground.
- **Image masking** — photographs reveal through expanding `clip-path`
  masks (centre, edge, diagonal, arch, letterbox), then zoom slowly inside
  their masks. Images move independently of their containers (parallax).
- **Graphic motion** — fine gold rules draw across the frame, editorial
  annotations and numbering align into place, a connecting line threads the
  three practices and each four-stage process.
- **Layered motion** — background type, headline, imagery and labels move
  at different rates; depth without 3D-template effects.
- **Scroll-driven motion** — chapters unfold in sequence (mask, lines,
  rise, slide, draw — never one repeated fade); process lines fill as the
  visitor progresses. Scrolling is never hijacked.
- **Interactive motion** — hovering a service title expands its image stage
  and shifts the composition; selecting a service FLIP-expands its image
  and title into the service film; Back reverses the move and restores the
  visitor's exact position in the collection.

## Phases

1. **Opening** — black frame, gold line draws, logo reveals, APEX BEE in
   kinetic type, PROOF OF SERVICE in outline, photographic strips mask in,
   the three practices arrive in sequence. Skippable, under three seconds.
2. **Practices** — three connected chapters, each with its own treatment:
   typography-led (Strategy), photographic mask expansion (Technology),
   layered image/text movement (Media). Selecting one travels to its
   service collection.
3. **Collection** — oversized service titles as editorial rows with large
   numerals; a sticky image stage crossfades and expands per service on
   desktop, masked image banners on mobile. No card grid.
4. **Service films** — every service is art-directed differently (identity
   construction, strategic grid, interface frames, browser composition,
   system layers, workflow path, conversation structure, cinematic
   letterbox) through chapters: introduction, what it is, coverage,
   problems → solution, who it is for, business value, deliverables,
   process, solutions, FAQ, CTA.
5. **Transitions** — FLIP image/title expansion into a service, reverse
   move back to the collection, title-anchored moves between services,
   smooth FAQ height/clip animation.

## Rules

- Content only from the official Apex Bee service pages; nothing invented.
- Original Apex Bee logo, unmodified. WhatsApp CTA uses the verified number.
- Transform/opacity/clip-path only; lazy images outside the active scene;
  `prefers-reduced-motion` disables the film and shows everything settled.
- Mobile is recomposed vertically, not shrunk; tap replaces hover.

## Approved editorial system (17 Dec 2026)

Fixed art direction supersedes the earlier black opening: warm ivory
#F5F1E8, near-black #111111, secondary #EAE5DA, champagne gold #B89A5A
sparingly; editorial serif headlines, clean sans support; 1440px max,
80/48/22px padding, 112/76/56px section spacing; square corners; no
gradients, glass, pills, cards or decorative objects. Header 76/64px,
ivory on the collection, black inside a film. Opening is ivory with the
headline left and one dominant photograph right.

Motion is restrained and purposeful: interface 180–280ms, text
450–750ms, images 650–1000ms, scenes 650–900ms, stagger 60–100ms.
Masked line reveals, image-mask expansion, gold line draw, practice
transition (selected title moves, others leave), numbers-then-titles
collection reveal, FLIP service expansion with reverse Back, sequential
process activation, smooth FAQ. No constant floating, spinning,
bouncing, particles, excessive parallax or scroll hijacking.
Reduced motion shows everything settled; mobile uses shorter distances.

## Complete specification rebuild (17 Dec 2026)

Exact palette: cream #F5F1E8, secondary #EAE4D8, black #101010,
secondary black #191919, gold #B69A62, muted #77736B / #AAA69D.
Cormorant Garamond display, Manrope sans, IBM Plex Mono labels.
Type: hero 112/.92, practice 76/.98, service 88/.95, section 64/1.05,
supporting 32/1.2, body 17/1.75; tablet/mobile scales per spec.
Spacing 80/40/22 padding, 112/80/64 sections, header 76/64.
Approved opening copy: "Ideas into identity. Strategy into impact."
Practice lines: Build a brand with direction / Make technology work
harder / Create work worth noticing (Technology chapter black).
Final CTA: LET'S BUILD WHAT'S NEXT / START A CONVERSATION.
Motion: gold line 650ms, headline lines 45px/650ms/110ms stagger,
photo clip 900ms scale 1.08-1, collection 70ms stagger hover 8px/1.035,
scroll text 24px/600ms, images clip 850ms, FAQ 320ms, scenes 700-850ms.
Unique photography per service; two-image chapter composition;
process vertical gold line on mobile.
