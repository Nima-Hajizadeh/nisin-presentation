/* ==========================================================================
   Slide 20: Global Strategy 3 — In-Situ Product Removal (ISPR)
   ========================================================================== */

window.registerSlide({
  id: 20,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Global Strategy 3 — In-Situ Product Removal",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1rem, 2.2vh, 1.55rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act IV · Global Strategy 03</span>
        <h1 class="slide-title">In-Situ Product Removal (ISPR)</h1>
        <p class="slide-subtitle">
          Breaking the <strong>Product Inhibition &amp; Self-Immunity Ceiling</strong> (Slides 12 &amp; 14) by extracting Nisin continuously during fermentation.
        </p>
      </header>

      <section class="grid-3" aria-label="Three coupled ISPR architectures">
        <!-- Card 1: Online Foam Fractionation -->
        <article class="card stat-card reveal reveal-d1" style="gap: 0.75rem;">
          <div class="stat-card-top">
            <span class="stat-tag">01 · Interfacial</span>
            <span class="opener-pill">Amphipathic</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.55rem;">
            <svg viewBox="0 0 240 100" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Online foam fractionation column above bioreactor">
              <rect x="44" y="56" width="84" height="36" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
              <rect x="46" y="68" width="80" height="22" rx="4" fill="#F2EFE9" />
              <rect x="74" y="10" width="24" height="48" rx="4" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
              <g class="anim-foam-rise">
                <circle cx="82" cy="44" r="3" fill="#F2EFE9" stroke="#111111" stroke-width="1.1" />
                <circle cx="90" cy="33" r="3.4" fill="#F2EFE9" stroke="#111111" stroke-width="1.1" />
                <circle cx="84" cy="21" r="2.8" fill="#111111" />
              </g>
              <path class="anim-pipe-march" d="M98 18 H172 V44" stroke="#111111" stroke-width="1.4" />
              <rect x="150" y="44" width="52" height="28" rx="6" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
              <text x="176" y="61" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Foamate</text>
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.06rem;">Online Foam Fractionation</h2>
          <p class="stat-desc" style="font-size: 0.84rem;">
            Gas bubbles capture surface-active Nisin at the air–liquid interface, lifting enriched foam out continuously without chemical solvents.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">High Enrichment</span>
            <span class="matrix-pill">Sterility Control</span>
          </div>
        </article>

        <!-- Card 2: Cross-Flow Membrane Bioreactor -->
        <article class="card stat-card reveal reveal-d2" style="gap: 0.75rem;">
          <div class="stat-card-top">
            <span class="stat-tag">02 · Filtration</span>
            <span class="opener-pill">UF / MF Loop</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.55rem;">
            <svg viewBox="0 0 240 100" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-flow membrane bioreactor recycling cells and harvesting Nisin permeate">
              <rect x="24" y="28" width="66" height="58" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
              <rect x="26" y="48" width="62" height="36" rx="6" fill="#F2EFE9" />
              <text x="57" y="70" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Cells Kept</text>

              <!-- Membrane Cassette -->
              <rect x="128" y="28" width="58" height="30" rx="5" fill="#F2EFE9" stroke="#111111" stroke-width="1.4" />
              <line x1="134" y1="43" x2="180" y2="43" stroke="#111111" stroke-width="1.3" stroke-dasharray="3 2" />

              <!-- Recycle Loop -->
              <path class="anim-pipe-march" d="M90 38 H128" stroke="#111111" stroke-width="1.4" />
              <path class="anim-pipe-march" d="M128 52 H90" stroke="#57575A" stroke-width="1.4" />

              <!-- Permeate Output -->
              <path class="anim-pipe-march" d="M157 58 V84 H206" stroke="#111111" stroke-width="1.5" />
              <text x="206" y="78" text-anchor="end" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Permeate →</text>
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.06rem;">Membrane Bioreactor (UF/MF)</h2>
          <p class="stat-desc" style="font-size: 0.84rem;">
            Tangential-flow membranes recycle <em>L. lactis</em> cells back to the tank while continuously harvesting cell-free Nisin permeate.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">Cell Recycle</span>
            <span class="matrix-pill">Fouling Management</span>
          </div>
        </article>

        <!-- Card 3: Adsorption Resins & ATPS -->
        <article class="card stat-card reveal reveal-d3" style="gap: 0.75rem;">
          <div class="stat-card-top">
            <span class="stat-tag">03 · Selective Capture</span>
            <span class="opener-pill">Resin / ATPS</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.55rem;">
            <svg viewBox="0 0 240 100" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Selective adsorption resin beads and aqueous two-phase partitioning">
              <rect x="28" y="20" width="84" height="64" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
              <circle cx="52" cy="40" r="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
              <circle cx="72" cy="36" r="7" fill="#111111" />
              <circle cx="90" cy="48" r="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
              <circle cx="58" cy="64" r="7" fill="#111111" />
              <circle cx="80" cy="66" r="7" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />

              <path class="anim-pipe-march" d="M112 52 H144" stroke="#111111" stroke-width="1.4" />

              <!-- ATPS Two-Phase Column -->
              <rect x="148" y="20" width="64" height="64" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
              <rect x="150" y="22" width="60" height="28" rx="6" fill="#F2EFE9" />
              <line x1="150" y1="50" x2="210" y2="50" stroke="#111111" stroke-width="1.2" stroke-dasharray="3 2" />
              <text x="180" y="39" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">PEG + Nisin</text>
              <text x="180" y="70" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5">Salt Phase</text>
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.06rem;">Adsorption Resins &amp; ATPS</h2>
          <p class="stat-desc" style="font-size: 0.84rem;">
            Amberlite / silicic resins or PEG–salt Aqueous Two-Phase Systems selectively sequester Nisin, keeping free broth levels non-inhibitory.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">High Selectivity</span>
            <span class="matrix-pill">Nutrient Retention</span>
          </div>
        </article>
      </section>

      <p class="slide-source reveal reveal-d4">
        Sources: Liu et al. (2010) Foam Fractionation; Yang et al. (1992) AEM; Jozala et al. (2008) ATPS; Pongtharangkul &amp; Demirci (2007).
      </p>
    </div>
  `,
});
