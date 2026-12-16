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
- [ ] Names Matter: upload the report PDF.
  - Put it in `files/` (e.g. `files/names-matter-report.pdf`), then change `resources.report` on the Names Matter entry in `_data/projects.yml` from the Drive link to `/files/names-matter-report.pdf`.
- [ ] Names Matter: upload images from the report and the co-design sessions.
  - The carousel is live with 4 placeholders. Overwrite `images/projects/name-recognition-audit/01.jpg` - `04.jpg` (01 and 03 are set up for report figures, 02 and 04 for session photos; add more as 05.jpg...), then update each `alt` and `caption` under `photos:`. Add `fit: contain` for charts or figures so they aren't cropped. Check consent for any photo showing participants' faces.
- [ ] Names Matter: add dates (`when:`) and, if wanted, new page text.
- [ ] Alt portfolio page: fun fact Polaroid beside "About me".
  - Upload `images/alt/polaroid-front.jpg` (grad or work photo) and `images/alt/polaroid-back.jpg` (the fun-fact photo). Square crops best.
  - In `_data/portfolio_alt.yml`, uncomment the `fun_fact:` lines and fill in `front_alt`, `front_caption`, `alt` and `text`.
- [ ] Alt portfolio page: photos for the Talks tiles. A talk without a photo shows a Lego brick.
  - Upload one photo per talk to `images/talks/`, named after its file in `_talks/` (e.g. `images/talks/mlt-tech-trek-2025.jpg`). Landscape photos work best; the tile crops to 2:1 on laptops.
  - Then add two lines to that talk's front matter in `_talks/<name>.md`:
    `photo: /images/talks/<name>.jpg` and `photo_alt: "What the photo shows"`.
