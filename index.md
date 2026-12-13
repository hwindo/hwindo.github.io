---
layout: frontpage
title: Digital products that give your business a clearer way forward
description: Windo helps SME owners turn business needs into useful websites, landing pages, internal tools, and systems.
---

<section class="summit-hero">
  <div class="summit-hero__copy">
    <h1>Build the digital product your business has been waiting for.</h1>
    <p>Whether the need is customer-facing, operational, or still hard to name, Windo turns it into a practical website, landing page, internal tool, or system—with a route you can understand.</p>
    <div class="action-group">
      <a class="button button-accent" href="mailto:herwindo.artono@gmail.com?subject=Let's%20talk%20about%20my%20digital%20product">Start with the problem</a>
      <a class="text-link text-link--light" href="/projects.html">See the work</a>
    </div>
  </div>
  <figure class="summit-hero__view">
    <img src="/assets/img/windo-mountain-hero.webp" srcset="/assets/img/windo-mountain-hero-small.webp 800w, /assets/img/windo-mountain-hero.webp 1600w" sizes="(max-width: 800px) 100vw, 55vw" alt="Clouds moving across a mountain ridge" fetchpriority="high">
  </figure>
</section>

<section class="work-rail" aria-labelledby="featured-work-title">
  <div class="rail-heading">
    <h2 id="featured-work-title">Proof should look like something useful in the real world.</h2>
    <p>Selected work across customer experience, operations, and the systems that hold a business together.</p>
  </div>
  <div class="project-reel" role="list">
    {% for project in site.data.featured_work %}
    <article class="reel-item" role="listitem">
      <video controls playsinline preload="none" poster="{{ project.poster }}" aria-label="{{ project.title | escape }} video preview">
        <source src="{{ project.video }}" type="video/mp4">
        <img src="{{ project.poster }}" alt="Preview of {{ project.title | escape }}">
      </video>
      <div class="reel-item__copy">
        <p>{{ project.context }}</p>
        <h3><a href="{{ project.url }}">{{ project.title }}</a></h3>
        <p>{{ project.description }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
  <a class="text-link text-link--light" href="/projects.html">Explore all work</a>
</section>

<section class="guide-proof" aria-labelledby="guide-proof-title">
  <div><h2 id="guide-proof-title">You bring the business signal. Windo helps turn it into a buildable route.</h2></div>
  <dl>
    <div><dt>Find the real need</dt><dd>Connect the idea, workflow, customer moment, or bottleneck to what the business actually needs next.</dd></div>
    <div><dt>Choose the useful shape</dt><dd>Work out whether the right answer is a website, landing page, internal tool, system, or something smaller to begin with.</dd></div>
    <div><dt>Make it real</dt><dd>Carry the work from product thinking through interface and engineering, without losing the reason it started.</dd></div>
  </dl>
</section>

<section class="closing-cta">
  <p>There is usually a way forward.</p>
  <h2>Tell Windo where your business needs technology to pull its weight.</h2>
  <a class="button button-accent" href="mailto:herwindo.artono@gmail.com?subject=Let's%20talk%20about%20my%20digital%20product">Start a conversation</a>
</section>
