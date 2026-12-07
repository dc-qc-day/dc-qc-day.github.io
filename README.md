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
| `index.html` | Workshop text, dates, location, schedule, organizers, contact email, and registration |
| `assets/styles.css` | Colors, typography, spacing, and responsive layout |
| `assets/site.js` | Mobile navigation and program filters |
| `assets/quantum-connections.svg` | Decorative hero illustration |
| `assets/favicon.svg` | Browser icon |

CSS colors and the main layout values are grouped under `:root` at the beginning of `styles.css`. Each major section in `index.html` has a descriptive comment.

### Confirm the date and venue

The website explicitly marks January 12 or 13, 2027, and Virginia Tech IAC in Alexandria as proposed. When details are final, update the hero details, the location section, and any related metadata in the `<head>` of `index.html`.

### Update the program

Each schedule entry is an `<li class="program-row">` in `index.html`. Keep `data-session="morning"` or `data-session="afternoon"` on every row so the filters continue working. Update both the visible time and the corresponding `<time datetime="…">` value. All times are Eastern Time.

The public draft preserves the planning document's times and session types. It leaves speaker names and talk titles unannounced until confirmations are available. The confirmed founding organizing committee is listed; potential advisors, keynote candidates, and possible industry participants are not announced.

### Open registration

In the section with `id="registration"`:

1. Replace “Registration opening soon” with the deadline or instructions.
2. Add a link to the actual registration form, using the existing button style:

   ```html
   <a class="button button-light" href="YOUR_REGISTRATION_FORM_URL">Register for the workshop <span aria-hidden="true">↗</span></a>
   ```

3. Keep the organizers' contact link available for questions.

The site does not collect registrations itself. The current contact address is `jiaqil@vt.edu`.

## Publish with GitHub Pages

After reviewing and committing the website, push the changes to the repository's default branch. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the default branch and **/ (root)**, and save.

The expected URL is <https://dc-qc-day.github.io/> once GitHub Pages is enabled and deployment completes. No custom domain or GitHub Actions workflow is needed. The empty `.nojekyll` file tells GitHub Pages to serve the files directly.

See [GitHub's publishing-source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for available repository settings.

## Design and accessibility

- Responsive layout with a mobile menu and program filters.
- Semantic sections, visible keyboard focus, a skip link, and reduced-motion support.
- The complete program stays visible when JavaScript is disabled.
- All illustration, icon, styles, and scripts are hosted here; there are no third-party fonts, image hosts, or analytics.
