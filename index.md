---
layout: frontpage
title: AI engineering and autonomous robots
description: Windo’s work in AI engineering, autonomous robots, web apps and business automation.
---
<section class="intro">
  <canvas class="sky" aria-hidden="true"></canvas>
  <div class="wordmark">windo</div>
  <h1><span>AI engineering</span> &amp; autonomous robots</h1>
  <p>I also build web apps, dashboards and tools that automate routine tasks.</p>
  <button class="motion" type="button" hidden>Pause motion</button>
</section>

<section aria-labelledby="work">
  <div class="section-heading">
    <h2 id="work">Selected work</h2>
    <a href="/projects.html">All projects</a>
  </div>
  <div class="editorial">
    {% assign selection = "Budaya AI|E-Jet|Restock WMS|Canvas App|Storio" | split: "|" %}
    {% for title in selection %}
      {% assign project = site.data.project_list | where: "title", title | first %}
      <a class="feature" href="/projects.html#{{ project.title | slugify }}">
        <img src="{{ project.url.thumb }}" alt="">
        <div>
          <h3>{{ project.title }}</h3>
          <p>{{ project.caption }}</p>
          <small>{{ project.meta.role }} · {{ project.meta.year }}</small>
        </div>
      </a>
    {% endfor %}
  </div>
</section>

<section class="closing-cta">
  <h2>What would you like to automate?</h2>
  <a href="mailto:herwindo.artono@gmail.com">Tell me about your project</a>
</section>
