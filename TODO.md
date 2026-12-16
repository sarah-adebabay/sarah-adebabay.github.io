# Site to-do list

- [ ] Update the About section bio, then uncomment the section.
  - Hidden on 2026-11-25. To restore: remove the `{% comment %}` wrapper around `<section id="about">` in `_layouts/brick-home.html`, uncomment `about:` and `interests:` in `_data/home.yml`, and uncomment the About entry in `_data/tabs.yml`.
  - Also point the hero photo brick's "More about me" link back at About: in `_data/home.yml` under `me:`, change `link: "#research"` to `link: "#about"`.
  - Note: Education and Research interests sit inside the About section, so they are hidden on the home page too. The CV still shows Education.

## Project media follow-ups

- [ ] KEATS: add the report PDF.
  - Put the PDF in `/files/` and set `resources.report: /files/<name>.pdf` on the KEATS entry in `_data/projects.yml`. Then remove the Drive "Read the report" link from its `story`.
- [ ] KEATS: add the Figma prototype link.
  - Set `resources.prototype:` to the Figma share link (sharing set to "Anyone with the link can view"). Desktop then gets the click-to-load embed.
- [ ] Penny: replace the placeholder photo. Upload the team photo (or an app screen grab) as `images/projects/penny/01.jpg`, then update its `alt:` under penny in `_data/projects.yml` (add a `caption:` if you want one). For a phone screen grab, also add `fit: phone`.
- [ ] Data Science Day: replace the 4 placeholder photos.
  - Overwrite `images/projects/data-science-day/01.jpg` - `04.jpg` (landscape, about 1500px wide; add more as 05.jpg...), then update each `alt` and `caption` under `photos:` in `_data/projects.yml`. Check consent for any photo showing students' faces.
- [ ] YedTech: upload the business proposal and pitch deck PDFs.
  - Put them in `/files/` (e.g. `files/yedtech-proposal.pdf` and `files/yedtech-pitch-deck.pdf`). Then add `resources.pdfs` to the YedTech entry in `_data/projects.yml`, each with a `label` ("Read the proposal", "View the pitch deck") and `src`.
- [ ] YedTech (optional): send numbers for metric bricks (e.g. teachers interviewed, competitors analyzed).
- [ ] Names Matter: upload the report PDF.
  - Put it in `files/` (e.g. `files/names-matter-report.pdf`), then change `resources.report` on the Names Matter entry in `_data/projects.yml` from the Drive link to `/files/names-matter-report.pdf`.
- [ ] Names Matter: add dates (`when:`) and, if wanted, new page text.
- [ ] Alt portfolio page: fun fact Polaroid beside "About me".
  - Upload `images/alt/polaroid-front.jpg` (grad or work photo) and `images/alt/polaroid-back.jpg` (the fun-fact photo). Square crops best.
  - Both are placeholders now (front is a copy of your headshot). Overwrite the two files, then in `_data/portfolio_alt.yml` update `front_alt`, `alt` and `text` under `fun_fact:` (and add `front_caption` if you want one).
- [ ] Alt portfolio page: photos for the Talks tiles. A talk without a photo shows a Lego brick until its file is uploaded.
  - Each talk is already set up. Just upload a photo to `images/talks/` with the name below (JPG, landscape works best; the tile crops to 2:1 on laptops):
    - Summer Intern Alumni Panel (May 2025): `intern-panel-2025.jpg`
    - Tech Trek (April 2025): `trek-2025.jpg`
    - Black Engineer Week (June 2024): `engineer-week-2024.jpg`
    - Tech Trek (April 2024): `trek-2024.jpg`
    - Every Month Is Black History Month (April 2023): `history-month-2023.jpg`
  - Optional: change `photo_alt:` in that talk's file in `_talks/` to say what the photo shows.
