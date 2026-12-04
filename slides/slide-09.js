/* ==========================================================================
   Slide 09: The Producer — Lactococcus lactis (Editorial SEM Plate)
   ========================================================================== */

window.registerSlide({
  id: 9,
  act: "Act II — Inside the Cellular Factory",
  title: "The Producer — Lactococcus lactis",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1rem, 2vh, 1.45rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow">Act II · Microbial Cell Factory</span>
          <h1 class="slide-title">The Producer — <em style="padding-right: 0.14em;">Lactococcus lactis</em> subsp. <em>lactis</em></h1>
          <p class="slide-subtitle">
            A food-grade Lactic Acid Bacterium with centuries of safe dairy fermentation history—making it the industrial host of choice.
          </p>
        </div>

        <span class="opener-pill" style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-primary); font-weight: 600;">
          Gram+ · Ovoid Diplococci
        </span>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: Museum-Grade SEM Micrograph Plate with Scale Bar & Micro-Callouts -->
        <article class="card no-hover reveal reveal-d1" style="padding: 0.85rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem; background: var(--bg-surface);">
          <div class="editorial-image-frame s9-plate-frame" style="position: relative; width: 100%; aspect-ratio: 16 / 10; border-radius: 14px; overflow: hidden; border: 1px solid var(--border-hairline); background: #EAE4D9;">
            <img
              src="assets/images/slide-09-llactis.png"
              alt="Warm-monochrome SEM micrograph of ovoid Lactococcus lactis diplococci and short chains showing division septa"
              class="editorial-image s9-plate-img"
              style="width: 100%; height: 100%; object-fit: cover; object-position: center; transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);"
            />

            <!-- Precision Microscopy Callout & Scale Overlay -->
            <svg
              viewBox="0 0 640 400"
              preserveAspectRatio="xMidYMid meet"
              style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <!-- Callout 1: Division Septa -> exact center pinch at (322, 190) -->
              <path d="M196 46 H266 L320 184" stroke="#111111" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="321" cy="187" r="4.5" fill="#FAF8F5" stroke="#111111" stroke-width="1.5" />
              <rect x="28" y="28" width="168" height="32" rx="16" fill="rgba(250, 248, 245, 0.94)" stroke="rgba(17, 17, 17, 0.24)" stroke-width="1.1" />
              <circle cx="46" cy="44" r="3" fill="#111111" />
              <text x="57" y="48" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="11.5" font-weight="600">Division Septa</text>

              <!-- Callout 2: Ovoid Diplococci -> foreground ovoid cell at (276, 222) -->
              <path d="M204 310 H248 L274 226" stroke="#111111" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="275" cy="222" r="4.5" fill="#FAF8F5" stroke="#111111" stroke-width="1.5" />
              <rect x="28" y="294" width="176" height="32" rx="16" fill="rgba(250, 248, 245, 0.94)" stroke="rgba(17, 17, 17, 0.24)" stroke-width="1.1" />
              <circle cx="46" cy="310" r="3" fill="#111111" />
              <text x="57" y="314" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="11.5" font-weight="600">Ovoid Diplococci</text>

              <!-- Scale Bar Overlay Bottom-Right -->
              <rect x="448" y="344" width="166" height="34" rx="10" fill="rgba(17, 17, 17, 0.86)" />
              <line x1="464" y1="364" x2="514" y2="364" stroke="#FAF8F5" stroke-width="2.2" stroke-linecap="round" />
              <line x1="464" y1="359" x2="464" y2="369" stroke="#FAF8F5" stroke-width="1.4" />
              <line x1="514" y1="359" x2="514" y2="369" stroke="#FAF8F5" stroke-width="1.4" />
              <text x="524" y="365" fill="#FAF8F5" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="600">2 µm · SEM</text>
            </svg>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.1rem 0.35rem; gap: 0.75rem;">
            <span class="meta-label">Microscopy Plate · Hover to Inspect</span>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink-secondary); white-space: nowrap;">0.5–1.2 µm Cocci · Short Chains</span>
          </div>
        </article>

        <!-- Right Column: 4 Industrial Advantage Cards -->
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.95rem;">
          <article class="card stat-card reveal reveal-d1">
            <div class="stat-card-top">
              <span class="stat-tag">01 · Safety</span>
              <span class="opener-pill">GRAS</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Food-Grade Host</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Naturally lacks LPS endotoxins and spore-forming hazards, simplifying regulatory clearance for food additive E234.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d2">
            <div class="stat-card-top">
              <span class="stat-tag">02 · Oxygen</span>
              <span class="opener-pill">No Sparging</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Aerotolerant Anaerobe</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Grows vigorously without energy-intensive air sparging, cutting bioreactor power demand and foaming risk.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d3">
            <div class="stat-card-top">
              <span class="stat-tag">03 · Metabolism</span>
              <span class="opener-pill">&gt;90% Lactate</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Homolactic Fermentation</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Converts glucose or lactose almost exclusively into L-(+)-lactic acid—driving rapid self-acidification in the tank.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d4">
            <div class="stat-card-top">
              <span class="stat-tag">04 · Kinetics</span>
              <span class="opener-pill">Log-Phase</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Growth-Associated Synthesis</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Nisin production tracks active biomass growth—meaning every bioprocess lever that extends log phase boosts titer.
            </p>
          </article>
        </div>
      </section>

      <p class="slide-source reveal reveal-d5">
        Sources: De Vuyst &amp; Vandamme (1992) J. Gen. Microbiol.; Kleerebezem et al. (1997) Appl. Environ. Microbiol.
      </p>
    </div>
  `,
});
