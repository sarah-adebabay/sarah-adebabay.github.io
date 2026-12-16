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
  - { id: featured, label: "Featured work" }
  - { id: leadership, label: "Community" }
  - { id: talks, label: "Talks" }
  - { id: background, label: "Background" }
---

{% include base_path %}
{% assign alt = site.data.portfolio_alt %}
{% comment %} Hidden for now (Sarah); remove this comment wrapper to show it again.
<p class="alt-for">Prepared for the MIT Media Lab</p>
{% endcomment %}

<section class="record" id="about">
  <h2>About me</h2>
  {% assign ff = alt.fun_fact %}
  {% if alt.about and alt.about != "" %}{% if ff %}<div class="alt-about-row">{% endif %}<div class="alt-about">{{ alt.about | markdownify }}</div>
  {% if ff %}<aside class="alt-flip">
    <button type="button" class="alt-flip-card" aria-pressed="false" aria-label="Flip the photo for a fun fact">
      <span class="alt-flip-face front"><img src="{{ base_path }}{{ ff.front }}" alt="{{ ff.front_alt | escape }}"><span class="alt-flip-cap">{% if ff.front_caption %}<span class="alt-flip-line">{{ ff.front_caption }}</span>{% endif %}<span class="alt-flip-hint"><span class="on-hover">Hover</span><span class="on-touch">Tap</span> for a fun fact ↻</span></span></span>
      <span class="alt-flip-face back"><img src="{{ base_path }}{{ ff.photo }}" alt="{{ ff.alt | escape }}"><span class="alt-flip-cap"><b>Fun fact</b>{{ ff.text }}</span></span>
    </button>
    <script>document.currentScript.previousElementSibling.addEventListener('click', function () { this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true'); });</script>
  </aside></div>{% endif %}
  {% else %}<div class="alt-todo"><h3>Your in-depth introduction goes here</h3><p>Sarah to write: a few paragraphs on your background and what draws you to this work. Set <code>about</code> in <code>_data/portfolio_alt.yml</code> (blank lines start new paragraphs) and this box is replaced.</p></div>{% endif %}
</section>

<section class="record" id="groups">
  <h2>Groups I'm applying to</h2>
  <div class="alt-groups">
    {% for g in alt.groups %}
    <article class="card alt-group c-{{ g.color }}" id="group-{{ forloop.index }}">
      <span class="alt-band" aria-hidden="true"></span>
      <h3>{{ g.name }}</h3>
      <p class="meta">{{ g.pi }}</p>
      <p class="alt-start">Most relevant work:</p>
      <ul class="alt-links">
        {% for slug in g.work %}{% assign item = site.data.projects | where: "slug", slug | first %}{% assign feat = alt.featured | where: "slug", slug | first %}<li><a href="{% if feat %}#work-{{ slug }}{% else %}{{ base_path }}/portfolio/{{ slug }}/{% endif %}">{{ item.title }}</a></li>{% endfor %}
      </ul>
    </article>
    {% endfor %}
  </div>
</section>

<section class="record" id="featured">
  <h2>Featured work</h2>
  <div class="alt-tiles">
    {% for f in alt.featured %}{% assign item = site.data.projects | where: "slug", f.slug | first %}{% assign cover = f.cover | default: item.cover | default: item.photos[0].src %}{% assign fit = "" %}{% unless f.cover or item.cover %}{% if item.photos[0].fit %}{% assign fit = " contain" %}{% endif %}{% endunless %}
    {% assign tile_colors = "red,blue,green,yellow" | split: "," %}{% assign ci = forloop.index0 | modulo: 4 %}<a class="alt-tile c-{{ tile_colors[ci] }}" id="work-{{ item.slug }}" href="{{ base_path }}/portfolio/{{ item.slug }}/">
      <span class="alt-tile-cover{% unless cover %} empty{% endunless %}{{ fit }}">{% if cover %}<img src="{{ base_path }}{{ cover }}" alt="" loading="lazy">{% endif %}</span>
      <span class="alt-tile-body"><span class="alt-tile-title">{{ item.title }}</span><span class="alt-tile-meta">{{ item.role }}</span><span class="alt-tile-btns"><span class="btn primary">See the project <span aria-hidden="true">→</span></span></span></span>
    </a>
    {% endfor %}
  </div>
</section>

<section class="record" id="leadership">
  <h2>Community Engagement</h2>
  {% include brick/timeline.html items=site.data.leadership.leadership full=true %}
</section>

<section class="record" id="talks">
  <h2>Talks</h2>
  <div class="alt-tiles">
    {% assign talks = site.talks | sort: "order" %}
    {% assign tile_colors = "red,blue,green,yellow" | split: "," %}
    {% for t in talks %}{% assign ci = forloop.index0 | modulo: 4 %}{% assign t_photo = site.static_files | where: "path", t.photo | first %}
    {% capture t_cover %}{% if t_photo %}<img src="{{ base_path }}{{ t.photo }}" alt="{{ t.photo_alt | escape }}" loading="lazy">{% endif %}{% endcapture %}
    <div class="alt-tile static c-{{ tile_colors[ci] }}">
      {% if t.video %}<button type="button" class="alt-tile-cover video-cover{% unless t_photo %} empty{% endunless %}" data-video="{{ t.video }}" aria-label="Play the video: {{ t.title | escape }}, {{ t.when }}">{{ t_cover }}<span class="video-play-brick" aria-hidden="true"></span></button>
      {% else %}<span class="alt-tile-cover{% unless t_photo %} empty{% endunless %}">{{ t_cover }}</span>{% endif %}
      <span class="alt-tile-body"><span class="alt-tile-title">{{ t.title }}</span><span class="alt-tile-meta">{{ t.role }}, {{ t.when }}</span>
        {% if t.video or t.link %}<span class="alt-tile-btns">{% if t.video %}<button type="button" class="btn primary video-cover" data-video="{{ t.video }}">Watch the video <span aria-hidden="true">▶</span></button>{% endif %}{% if t.link %}<a class="btn{% unless t.video %} primary{% endunless %}" href="{{ t.link }}" target="_blank" rel="noopener">{{ t.link_label | default: "See the event" }} <span aria-hidden="true">↗</span></a>{% endif %}</span>{% endif %}
      </span>
    </div>
    {% endfor %}
  </div>
</section>
<dialog class="video-dialog" aria-label="Video">
  <button type="button" class="video-dialog-close" aria-label="Close the video">×</button>
  <div class="video-dialog-frame"></div>
</dialog>
<script>
  (function () {
    var dlg = document.querySelector('.video-dialog'); if (!dlg) return;
    var box = dlg.querySelector('.video-dialog-frame');
    document.querySelectorAll('.video-cover').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = btn.getAttribute('data-video'); f.title = btn.getAttribute('aria-label');
        f.allow = 'autoplay; encrypted-media; fullscreen'; f.setAttribute('allowfullscreen', '');
        box.replaceChildren(f); dlg.showModal();
      });
    });
    function shut() { dlg.close(); }
    dlg.querySelector('.video-dialog-close').addEventListener('click', shut);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) shut(); });
    dlg.addEventListener('close', function () { box.replaceChildren(); });
  })();
</script>

<section class="record" id="background">
  <h2>Background</h2>
  <h3 class="sub">Education</h3>
  <ul class="plain">
    {% for e in site.data.home.education %}<li class="edu"><div class="edu-top"><strong>{{ e.school }}</strong><small>{{ e.degree }}</small><small class="edu-when">{{ e.dates }}</small></div>{% include brick/scholarship.html s=e.scholarship %}</li>
    {% endfor %}
    {% for e in alt.extra_education %}<li class="edu"><div class="edu-top"><strong>{{ e.school }}</strong><small>{{ e.degree }}</small><small class="edu-when">{{ e.dates }}</small></div>{% if e.detail %}<p class="li-about">{{ e.detail }}</p>{% endif %}</li>
    {% endfor %}
  </ul>
  <h3 class="sub">Research experience</h3>
  {% include brick/timeline.html items=site.data.research.experience full=true %}
  <h3 class="sub">Research programs</h3>
  {% include brick/timeline.html items=site.data.research.programs full=true %}
  <h3 class="sub">Experiences</h3>
  <ul class="plain">
    {% assign j = site.data.experience | first %}<li><strong>{{ j.title }}</strong><small>{{ j.org }}, {{ j.when }}</small></li>
    {% for b in alt.background %}<li><strong>{{ b.title }}</strong><small>{{ b.org }}{% if b.when != "" %}, {{ b.when }}{% endif %}</small>{% if b.detail %}<p class="li-about">{{ b.detail }}</p>{% endif %}</li>
    {% endfor %}
  </ul>
  <p class="alt-end-btns"><a class="btn primary" href="{{ base_path }}/cv/">See the full CV <span aria-hidden="true">→</span></a> <a class="btn" href="{{ base_path }}/">Visit my main site <span aria-hidden="true">→</span></a></p>
</section>
