# Site to-do list

- [ ] Update the About section bio, then uncomment the section.
  - Hidden on 2026-11-25. To restore: remove the `{% comment %}` wrapper around `<section id="about">` in `_layouts/brick-home.html`, uncomment `about:` and `interests:` in `_data/home.yml`, and uncomment the About entry in `_data/tabs.yml`.
  - Note: Education and Research interests sit inside the About section, so they are hidden on the home page too. The CV still shows Education.

## Project media follow-ups

- [ ] KEATS: add the report PDF.
  - Put the PDF in `/files/` and set `resources.report: /files/<name>.pdf` on the KEATS entry in `_data/projects.yml`. Then remove the Drive "Read the report" link from its `story`.
- [ ] KEATS: add the Figma prototype link.
  - Set `resources.prototype:` to the Figma share link (sharing set to "Anyone with the link can view"). Desktop then gets the click-to-load embed.
- [ ] Data Science Day: replace the 4 placeholder photos.
  - Overwrite `images/projects/data-science-day/01.jpg` - `04.jpg` (landscape, about 1500px wide; add more as 05.jpg...), then update each `alt` and `caption` under `photos:` in `_data/projects.yml`. Check consent for any photo showing students' faces.
- [ ] YedTech: upload the business proposal and pitch deck PDFs.
  - Put them in `/files/` (e.g. `files/yedtech-proposal.pdf` and `files/yedtech-pitch-deck.pdf`). Then add `resources.pdfs` to the YedTech entry in `_data/projects.yml`, each with a `label` ("Read the proposal", "View the pitch deck") and `src`.
- [ ] YedTech: upload one slide from the deck as an image.
  - Save it as `images/projects/stem-edtech-hesitancy/01.jpg`, then add it under `photos:` with `fit: contain` and `alt` (no caption). With one image, the arrows and dots don't show.
- [ ] YedTech (optional): send numbers for metric bricks (e.g. teachers interviewed, competitors analyzed).
- [ ] Resume to Profile: upload the demo GIF.
  - Save it as `images/projects/resume-to-profile/01.gif` (about 1500px wide or less, under ~5 MB so the page stays fast), then uncomment the `photos:` lines on its entry in `_data/projects.yml` and check the `alt` text.
- [ ] Resume to Profile: add the LinkedIn post link.
  - Uncomment the `resources:` lines on its entry and paste the post URL as `href`. The button reads "Read the press" and opens in a new tab.
