/* ==========================================================================
   Slide 03: The Microbial Culprits
   ========================================================================== */

window.registerSlide({
  id: 3,
  act: "Act I — The Problem & The Molecule",
  title: "The Microbial Culprits",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 2rem;">
        <div style="flex: 1;">
          <span class="eyebrow">Act I · Target Gram-Positive Organisms</span>
          <h1 class="slide-title">The Microbial Culprits</h1>
          <p class="slide-subtitle">
            Three high-priority Gram-positive bacteria that evade standard refrigeration or mild thermal processing across food supply chains.
          </p>
        </div>
        <div class="editorial-image-frame" style="width: 246px; aspect-ratio: 16 / 9; flex-shrink: 0; border-radius: 18px; overflow: hidden;">
          <img
            src="assets/images/slide-03-culprits.png"
            alt="Minimalist warm-monochrome 3D microscopy render of rod-shaped Gram-positive bacilli"
            class="editorial-image"
            style="width: 100%; height: 100%; object-fit: cover; object-position: 78% center;"
          />
        </div>
      </header>

      <section class="grid-3" aria-label="Target Gram-positive pathogens and spoilage organisms">
        <!-- Card 1: Listeria monocytogenes -->
        <article class="card stat-card reveal reveal-d1">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="4" y="6.75" width="10" height="4.5" rx="2.25" stroke="currentColor" stroke-width="1.5" />
                <g class="anim-flagella">
                  <path d="M9 2.5V4.5M9 13.5V15.5M5.5 3.7L6.7 5.1M12.5 3.7L11.3 5.1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
                </g>
              </svg>
            </div>
            <span class="stat-tag">Gram+ · Psychrotroph</span>
          </div>

          <h2 class="organism-name">Listeria monocytogenes</h2>

          <div>
            <div class="spec-row">
              <span class="spec-key">Min. Growth</span>
              <span class="spec-val">~−0.4°C to 4°C</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Spore Former</span>
              <span class="spec-val">No (Vegetative)</span>
            </div>
          </div>

          <p class="stat-desc">
            Multiplies slowly at standard refrigeration temperatures; causes severe listeriosis and triggers strict FDA zero-tolerance in RTE foods.
          </p>

          <div class="matrix-pills">
            <span class="matrix-pill">Soft Cheeses</span>
            <span class="matrix-pill">RTE Deli Meats</span>
            <span class="matrix-pill">Smoked Fish</span>
          </div>
        </article>

        <!-- Card 2: Clostridium botulinum -->
        <article class="card stat-card reveal reveal-d2">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="3" y="6.5" width="12" height="5" rx="2.5" stroke="currentColor" stroke-width="1.5" />
                <circle class="anim-spore" cx="11.5" cy="9" r="1.5" stroke="currentColor" stroke-width="1.3" />
              </svg>
            </div>
            <span class="stat-tag">Gram+ · Strict Anaerobe</span>
          </div>

          <h2 class="organism-name">Clostridium botulinum</h2>

          <div>
            <div class="spec-row">
              <span class="spec-key">Spore Inactivation</span>
              <span class="spec-val">121°C (pH &gt; 4.6)</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Primary Hazard</span>
              <span class="spec-val">Botulinum Neurotoxin</span>
            </div>
          </div>

          <p class="stat-desc">
            Heat-resistant endospores survive boiling (100°C) and germinate in oxygen-free, low-acid sealed matrices, producing lethal neurotoxin.
          </p>

          <div class="matrix-pills">
            <span class="matrix-pill">Low-Acid Canned</span>
            <span class="matrix-pill">Cheese Spreads</span>
            <span class="matrix-pill">Vacuum-Packed</span>
          </div>
        </article>

        <!-- Card 3: Bacillus cereus -->
        <article class="card stat-card reveal reveal-d3">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <g class="anim-bacillus">
                  <rect x="3" y="6.5" width="12" height="5" rx="2.5" stroke="currentColor" stroke-width="1.5" />
                  <circle cx="9" cy="9" r="1.4" fill="currentColor" />
                </g>
              </svg>
            </div>
            <span class="stat-tag">Gram+ · Facultative</span>
          </div>

          <h2 class="organism-name">Bacillus cereus</h2>

          <div>
            <div class="spec-row">
              <span class="spec-key">Thermal Survival</span>
              <span class="spec-val">Survives Pasteurization</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Toxins</span>
              <span class="spec-val">Cereulide &amp; Enterotoxins</span>
            </div>
          </div>

          <p class="stat-desc">
            Spores survive ~72°C pasteurization and cause sweet-curdling dairy spoilage, emetic (heat-stable cereulide), and diarrheal syndromes.
          </p>

          <div class="matrix-pills">
            <span class="matrix-pill">Pasteurized Milk</span>
            <span class="matrix-pill">Cooked Rice/Pasta</span>
            <span class="matrix-pill">Dairy Desserts</span>
          </div>
        </article>
      </section>

      <p class="slide-source reveal reveal-d4">
        Sources: FDA Bad Bug Book (2nd ed.); USDA-FSIS Listeria Guidelines; IFT / NIH Foodborne Spore Reviews.
      </p>
    </div>
  `,
});
