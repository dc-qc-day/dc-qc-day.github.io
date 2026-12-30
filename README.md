# DC Quantum Computing Day

A responsive, static website for the inaugural DC Quantum Computing Day in 2027. It uses plain HTML, CSS, and JavaScript and can be served directly by GitHub Pages. No dependencies or build step are required.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://localhost:8000>. Stop the server with `Ctrl+C`.

## Edit the website

| File | What to change |
| --- | --- |
| `index.html` | Workshop overview, keynote, committees, dates, location, schedule, contact email, and registration |
| `assets/styles.css` | Colors, typography, spacing, and responsive layout |
| `assets/site.js` | Mobile navigation and program filters |
| `assets/logo.png` | Full-resolution event emblem, available for event materials |
| `assets/logo-mark.png` | Website copy of the emblem, used in the header |
| `assets/favicon.svg` | Original minimalist icon, used only in browser tabs |
| `assets/academic-building-one.webp` | Venue photo beside the workshop introduction |

CSS colors and the main layout values are grouped under `:root` at the beginning of `styles.css`. Each major section in `index.html` has a descriptive comment.

The palette uses deep navy (`#20344a`) for text and primary buttons, warm ivory (`#faf8f3`) for the page, pale blue-gray (`#edf1f4`) for panels, and muted gold (`#b58b45`) for small accents. Gold text uses darker or lighter variants to maintain contrast on light or navy backgrounds. The browser theme color and favicon use the same palette.

### Event logo

The event logo uses the original Capitol dome inside two crossed gold orbits, with a compact horizontal layout and no letter monogram. All three nodes use the same warm gold; they do not represent individual universities. Both PNG assets have transparent backgrounds. Original generated concepts are kept locally under `generated_images/`, which is excluded from git; the website uses the final copies in `assets/`.

### Update event details

The workshop is on Wednesday, January 13, 2027, at the IAC Learning Loft in Virginia Tech’s Academic Building One (AB1), 3625 Potomac Avenue, Alexandria, VA 22305. The location section includes the street address and a Google Maps link. Keep the event details, location, registration section, and page metadata in `index.html` consistent with the registration form. Registration is free, and research posters and work in progress are welcome.

### Venue photograph

The exterior photograph was supplied by the organizer and shows Academic Building One at sunset beneath a blue and pink sky. The original WebP image is saved locally as `assets/academic-building-one.webp` at 2048 × 1519 pixels and is displayed at its full aspect ratio. The photo appears beside the introduction on desktop and below it on smaller screens. No photographer credit was supplied; add one to the caption if available.

### Update the keynote and committees

The keynote appears only in the program schedule, in the row with `id="keynote"`. Update that row when the speaker, talk title, or time is confirmed. The committee sections have `id="advisory"` and `id="organizers"` and use text lists with names and affiliations, without photos.

### Update the program

Each schedule entry is an `<li class="program-row">` in `index.html`. Keep `data-session="morning"` or `data-session="afternoon"` on every row so the filters continue working. Update both the visible time and the corresponding `<time datetime="…">` value. All times are Eastern Time.

Each speaker slot, including the keynote, has a native `<details class="talk-details">` disclosure. Its summary displays the talk title prominently beside the outlined Abstract control, with the speaker and affiliation in smaller text underneath. Replace the text inside `<span class="talk-title">` with the talk title, and replace the paragraph inside `<div class="talk-abstract">` with the abstract. Pending titles use the italic `talk-title-pending` class; remove that class when adding a confirmed title. Update the speaker and affiliation inside `<span class="talk-speaker">`. Add more `<p>` elements for multiple abstract paragraphs. The Abstract control opens and closes that talk's abstract independently with a click, Enter, or Space, and also works without JavaScript. Abstracts start collapsed; placeholders remain until the speaker supplies the text. Andrew Childs's 2:00–2:45 pm slot contains his supplied title and abstract, including the coauthor attribution and paper link. Use standard HTML such as `<sup>` for exponents and `<i>` for mathematical variables. Use native MathML with `<msqrt>` for square roots so the radical bar spans its operand, as in Yuxin Wang’s abstract.

The public draft follows the planning document's revised daytime schedule and uses speaker names with affiliations where provided. Affiliations appear in parentheses immediately after each speaker's name. All six 15-minute short-talk slots have named speakers, including Kishor Bharti (IonQ) at 3:15–3:30 pm and Yuxin Wang (MIT & UMD) at 3:30–3:45 pm. Talk details for Jiaqi Leng, Carl Miller, Mafalda Ramôa, Le Chang, Andrew Childs, Adrian Chapman, Kishor Bharti, and Yuxin Wang are available; other talk titles and abstracts remain to be announced. Coffee breaks are at 10:30–11:00 am, 12:00–12:15 pm, 3:00–3:15 pm, and 3:45–4:00 pm; lunch is 12:45–2:00 pm. The keynote is 4:00–5:00 pm, followed by the separately confirmed student poster session at 5:00–6:30 pm with light refreshments. The confirmed scientific advisory committee and founding organizing committee are listed. Keynote candidates and possible industry participants are not announced.

### Registration

The header's Registration link and the registration section's “Register for the workshop” button both open [the Google registration form](https://forms.gle/97mrGkTNQX95SK3W7). Keep both links consistent when changing the form URL. Registration is marked open and free. The site does not collect registrations itself. The organizers' contact address, `jiaqil@vt.edu`, remains available for questions.

## Publish with GitHub Pages

After reviewing and committing the website, push the changes to the repository's default branch. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the default branch and **/ (root)**, and save.

The expected URL is <https://dc-qc-day.github.io/> once GitHub Pages is enabled and deployment completes. No custom domain or GitHub Actions workflow is needed. The empty `.nojekyll` file tells GitHub Pages to serve the files directly.

See [GitHub's publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for available repository settings.

## Design and accessibility

- Responsive layout with a mobile menu and program filters.
- Semantic sections, visible keyboard focus, a skip link, and reduced-motion support.
- The complete program stays visible when JavaScript is disabled.
- All icons, styles, and scripts are hosted here; there are no third-party fonts, image hosts, or analytics.
