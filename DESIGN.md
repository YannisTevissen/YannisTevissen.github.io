# Site design

## Direction

- **Product.** A researcher's page that a hiring committee, a collaborator or a journalist reads to judge the work on long video and on fairness and accessibility, and to get in touch.
- **World.** A video editor's light table: cool daylight grey with a faint green cast from the glass, contact sheets of frames laid on it. The neutral ramp comes from the glass; the paper figures and frames carry the colour.
- **Accent.** Deep teal (`--accent`, `#0a6b66`) marks a link and nothing else. Labels, badges and headings stay in the ink ramp.
- **Moment.** The paper figures and frame thumbnails on the home page and under Research, and page titles set large in 700 over 17px body text.
- **Signature.** The authorship role (first, last, sole author) next to each publication, so a reader can scan it down the list.

## Type

Atkinson Hyperlegible Next for everything, and Atkinson Hyperlegible Mono for dates, IDs and timecodes. The Braille Institute drew it for low-vision readers, which is the reason it fits a site whose second research line is accessibility. One family: size and weight carry the hierarchy (400 and 500 in text, 600 for rare emphasis, 700 only for page titles).

## Rejected directions

- **Ink on paper** (warm off-white `#fcfbf9`, near-black, IBM Plex Sans, Serif and Mono). This is the previous look, and it reads as generated.
- **Dark screening room.** It suits footage, but the site is mostly text, and it was set to light only on 2026-08-07.

## Rules kept on this site

- Labels are sentence case. No uppercase tracked micro-labels, and no pills for tags, roles or venues.
- Metadata is split by commas or line breaks, and rows of links by spacing. No middle dots, and no em dashes in interface text.
- No background canvas or ambient animation. Motion only supports orientation and respects `prefers-reduced-motion`.
- Structure comes from rules and spacing, not boxes or shadows.
- Every text colour clears 4.5:1 on both `--paper` and `--paper-raised`.
- The resume is real HTML at `/cv/`, with the PDF as a download, so it is indexed and readable on phones.
