/* ==========================================================================
   Slide 02: The Silent Crisis — Food Spoilage
   ========================================================================== */

window.registerSlide({
  id: 2,
  act: "Act I — The Problem & The Molecule",
  title: "The Silent Crisis — Food Spoilage",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard">
      <header class="slide-header reveal">
        <span class="eyebrow">Act I · Global Context</span>
        <h1 class="slide-title">The Silent Crisis — Food Spoilage</h1>
      </header>

      <section class="hero-metric-row reveal reveal-d1" style="align-items: center; justify-content: space-between; gap: 2rem;" aria-label="Global food loss statistic">
        <div style="display: flex; align-items: baseline; gap: clamp(1.5rem, 3.5vw, 3rem); flex: 1;">
          <div id="s2-hero-metric" class="hero-metric-figure" style="min-width: 145px;">~1/3</div>
          <div class="hero-metric-context">
            <p class="hero-metric-lead" style="letter-spacing: -0.015em;">
              of all global food production is lost or wasted every year.
            </p>
            <p class="hero-metric-note">
              Microbial contamination and post-harvest spoilage account for a primary share of preventable losses across dairy, meat, and ready-to-eat supply chains.
            </p>
          </div>
        </div>
        <div class="editorial-image-frame" style="width: 248px; aspect-ratio: 16 / 9; flex-shrink: 0; border-radius: 18px; overflow: hidden;">
          <img
            src="assets/images/slide-02-spoilage.png"
            alt="Minimalist editorial still life of fresh produce under a glass cloche"
            class="editorial-image"
            style="width: 100%; height: 100%; object-fit: cover; object-position: center;"
          />
        </div>
      </section>

      <section class="grid-3" aria-label="Spoilage impact breakdown">
        <!-- Card 1: Economic Impact -->
        <article class="card stat-card reveal reveal-d2">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2.25V15.75M12.375 5.25H7.125C5.88236 5.25 4.875 6.25736 4.875 7.5C4.875 8.74264 5.88236 9.75 7.125 9.75H10.875C12.1176 9.75 13.125 10.7574 13.125 12C13.125 13.2426 12.1176 14.25 10.875 14.25H4.875" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <span class="stat-tag">01 · Economics</span>
          </div>
          <div id="s2-cost-metric" class="stat-value">~$750B–$1T</div>
          <h2 class="stat-title">Annual Economic Cost</h2>
          <p class="stat-desc">
            Roughly 1.3 billion tonnes/year never reach consumption—~$750B in direct producer losses, rising to ~$1T+ when environmental costs are included.
          </p>
        </article>

        <!-- Card 2: Shelf-Life Bottlenecks -->
        <article class="card stat-card reveal reveal-d3">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="6.75" stroke="currentColor" stroke-width="1.5" />
                <path d="M9 5.25V9L11.625 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <span class="stat-tag">02 · Distribution</span>
          </div>
          <div class="stat-value">Cold-Chain</div>
          <h2 class="stat-title">Shelf-Life Bottlenecks</h2>
          <p class="stat-desc">
            Temperature fluctuations during transit accelerate bacterial outgrowth, compressing distribution windows for fresh and chilled foods.
          </p>
        </article>

        <!-- Card 3: Microbial Spoilage Role -->
        <article class="card stat-card reveal reveal-d4">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="3.75" stroke="currentColor" stroke-width="1.5" />
                <path d="M9 2.25V4.5M9 13.5V15.75M2.25 9H4.5M13.5 9H15.75M4.227 4.227L5.818 5.818M12.182 12.182L13.773 13.773M13.773 4.227L12.182 5.818M5.818 12.182L4.227 13.773" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </div>
            <span class="stat-tag">03 · Biology</span>
          </div>
          <div class="stat-value">Spores &amp; Toxins</div>
          <h2 class="stat-title">Microbial Spoilage Role</h2>
          <p class="stat-desc">
            Heat-resistant spores and psychrotrophic Gram-positive pathogens survive mild processing, causing gas defects, off-flavors, and safety risks.
          </p>
        </article>
      </section>

      <p class="slide-source reveal reveal-d5">
        Source: FAO (2011) Global Food Losses and Food Waste; FAO (2014) Food Wastage Footprint: Full-Cost Accounting.
      </p>
    </div>
  `,
  onMount: (container) => {
    const heroEl = container.querySelector("#s2-hero-metric");
    const costEl = container.querySelector("#s2-cost-metric");

    const stopHero = window.animateCounter(heroEl, {
      from: 0,
      to: 33,
      duration: 620,
      format: (v, done) => (done ? "~1/3" : `~${Math.round(v)}%`),
    });

    const stopCost = window.animateCounter(costEl, {
      from: 100,
      to: 1000,
      duration: 720,
      format: (v, done) => {
        if (done) return "~$750B–$1T";
        const val = Math.round(v);
        return val >= 1000 ? "~$1T" : `~$${val}B`;
      },
    });

    return () => {
      stopHero();
      stopCost();
    };
  },
});
