/* ==========================================================================
   Slide 04: The Chemical Preservative Paradox
   ========================================================================== */

window.registerSlide({
  id: 4,
  act: "Act I — The Problem & The Molecule",
  title: "The Chemical Preservative Paradox",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard">
      <header class="slide-header reveal">
        <span class="eyebrow">Act I · Market &amp; Safety Tension</span>
        <h1 class="slide-title">The Chemical Preservative Paradox</h1>
        <p class="slide-subtitle">
          Food manufacturers face a tightening squeeze between strict microbial safety mandates and consumer rejection of synthetic additives.
        </p>
      </header>

      <section class="grid-2 split-focus-group" aria-label="Synthetic preservatives versus bio-preservation">
        <!-- Left Column: Synthetic Legacy -->
        <article class="card split-card split-focus-item reveal-left reveal-d1">
          <div class="split-card-header">
            <div>
              <span class="opener-pill" style="margin-bottom: 0.45rem; display: inline-block;">Conventional Chemistry</span>
              <h2 class="split-card-title">Synthetic Legacy</h2>
            </div>
            <div class="stat-icon" aria-hidden="true">
              <svg class="soft-breathe" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M7.5 2.5H10.5M8 2.5V6.2L4.2 13.1C3.8 13.8 4.3 14.75 5.1 14.75H12.9C13.7 14.75 14.2 13.8 13.8 13.1L10 6.2V2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>

          <ul class="editorial-list">
            <li>
              <span class="editorial-list-head">Nitrites &amp; Nitrates (E249–E252)</span>
              <span class="editorial-list-body">
                Essential against <em>C. botulinum</em> in cured meats, yet react with amines under heat or gastric acidity to form carcinogenic nitrosamines.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">Benzoates (E210–E213)</span>
              <span class="editorial-list-body">
                Can decarboxylate in the presence of ascorbic acid (Vitamin C) under heat and light to form trace benzene, prompting industry reformulation.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">Sorbates &amp; E-Number Fatigue</span>
              <span class="editorial-list-body">
                Broad synthetic additives face tightened EFSA Acceptable Daily Intakes (ADIs), off-flavor thresholds, and growing Clean-Label shopper avoidance.
              </span>
            </li>
          </ul>
        </article>

        <!-- Right Column: Bio-Preservation Imperative -->
        <article class="card split-card split-focus-item reveal-right reveal-d2">
          <div class="split-card-header">
            <div>
              <span class="opener-pill" style="margin-bottom: 0.45rem; display: inline-block; background: #111111; color: #FFFFFF; border-color: #111111;">Targeted Biology</span>
              <h2 class="split-card-title">Bio-Preservation Imperative</h2>
            </div>
            <div class="stat-icon" style="background: #FFFFFF; border-color: #111111;" aria-hidden="true">
              <svg class="soft-breathe" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2.25L14.25 4.5V8.625C14.25 12.15 12.01 15.14 9 16.125C5.99 15.14 3.75 12.15 3.75 8.625V4.5L9 2.25Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M6.75 9L8.25 10.5L11.25 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>

          <ul class="editorial-list">
            <li>
              <span class="editorial-list-head">Clean-Label Compatibility</span>
              <span class="editorial-list-body">
                Naturally fermented bacteriocins satisfy consumer preference for recognizable, non-synthetic preservation without harsh chemical processing.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">Nanomolar Precision</span>
              <span class="editorial-list-body">
                Selectively targets Gram-positive pathogens and spore outgrowth while sparing benign starter cultures and preserving product sensory quality.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">Zero Persistent Residues</span>
              <span class="editorial-list-body">
                Proteinaceous peptides are broken down by human digestive enzymes, eliminating bioaccumulation or toxic chemical reaction byproducts.
              </span>
            </li>
          </ul>
        </article>
      </section>

      <p class="slide-source reveal reveal-d3">
        Sources: EFSA ANS Panel (2017) Re-evaluation of Nitrites (E 249–250); FDA Survey on Benzene in Soft Drinks &amp; Beverages.
      </p>
    </div>
  `,
});
