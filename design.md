# Design system

A six tab personal site styled as a 2009 social network profile, after the
fan poster for *The Social Network* (a profile page with the film's lowercase
title dropped into the wall). Built on the Runable managed template (Bun,
Vite, React, Hono, Drizzle).

The reference is the *era*, not the brand: no Facebook logo, wordmark or
name anywhere. The bar carries the owner's name as a lowercase wordmark.

## Principles

1. **It is one profile, not six pages.** Every route renders the same shell:
   blue bar, white sheet on paper, sidebar on the left, name and tabs on the
   right. Only the tab content changes.
2. **Small type, one family.** Lucida Grande, Tahoma, Verdana. 11px for meta,
   12 to 14px for everything else. Bold carries hierarchy, not size.
3. **Square corners, hairline rules.** Pale blue-grey borders, pale blue box
   headers. No shadows except on the blue buttons.
4. **Black and white photographs.** Every image is greyscale at rest and goes
   colour on hover (`.bw`), as every portrait in the poster is B&W.
5. **Nothing animates in.** Content renders immediately (`Reveal` and
   `Enter` are plain wrappers now); the only motion is the masthead.
6. **No em dashes.** Anywhere. Commas, full stops, or the word "to".

## Palette

The token *names* are inherited from the old dark theme so every section that
reads `var(--white)` or `var(--silver)` kept working. Read them as roles:
`--white` is "strongest ink", `--ink` is "the sheet".

| Token       | Value     | Use                                     |
| ----------- | --------- | --------------------------------------- |
| `--paper`   | `#e6e6e1` | Ground behind the sheet, with grain     |
| `--ink`     | `#ffffff` | The sheet, inputs                       |
| `--ink-2`   | `#f7f7f7` | Composer, cards, hover rows             |
| `--ink-3`   | `#eceff5` | Box header strips, tiles, tags          |
| `--ink-4`   | `#d8dfea` | Unselected tabs, avatar placeholders    |
| `--edge`    | `#d8dfea` | Default rule                            |
| `--edge-hi` | `#bdc7d8` | Sheet border, tab border, inputs        |
| `--grey`    | `#8b8b8b` | Timestamps, meta (`.slug`)              |
| `--grey-hi` | `#666666` | Leads, secondary text                   |
| `--silver`  | `#333333` | Body copy                               |
| `--white`   | `#1a1a1a` | Names, headings                         |
| `--mark`    | `#3b5998` | Links, names in the feed, `**marks**`   |
| `--mark-dim`| `#6d84b4` | Icons, bar gradient top                 |

The contributions graph steps from `--ink-3` to `--mark` in five blues.

### Marked phrases

Wrap a phrase in `**double asterisks**` in any content string and
`components/marked.tsx` renders it blue and bold, like a tagged name in a post.
Parsed in `bio`, experience `points`, project blurbs and `sharpening`.

## Type

- **UI**: `--font-ui`, Lucida Grande / Tahoma / Verdana, 14px base. `.display`
  and `.display-tight` are kept as class names but are now plain bold.
- **Meta**: `.slug`, 11px `--grey`. Every timestamp, location and count.
- **Wordmark**: `.wordmark`, Archivo 800, lowercase, tracking -0.045em. The
  only webfont on the site. Used in the bar and once in the wall feed.

## Radius

`--r-chip` is 2px (buttons, inputs). Every other radius token is 0.

## Texture

`.paper` puts a still fractal noise layer over `--paper`, multiplied, fixed
behind the sheet. It does not animate. The old WebGL dither, grain and
vignette layers are gone.

## Structure

`components/page-shell.tsx` is the whole layout:

- `components/nav.tsx`: the blue bar. Wordmark, page links, Resume and
  Message on the right. Below `md` the links fold into a dropdown.
- `components/sidebar.tsx`, in the poster's order: portrait, "Download my
  CV", the quote box (`profile.tagline`), **Information** (hidden on the
  profile page, which has its own) and **Friends**.
- Name header ("Growth engineer · {role} at {company} · {city}"), then the
  tabs, from `pages[].tab` in `config/content.ts`.
- The page's content, then a "Next tab" link.

On a phone the sidebar drops below the content and its portrait hides.

| Tab           | Route        | Contents                                         |
| ------------- | ------------ | ------------------------------------------------ |
| Profile       | `/`          | Information table, About Me, a short Wall        |
| Work          | `/work`      | Experience, skills, projects                     |
| Notes & Likes | `/notes`     | Embedded blog posts, favourite films, music      |
| Network       | `/elsewhere` | Every network, then the Wall                     |
| (none)        | `/studio`    | Owner only content editor                        |

`/about` redirects to `/`; `/interests` and `/writing` redirect to `/notes`.
The top bar uses the same tab names.

### Notes & Likes

**Notes** embeds the Substack posts from the `notes` content block, one
below the other: each is a 2009 shared-link attachment, the post's real cover (saved
in `public/images/notes/`) in the navy duotone with the original on hover,
publication, bold blue title, subtitle and a meta line, the whole thing
linking to the post. The four favourite films use real theatrical posters
(sourced from Pinterest, in `public/images/films/`), in the same duotone.
No image on the site is `loading="lazy"`: lazy images popped in after each
scroll. Recently Watched reserves its space with placeholder posters while
Letterboxd loads. **Likes** is an Info-tab table:
Favorite Movies as captioned posters, Recently Watched as small posters live
from Letterboxd, Favorite Music as plain links. No cards.

### Positioning

Growth engineer first: the profile's Information reads Works at (minimi,
Founding Growth Team) and **Job Title: Growth Engineer**, nothing about a
previous job. Claude Code appears only as one item in the Skills list; it is
not mentioned in About Me or anywhere else. Keep brand colours (the orange
Claude mark included) out of the chrome. The SWE CV, the GitHub
contributions graph and ML-first copy were removed to keep SWE framing out.

### Networks

The platforms are listed the way a 2009 profile listed Networks: a small
mark, the name as a bold blue link, the handle in grey. No pictures: dark
logo tiles and then default silhouettes were both tried and both read as
pretend people. The sidebar shows seven with "See All (n)"; the Friends tab
lists every one in three columns, no descriptions, and its sidebar hides
the box.

The guestbook is gone as a form: the Network tab ends with a 2009 **Wall**
(the same composer and posts as the profile page, all posts, an empty state
when there are none). It still writes to the guestbook API.

### Photographs

`components/portrait.tsx` gives every photo of the owner the poster's
treatment: `<DuotoneDefs />` (mounted once in the shell) defines an SVG
filter mapping luminance onto a navy to paper-white ramp. There is no line
screen on top any more: even at 4.5% it read as a grid over the face. Hover shows the photograph as shot. Photos take optional
`zoom` and `focus` (a transform-origin, ideally the face); the avatar sits
at 1.45x, small avatars a further 1.3x. 2.2x was too tight.

### The masthead

`components/cover.tsx`, kept light: the wordmark **"[aryan's archive]."**
(square brackets, full stop) bottom left, the **minimi cat** (the cat alone,
from the minimi logo) sitting on its baseline after the full stop, and the
caption "my little corner on the internet". To the right of the wordmark,
never above it, the things the owner likes: the **RUAB** oval, **A24**
(strokes thickened so the hairline serifs survive the dots), **Breaking
Bad**, **The Strokes** badge and a pixel **CD** (disc spins, note bobs).
Only the goldfish swims across the wordmark. Phones get RUAB and A24 in a
row above the wordmark and Breaking Bad beside it. Removed and not to come
back: the drawn film camera, the halftone cat with the red star, the
snowflakes (they read as asterisks). Everything is a **fine grid of small
square dots** (2px pitch, snapped to device pixels) in two blues; 6px
blocks were rejected as too chunky. Sprite sizes scale with the strip's
height (130 / 170px at phone / sm) and fit the space right of
the wordmark.

Sprites are ink-only PNGs (alpha = ink) in `public/images/cover/`, made by a
PIL script: yellow-on-black and white-on-black logos keyed to their colour,
the cat's halftone blurred away first, the CD split into disc and note.
Each frame they are composited onto an offscreen canvas at 2x2 subsamples
per cell; ink above ~0.8 always prints, below 0.2 never, and mid tones are
Bayer-dithered; heavy ink prints dark blue, mid tones light blue. Dots near
the pointer swell, the fish flees it, a click spins the disc up
and sends the fish darting. ~30fps, paused offscreen, still under reduced motion.

### Sections

`components/section.tsx` renders every block in the main column as a profile
box: a pale blue strip with the `slug` in bold blue, then `title` as a bold
line and `lead` in grey. `reel` is accepted and ignored.

### The profile page

`pages/home.tsx` merges the old Wall and Info tabs: an **Information** table
(works at, job title, education, city), **About Me**
(the `bio` paragraphs), then a short **Wall**: the composer, the positioning
as a status and the latest three
visitor posts. The wordmark lives in the masthead now, not the wall. `components/wall.tsx` holds the wall pieces; **the composer
signs the guestbook**.

Pages carry no title or lead: the selected tab already says where you are.

### Voice and casing

All copy is **lowercase**, matching the owner's texting style, including
"i". Capitals are kept only for proper nouns (Reddit, Runable, Bengaluru,
TypeScript, film and post titles) and for professional items: job titles
("Growth Engineer", "Founding Growth Team"), company names, the degree.
**"aryan" is lowercase** everywhere casual (header, wall, wordmark, footer);
"Aryan" stays capitalised only in professional context (meta description,
CV files). **minimi is always lowercase**. Never use `capitalize` or
`uppercase` on text that can contain these.

The site is called **aryan's archive** (`<title>`, og:title, masthead).

### `text-white` is not white

Tailwind's `white` colour is bound to `--white`, which in this theme is the
darkest ink. For literal white (the bar, the friend tiles) write
`text-[#ffffff]`.

### Footer

Credit line, `FooterSocials` (every social as a small icon, from
`components/sections/previews.tsx`), and the email. One footer, in the shell.

### Work, skills and projects

The Work tab mirrors the 2009 Info tab. **Work Info**: each job is a small
table (employer, position, time period, location, description, photos),
grey label right aligned, value left, jobs separated by a dotted rule
(`.dotted-top`). **Skills**: grey label, items as comma separated blue
links. **Projects**: a Groups style list, 50px letter square, bold blue
name, one line, grey meta line. No cards, tags or logos anywhere.

### Favicon

A white lowercase "a" on `#3b5998`, set right of centre and flush to the
bottom edge, after the 2009 Facebook "f" favicon. DIN Alternate Bold stands
in for Klavika. `public/favicon.ico` (16/32/48), `icon-512.png`,
`apple-touch-icon.png`.

### One company, many roles

Two roles at the same employer used to print the company name twice, which read
as two unrelated jobs instead of a progression. `components/sections/work.tsx`
now groups **consecutive** entries that share a company: the name appears once
on the left with a role count and the combined span (start from the oldest role,
end from the newest), and each role's title, period and location sit on the
right against a vertical rail with a dot per role. A single-role group renders
exactly as it did before, so nothing else on the page moved.

The grouping happens **at render time, not in the content model.** `experience`
stays a flat newest-first list, which keeps `/studio` a plain JSON editor and
means a third role at the same company needs no code change at all.

### Proof of work

Each experience entry takes an optional `shots` array. They render as a
thumbnail strip under the bullets, greyscale at rest and colour on hover like
every other image on the site, and open full size in `components/lightbox.tsx`
with arrow-key and Escape support.

The lightbox is portalled to `document.body` at `z-[200]`, because the grain
(60) and vignette (55) overlays are `position: fixed` and would otherwise sit
on top of it.

Uploads happen in `/studio`. The experience block is edited as raw JSON, which
is hopeless for images, so `components/studio/shots-editor.tsx` sits above that
textarea and gives each job a visual strip; it reads and writes the same JSON
string, so the two editors can never disagree.


## Content model

Compiled defaults live in `config/content.ts` and `config/socials.ts`. The
`content` table stores per block JSON overrides written from `/studio`, and
`context/content.tsx` merges them over the defaults one block at a time, so a
malformed block can only break itself. Every component reads `useContent()`.

Adding a social link is one object in the socials block: `id`, `label`,
`handle`, `url`, `icon` (a key in `config/social-icons.ts`), plus optional
`note` and `featured`. `featured` also puts the icon in the compact rows in the
nav overlay, the hero and the contact block.

### CVs

Order is meaning. `resumes[0]` is the main CV and everything after it is an
optional cut. There is deliberately no `primary` flag: a flag can hold two
primaries or none, whereas an ordered list cannot enter an invalid state, the
studio already has move up/down arrows, and it matches the photo deck where
`photos[0]` is the card on top. Reordering the rows is what promotes a CV.

The hierarchy is carried by weight, not by colour. In the hero the main CV is a
real bordered button next to "See the work"; the alternates sit on their own
line below behind an `Also` slug, dim label against a `--silver` link so the
line reads as label plus link rather than one flat mono string. On `/elsewhere`
the main CV is a full bordered panel badged `Main CV` in `--mark` with the label
at display size, and the alternates are quiet borderless rows under an "Also
available" slug. That badge is one of the few sanctioned uses of the blue.

Socials render as an index, not as cards. One hairline row per account holding
a number, the logo, the name, the handle, the note and an arrow, all on a single
baseline, so eleven accounts scan in one pass instead of filling a screen with
boxes. Rows tint to `--ink-2` on hover and the name nudges right by half a pixel
step. On a phone the note drops out and the handle moves under the name, which
keeps the row height honest. This is the "hairlines, not boxes" rule applied to
the one page that was breaking it.

## Auth

Single owner, no user table. `ADMIN_PASSWORD` from the root `.env` is exchanged
for an HMAC signed token with a 12 hour TTL, stored in localStorage and sent as
`authorization: Bearer`. Every write procedure sits on the `adminOnly` base.

## Storage

Photographs and CV PDFs uploaded from the studio go to Tigris over the S3 API.
The browser never sends bytes through the API server: `upload.presign` (owner
only) returns a presigned PUT, the file goes straight to the bucket, and the
block stores `/api/files/<key>`. That path is a small streaming Hono route
which reads the object back and caches it hard, so stored content never holds a
presigned URL that would expire a week later.

`presign` accepts images (png, jpeg, webp, avif, gif) and `application/pdf`,
and the key prefix follows the type: images land under `photos/`, PDFs under
`resumes/`. `/api/files/*` echoes back the stored `ContentType`, so a PDF
serves as a PDF with no special casing. Nothing else is accepted.

## Live data

- `letterboxd.recent` parses the public RSS feed. Profile HTML is 403 for bots,
  so favourite films are stored content, not scraped.
- `github.contributions` reads a public mirror of the contribution calendar and
  derives totals and streaks. `github.overview` reads the REST API.
- Last.fm has no API integration. The site is 406 to scrapers, so music is two
  links rather than a broken widget.
- All feeds fail soft: an `ok: false` payload renders a link to the source
  instead of an error.

### Wide screens

The sheet stays 980px at every width and the cover keeps its shape
(130px phone, 170px from `sm`): a wider sheet and a taller xl cover were
tried and rejected. Instead, from 1680px the whole page zooms 1.15x and
from 2200px 1.35x (`html { zoom }`), so it scales up evenly. The cover
divides rects by the zoom when it maps the pointer and the wordmark.

### 404

`pages/not-found.tsx`, the catch-all route: the same profile sheet with no
tab selected, an "error 404" box, a big dot-printed "404", the 2009 pink
error box (`#ffebe8` / `#dd3c10`) with a bold "page not found", a blue
"go to my profile" button and a grey "go back", then the tabs as links.

### Likes

Favorite movies and favorite music only. Recently watched (live
Letterboxd) was removed.
