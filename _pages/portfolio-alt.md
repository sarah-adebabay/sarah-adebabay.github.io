---
layout: brick-page
title: "Portfolio"
permalink: /mit/
# The alt portfolio page. Unlisted: nothing on the site links here, so share the URL directly.
# noindex asks search engines not to list it; sitemap: false keeps it out of sitemap.xml.
# Anyone with the URL can still open it. Page text lives in _data/portfolio_alt.yml; project details in _data/projects.yml.
noindex: true
sitemap: false
full_width: true
body_class: portfolio-alt
# Show the home page hero (animations included) at the top, with intro from _data/portfolio_alt.yml.
hero: true
hero_data: portfolio_alt
# Sticky bar under the hero with links to each section (id and label).
jump_nav:
  - { id: about, label: "About" }
  - { id: groups, label: "Groups" }
  - { id: featured, label: "Featured Projects" }
  - { id: talks, label: "Talks" }
  - { id: leadership, label: "Community" }
  - { id: background, label: "Background" }
---

{% include base_path %}
{% assign alt = site.data.portfolio_alt %}
{% comment %} Hidden for now (Sarah); remove this comment wrapper to show it again.
<p class="alt-for">Prepared for the MIT Media Lab</p>
{% endcomment %}

<section class="record" id="about">
  <h2>About Me</h2>
  {% assign ff = alt.fun_fact %}
  {% if alt.about and alt.about != "" %}{% if ff %}<div class="alt-about-row">{% endif %}<div class="alt-about">{{ alt.about | markdownify }}</div>
  {% if ff %}<aside class="alt-flip">
    <span class="alt-flip-hint" aria-hidden="true"><span class="on-hover">hover</span><span class="on-touch">tap</span> for a fun fact!<svg width="40" height="52" viewBox="0 0 40 52"><path d="M10 2 C 0 20, 14 32, 28 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M27 38 L 28 48 L 18.5 45.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <button type="button" class="alt-flip-card" aria-pressed="false" aria-label="Flip the photo for a fun fact">
      <span class="alt-flip-face front"><img src="{{ base_path }}{{ ff.front }}" alt="{{ ff.front_alt | escape }}"><span class="alt-flip-cap">{% if ff.front_caption %}<span class="alt-flip-text">{{ ff.front_caption }}</span>{% endif %}{% if ff.front_signoff %}<b class="alt-flip-signoff">{{ ff.front_signoff }}</b>{% endif %}</span></span>
      <span class="alt-flip-face back"><img src="{{ base_path }}{{ ff.photo }}" alt="{{ ff.alt | escape }}"><span class="alt-flip-cap"><b>Fun fact</b><span class="alt-flip-text">{{ ff.text }}</span></span></span>
    </button>
    <script>document.currentScript.previousElementSibling.addEventListener('click', function () { this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true'); });</script>
  </aside></div>{% endif %}
  {% else %}<div class="alt-todo"><h3>Your in-depth introduction goes here</h3><p>Sarah to write: a few paragraphs on your background and what draws you to this work. Set <code>about</code> in <code>_data/portfolio_alt.yml</code> (blank lines start new paragraphs) and this box is replaced.</p></div>{% endif %}
</section>

<section class="record" id="groups">
  <h2>Groups I'm Applying To</h2>
  <div class="alt-groups">
    {% for g in alt.groups %}
    <article class="card alt-group c-{{ g.color }}" id="group-{{ forloop.index }}">
      <span class="alt-band" aria-hidden="true"></span>
      <h3>{{ g.name }}</h3>
      <p class="meta">with {{ g.pi }}</p>
      <p class="alt-start">Most relevant work:</p>
      <ul class="alt-links">
        {% for slug in g.work %}{% assign item = site.data.projects | where: "slug", slug | first %}{% assign feat = alt.featured | where: "slug", slug | first %}<li><a href="{% if feat %}#work-{{ slug }}{% else %}{{ base_path }}/portfolio/{{ slug }}/{% endif %}">{{ item.title }}</a></li>{% endfor %}
      </ul>
    </article>
    {% endfor %}
  </div>
</section>

<section class="record" id="featured">
  <h2>Featured Projects</h2>
  <div class="alt-tiles">
    {% for f in alt.featured %}{% assign item = site.data.projects | where: "slug", f.slug | first %}{% assign cover = f.cover | default: item.cover | default: item.photos[0].src %}{% assign fit = "" %}{% unless f.cover or item.cover %}{% if item.photos[0].fit %}{% assign fit = " contain" %}{% endif %}{% endunless %}
    {% assign tile_colors = "red,blue,green,yellow" | split: "," %}{% assign ci = forloop.index0 | modulo: 4 %}<article class="alt-tile static c-{{ tile_colors[ci] }}" id="work-{{ item.slug }}">
      <a class="alt-tile-cover{% unless cover %} empty{% endunless %}{{ fit }}" href="{{ base_path }}/portfolio/{{ item.slug }}/" tabindex="-1" aria-hidden="true">{% if cover %}<img src="{{ base_path }}{{ cover }}" alt="" loading="lazy"{% if f.cover_focus %} style="object-position: {{ f.cover_focus }}"{% endif %}>{% endif %}</a>
      <span class="alt-tile-body"><a class="alt-tile-title" href="{{ base_path }}/portfolio/{{ item.slug }}/">{{ item.title | replace: 'K-12', '<span class="nb">K-12</span>' }}</a>{% if item.title_note %}<span class="alt-tile-note">{{ item.title_note }}</span>{% endif %}<span class="alt-tile-meta">{{ item.line | default: item.role }}</span></span>
    </article>
    {% endfor %}
  </div>
</section>

<section class="record" id="talks">
  <h2>Talks</h2>
  {% include brick/talk-tiles.html %}
</section>

<section class="record" id="leadership">
  <h2>Community Engagement</h2>
  {% include brick/timeline.html items=site.data.leadership.leadership full=true avoid="yellow" %}
</section>

<section class="record" id="background">
  <div class="cv-grid">
  <h2>Featured Background</h2>
  <nav class="cv-index" aria-label="Background sections">
    <div class="cv-rail">
    <p class="lbl">In this section</p>
    <ul>
      <li><a href="#education">Education</a></li>
      <li><a href="#research">Research</a><ul><li><a href="#research-experience">Experience</a></li><li><a href="#research-programs">Programs</a></li></ul></li>
      <li><a href="#industry-experience">Industry Experience</a></li>
      <li><a href="#teaching">Teaching</a></li>
    </ul>
    </div>
  </nav>
  <div class="cv-flow">
  <section class="alt-bg" id="education">
  <h3 class="alt-bg-head">Education</h3>
  <ul class="plain">
    {% for e in site.data.home.education %}<li class="edu"><div class="edu-top"><strong>{{ e.school }}</strong><small>{{ e.degree }}</small><small class="edu-when">{{ e.dates }}</small></div>{% include brick/scholarship.html s=e.scholarship %}</li>
    {% endfor %}
    {% for e in alt.extra_education %}<li class="edu"><div class="edu-top"><strong>{{ e.school }}</strong><small>{{ e.degree }}</small><small class="edu-when">{{ e.dates }}</small></div>{% if e.detail %}<p class="li-about">{{ e.detail }}</p>{% endif %}</li>
    {% endfor %}
  </ul>
  </section>
  <section class="alt-bg" id="research">
  <h3 class="alt-bg-head">Research</h3>
  <h4 class="sub" id="research-experience">Research Experience</h4>
  {% include brick/timeline.html items=site.data.research.experience full=true avoid="green" %}
  <h4 class="sub" id="research-programs">Research Programs</h4>
  {% include brick/timeline.html items=site.data.research.programs full=true %}
  </section>
  <section class="alt-bg" id="industry-experience">
  <h3 class="alt-bg-head">Industry Experience</h3>
  {% assign jobs = site.data.experience | slice: 0, 1 %}
  {% for p in alt.job_projects %}{% assign more = site.data.experience | where: "project", p %}{% assign jobs = jobs | concat: more %}{% endfor %}
  {% assign jobs = jobs | concat: alt.background %}
  {% include brick/timeline.html items=jobs tiles=alt.job_projects articles=alt.job_articles full=true avoid="blue,yellow" %}
  </section>
  <section class="alt-bg" id="teaching">
  <h3 class="alt-bg-head">Teaching</h3>
  {% include brick/timeline.html items=site.data.teaching.teaching full=true avoid="yellow" %}
  </section>
  </div>
  </div>
  <p class="alt-end-btns"><a class="btn primary" href="{{ base_path }}/cv/">See my full CV <span aria-hidden="true">→</span></a> <a class="btn" href="{{ base_path }}/">Visit my main site <span aria-hidden="true">→</span></a></p>
</section>

{% include brick/index-progress.html %}

<div class="alt-contact">{% include brick/contact.html %}</div>

<script>
/* Remember that project pages and the CV were opened from this page, so their "Back to" link can return here.
   The return path lives only in this tab's sessionStorage; it never appears in any other page's HTML. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/portfolio/"], a[href*="/cv/"]');
    if (!a) return;
    try {
      var t = a.closest('[id^="work-"]');
      sessionStorage.setItem('altReturn', location.pathname + (t ? '#' + t.id : ''));
    } catch (err) {}
  });
})();
</script>
