---
layout: brick-page
title: "CV"
permalink: /cv/
section: cv
pdf: /files/Sarah-Adebabay-CV.pdf
redirect_from:
  - /resume
  - /all/
---

{% include base_path %}
{% assign secs = site.data.tabs | where_exp: "t", "t.id != 'about' and t.id != 'education'" %}
<div class="cv-grid">
<nav class="cv-index" aria-label="On this page">
  <div class="cv-rail">
  <p class="lbl">On this page</p>
  <ul>
    <li><a href="#education">Education</a></li>
    <li><a href="#research">Research</a><ul><li><a href="#research-experience">Experience</a></li><li><a href="#research-programs">Programs</a></li><li><a href="#research-projects">Projects</a></li></ul></li>
    <li><a href="#industry-experience">Industry Experience</a><ul><li><a href="#industry-roles">Experience</a></li><li><a href="#projects">Projects</a></li></ul></li>
    <li><a href="#teaching">Teaching</a><ul><li><a href="#mentorship">Mentorship</a></li><li><a href="#teaching-curriculum">Teaching &amp; Curriculum</a></li></ul></li>
    <li><a href="#service">Service</a><ul><li><a href="#leadership">Leadership</a></li><li><a href="#other-leadership">Other Leadership</a></li><li><a href="#talks">Talks</a></li></ul></li>
    <li><a href="#awards">Awards</a><ul><li><a href="#awards-and-honors">Awards and Honors</a></li><li><a href="#fellowships">Fellowships</a></li></ul></li>
    <li><a href="#skills">Skills and Languages</a></li>
  </ul>
  </div>
</nav>
<div class="cv-flow">

<section class="record" id="education">
  <h2>Education</h2>
  <ul class="plain">
    {% for e in site.data.home.education %}<li class="edu"><div class="edu-top"><strong>{{ e.school }}</strong><small>{{ e.degree }}</small><small class="edu-when">{{ e.dates }}</small></div>{% include brick/scholarship.html s=e.scholarship %}
      {% if e.coursework %}<p class="li-about edu-courses"><span class="edu-lbl">Relevant coursework:</span> {{ e.coursework | join: ", " }}</p>{% endif %}</li>
    {% endfor %}
  </ul>
</section>

{% for s in secs %}
<section class="record" id="{{ s.id }}">
  <h2>{{ s.label }}</h2>
  {% capture inc %}brick/sections/{{ s.id }}.html{% endcapture %}{% include {{ inc }} full=true %}
</section>
{% endfor %}

<section class="record" id="skills">
  <h2>Skills and Languages</h2>
  <ul class="plain two-col">
    <li><strong>Data and Analytics</strong><small>Pandas, NumPy, scikit-learn, PyTorch, Stata, Jupyter, matplotlib, seaborn, Spark, Kafka, Grafana</small></li>
    <li><strong>Programming and Design</strong><small>Python, SQL, Java, JavaScript, REST APIs, Docker, Git, Figma</small></li>
    <li><strong>AI Tools</strong><small>Claude Code, Cursor, Windsurf, Replit</small></li>
    <li><strong>Languages</strong><small>American Sign Language (Intermediate), Amharic (Intermediate), Spanish (Beginner)</small></li>
  </ul>
</section>
</div>
</div>
{% include brick/index-progress.html %}
