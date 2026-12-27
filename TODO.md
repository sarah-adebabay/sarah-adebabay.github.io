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
- [x] Penny: replace the placeholder photo. Done: the team photo is `images/projects/penny/team.jpg`.
- [x] Data Science Day: replace the 4 placeholder photos. Done: the page shows the event flyer, `images/projects/data-science-day/cover.jpg`.
- [ ] YedTech: upload the business proposal and pitch deck PDFs.
  - Put them in `/files/` (e.g. `files/yedtech-proposal.pdf` and `files/yedtech-pitch-deck.pdf`). Then add `resources.pdfs` to the YedTech entry in `_data/projects.yml`, each with a `label` ("Read the proposal", "View the pitch deck") and `src`.
- [ ] YedTech (optional): send numbers for metric bricks (e.g. teachers interviewed, competitors analyzed).
- [ ] Names Matter: upload the report PDF.
  - Put it in `files/` (e.g. `files/names-matter-report.pdf`), then change `resources.report` on the Names Matter entry in `_data/projects.yml` from the Drive link to `/files/names-matter-report.pdf`.
- [ ] Names Matter: add dates (`when:`) and, if wanted, new page text.
- [x] Alt portfolio page: fun fact Polaroid beside "About me". Done: the front is the graduation photo, `images/alt/polaroid-front.jpg`, and the back is the podium photo, `images/alt/polaroid-back.jpg`. The captions and fun fact text are final too.
- [x] Alt portfolio page: photos for the Talks tiles. Done: all five are in `images/talks/` (`intern-panel-2025.jpg`, `trek-2025.jpg`, `engineer-week-2024.jpg`, `trek-2024.jpg`, `history-month-2023.jpg`).
- [ ] Talks photos (optional): replace the generic photo descriptions that screen readers read out.
  - Those five talks still say "Photo from the ... talk" or similar. Change `photo_alt:` in each talk's file in `_talks/` to say what the photo shows.
