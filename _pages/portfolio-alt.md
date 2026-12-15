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
---

{% include base_path %}
{% assign alt = site.data.portfolio_alt %}
{% comment %} Hidden for now (Sarah); remove this comment wrapper to show it again.
<p class="alt-for">Prepared for the MIT Media Lab</p>
{% endcomment %}

<section class="record" id="about">
  <h2>About me</h2>
  {% if alt.about and alt.about != "" %}<div class="alt-about">{{ alt.about | markdownify }}</div>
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
      {% if g.draft %}<p class="alt-draft">Draft</p>{% endif %}
      <p>{{ g.fit }}</p>
      <p class="alt-start">Especially relevant:</p>
      <ul class="alt-links">
        {% for f in alt.featured %}{% if f.groups contains g.id %}{% assign item = site.data.projects | where: "slug", f.slug | first %}<li><a href="#work-{{ f.slug }}">{{ item.title }}</a></li>{% endif %}{% endfor %}
      </ul>
    </article>
    {% endfor %}
  </div>
</section>

<section class="record" id="featured">
  <h2>Featured work</h2>
  <div class="alt-work">
    {% for f in alt.featured %}{% assign item = site.data.projects | where: "slug", f.slug | first %}{% include brick/project.html item=item style="alt" note=f groups=alt.groups %}
    {% endfor %}
  </div>
</section>

<section class="record" id="leadership">
  <h2>Community leadership</h2>
  <ul class="alt-chips" aria-label="Relevant to">
    {% for gid in alt.leadership.groups %}{% assign g = alt.groups | where: "id", gid | first %}<li class="c-{{ g.color }}">{{ g.name }}</li>{% endfor %}
  </ul>
  {% include brick/timeline.html items=site.data.leadership.leadership full=true %}
  <ul class="plain two-col alt-more">
    {% for r in site.data.leadership.other %}{% for key in alt.leadership.other %}{% if r.title contains key %}<li><strong>{{ r.title }}</strong>{% if r.detail != "" %}<small>{{ r.detail }}</small>{% endif %}</li>{% endif %}{% endfor %}{% endfor %}
  </ul>
</section>

<section class="record" id="talks">
  <h2>Talks</h2>
  <ul class="alt-chips" aria-label="Relevant to">
    {% for gid in alt.talks.groups %}{% assign g = alt.groups | where: "id", gid | first %}<li class="c-{{ g.color }}">{{ g.name }}</li>{% endfor %}
  </ul>
  <ul class="plain">
    {% assign talks = site.talks | sort: "order" %}
    {% for t in talks %}<li><strong>{{ t.title }}</strong><small>{{ t.role }}, {{ t.when }}{% assign ex = t.excerpt | strip_html | strip %}{% if ex != "" %}. {{ ex }}{% endif %}</small></li>
    {% endfor %}
  </ul>
</section>

<section class="record" id="background">
  <h2>Background</h2>
  <h3 class="sub">Education</h3>
  <ul class="plain">
    {% for e in site.data.home.education %}<li><strong>{{ e.school }}</strong><small>{{ e.degree }}, {{ e.dates }}</small></li>
    {% endfor %}
  </ul>
  <h3 class="sub">Research experience</h3>
  {% include brick/timeline.html items=site.data.research.experience full=true %}
  <h3 class="sub">Research programs</h3>
  {% include brick/timeline.html items=site.data.research.programs full=true %}
  <h3 class="sub">Programs and work</h3>
  <ul class="plain">
    {% assign j = site.data.experience | first %}<li><strong>{{ j.title }}</strong><small>{{ j.org }}, {{ j.when }}</small></li>
    {% for b in alt.background %}<li><strong>{{ b.title }}</strong><small>{{ b.org }}{% if b.when != "" %}, {{ b.when }}{% endif %}</small>{% if b.detail %}<p class="li-about">{{ b.detail }}</p>{% endif %}</li>
    {% endfor %}
  </ul>
  <p class="sub-more"><a href="{{ base_path }}/cv/">See the full CV</a></p>
</section>
