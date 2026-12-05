---
title: Works
permalink: /works/
description: Selected art projects and exhibitions by Josh Davila.
---
<h1 class="works-heading">Works</h1>
{% include studio-tiles.html %}

<section class="section">
  <h2>Selected projects</h2>
  <div class="card-grid">
  {% for project in site.data.projects %}
    {% if project.status != "needs assets" and project.public != false %}
    <article class="card">
      {% if project.hero_image %}
      <img class="card-media"
           src="{{ project.hero_image | relative_url }}"
           alt="{{ project.hero_alt }}"
           loading="lazy"
           decoding="async">
      {% endif %}
      <div class="card-body">
        {% assign public_status = project.status | replace: "_", " " | capitalize %}
        <p class="card-meta">{{ project.date_display }} · {{ public_status }}</p>
        <h2>{{ project.title }}</h2>
        <p>{{ project.summary }}</p>
        {% if project.page_url %}<a class="text-link" href="{{ project.page_url | relative_url }}">View project →</a>{% endif %}
      </div>
    </article>
    {% endif %}
  {% endfor %}
  </div>
</section>

<section class="section callout">
  <h2>Projects in development</h2>
  {% for project in site.data.projects %}
    {% if project.status == "needs assets" and project.public != false %}
      <h3>{{ project.title }}</h3>
      <p>{{ project.summary }}</p>
    {% endif %}
  {% endfor %}
</section>
