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
