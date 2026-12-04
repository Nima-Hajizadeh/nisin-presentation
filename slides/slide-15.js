/* ==========================================================================
   Slide 15: Industrial Case Study — IFF (Danisco) Nisaplin®
   ========================================================================== */

window.registerSlide({
  id: 15,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Industrial Case Study — IFF Nisaplin®",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.8vh, 1.3rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow">Act IV · Real-World Plant Mirror (Slide 14)</span>
          <h1 class="slide-title">Industrial Case Study — IFF (Danisco) Nisaplin®</h1>
          <p class="slide-subtitle">
            The exact five-stage bioprocess you just engineered on Slide 14 powers the world’s benchmark commercial Nisin preparation.
          </p>
        </div>

        <button id="s15-back-sim" class="sim-reset-btn" type="button" title="Return to Slide 14 simulator">
          ← Re-open Simulator
        </button>
      </header>

      <!-- Verified Industrial Lineage Strip -->
      <div class="reveal reveal-d1" style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
        <div class="lineage-strip" aria-label="Commercial lineage of Nisaplin">
          <span class="lineage-node">1953 · Aplin &amp; Barrett (UK)</span>
          <span class="lineage-arrow">→</span>
          <span class="lineage-node">Danisco</span>
          <span class="lineage-arrow">→</span>
          <span class="lineage-node">DuPont Nutrition</span>
          <span class="lineage-arrow">→</span>
          <span class="lineage-node is-current">IFF · Global Leader</span>
        </div>
        <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink-muted);">70+ Years of Industrial Scale</span>
      </div>

      <!-- Interactive & Synced 5-Node Horizontal Process Map (Mirrors Slide 14) -->
      <section class="process-flow-5 reveal reveal-d2" aria-label="Commercial Nisaplin 5-stage process">
        <button type="button" class="card process-node-card is-lit" data-node="0" style="text-align: left; cursor: pointer;">
          <span class="stat-tag">Stage 01</span>
          <h2 class="stat-title" style="font-size: 0.94rem;">Milk / Whey Feed</h2>
          <p class="stat-desc" style="font-size: 0.77rem;">Food-grade dairy medium supplies lactose &amp; peptides.</p>
        </button>

        <button type="button" class="card process-node-card" data-node="1" style="text-align: left; cursor: pointer;">
          <span class="stat-tag">Stage 02</span>
          <h2 class="stat-title" style="font-size: 0.94rem;"><em>L. lactis</em> Ferment</h2>
          <p class="stat-desc" style="font-size: 0.77rem;">pH-controlled anaerobic stirred-tank synthesis.</p>
        </button>

        <button type="button" class="card process-node-card" data-node="2" style="text-align: left; cursor: pointer;">
          <span class="stat-tag">Stage 03</span>
          <h2 class="stat-title" style="font-size: 0.94rem;">Acid Recovery</h2>
          <p class="stat-desc" style="font-size: 0.77rem;">Low-pH desorption &amp; membrane/foam concentration.</p>
        </button>

        <button type="button" class="card process-node-card" data-node="3" style="text-align: left; cursor: pointer;">
          <span class="stat-tag">Stage 04</span>
          <h2 class="stat-title" style="font-size: 0.94rem;">Spray Drying</h2>
          <p class="stat-desc" style="font-size: 0.77rem;">Thermal atomization locks activity in dry solids.</p>
        </button>

        <button type="button" class="card process-node-card" data-node="4" style="text-align: left; cursor: pointer;">
          <span class="stat-tag">Stage 05</span>
          <h2 class="stat-title" style="font-size: 0.94rem;">NaCl Standardize</h2>
          <p class="stat-desc" style="font-size: 0.77rem;">Blended to exact 2.5% active Nisin (10⁶ IU/g).</p>
        </button>
      </section>

      <!-- Bottom Split: Architectural Industrial P&ID Schematic + Plant Mirror Summary -->
      <section class="grid-2 reveal reveal-d3" style="grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr); align-items: stretch; gap: 1rem;">
        <!-- High-Craft Architectural Bioprocess P&ID Schematic -->
        <article class="card no-hover" style="padding: 0.85rem 1.05rem; background: var(--bg-surface); display: flex; flex-direction: column; justify-content: space-between; gap: 0.5rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <span id="s15-pid-status" class="stat-tag" style="color: #111111;">Live Plant Schematic · Stage 01 Media Prep</span>
            <button
              id="s15-play-btn"
              type="button"
              class="opener-pill"
              aria-pressed="true"
              style="cursor: pointer; background: #111111; color: #FFFFFF; border-color: #111111; font-weight: 600;"
            >
              Pause Flow
            </button>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.45rem 0.6rem;">
            <svg id="s15-pid-svg" viewBox="0 0 620 176" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated architectural P&ID bioprocess train from whey tank and stirred bioreactor to acid recovery, spray dryer, and NaCl drum">
              <!-- Plant Concrete Plinth Baseline -->
              <line x1="16" y1="146" x2="604" y2="146" stroke="#D8D2C8" stroke-width="1.4" />

              <!-- Continuous Product Flow Pipelines -->
              <path class="anim-pipe-march" d="M88 86 H128" stroke="#57575A" stroke-width="1.6" />
              <path class="anim-pipe-march" d="M214 96 H252" stroke="#57575A" stroke-width="1.6" />
              <path class="anim-pipe-march" d="M326 68 H366" stroke="#57575A" stroke-width="1.6" />
              <path class="anim-pipe-march" d="M446 112 H486" stroke="#57575A" stroke-width="1.6" />

              <!-- MODULE 01: Milk / Whey Feed Tank -->
              <g class="s15-pid-mod" data-mod="0" style="cursor: pointer; transition: opacity 260ms ease;">
                <!-- Vessel -->
                <path d="M28 42 C28 36 86 36 86 42 V112 L68 128 H46 L28 112 V42 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" stroke-linejoin="round" />
                <!-- Whey Level -->
                <path d="M30 68 H84 V111 L67 126 H47 L30 111 V68 Z" fill="#EDE7DC" />
                <!-- Sight Glass Ticks -->
                <line x1="76" y1="54" x2="76" y2="108" stroke="#8E8E93" stroke-width="1.2" />
                <line x1="73" y1="68" x2="79" y2="68" stroke="#111111" stroke-width="1.2" />
                <line x1="73" y1="88" x2="79" y2="88" stroke="#111111" stroke-width="1.2" />
                <!-- Legs -->
                <line x1="36" y1="118" x2="36" y2="146" stroke="#111111" stroke-width="1.5" />
                <line x1="78" y1="118" x2="78" y2="146" stroke="#111111" stroke-width="1.5" />
                <text x="57" y="162" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">01 FEED</text>
              </g>

              <!-- MODULE 02: Jacketed Stirred-Tank Bioreactor -->
              <g class="s15-pid-mod" data-mod="1" style="cursor: pointer; transition: opacity 260ms ease;">
                <!-- Thermal Cooling Jacket -->
                <rect x="128" y="48" width="86" height="72" rx="8" fill="#EFECE6" stroke="#8E8E93" stroke-width="1.1" stroke-dasharray="3 2" />
                <!-- Main 316L Tank -->
                <path d="M136 32 C136 23 206 23 206 32 V114 C206 125 190 132 171 132 C152 132 136 125 136 114 V32 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
                <!-- Broth Fill -->
                <path d="M138 56 H204 V113 C204 123 189 130 171 130 C153 130 138 123 138 113 V56 Z" fill="#F2EDE4" />
                <!-- Agitator Motor + Shaft + Animated Rushton Blades -->
                <rect x="163" y="14" width="16" height="10" rx="2" fill="#111111" />
                <line x1="171" y1="24" x2="171" y2="112" stroke="#111111" stroke-width="1.6" />
                <g id="s15-impeller" transform="translate(171, 86)">
                  <line x1="-22" y1="0" x2="22" y2="0" stroke="#111111" stroke-width="2" stroke-linecap="round" />
                  <rect x="-22" y="-5" width="6" height="10" rx="1" fill="#111111" />
                  <rect x="16" y="-5" width="6" height="10" rx="1" fill="#111111" />
                </g>
                <g id="s15-impeller-top" transform="translate(171, 108)">
                  <line x1="-18" y1="0" x2="18" y2="0" stroke="#111111" stroke-width="1.8" stroke-linecap="round" />
                </g>
                <!-- Bubbles (animated by rAF) -->
                <circle id="s15-bub-1" cx="155" cy="94" r="2.2" fill="#8E8E93" />
                <circle id="s15-bub-2" cx="187" cy="80" r="2.6" fill="#8E8E93" />
                <circle id="s15-bub-3" cx="164" cy="70" r="2" fill="#8E8E93" />
                <!-- Legs -->
                <line x1="146" y1="127" x2="146" y2="146" stroke="#111111" stroke-width="1.6" />
                <line x1="196" y1="127" x2="196" y2="146" stroke="#111111" stroke-width="1.6" />
                <text x="171" y="162" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">02 FERMENT</text>
              </g>

              <!-- MODULE 03: Acid Desorption & UF Membrane Skid -->
              <g class="s15-pid-mod" data-mod="2" style="cursor: pointer; transition: opacity 260ms ease;">
                <!-- pH 2.5 HCl Dosing Line -->
                <path d="M270 18 V44" stroke="#111111" stroke-width="1.4" />
                <rect x="252" y="10" width="36" height="14" rx="7" fill="#111111" />
                <text x="270" y="19.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.2" font-weight="600">pH 2.5</text>
                <!-- Foam/UF Column -->
                <rect x="254" y="44" width="32" height="86" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
                <rect x="256" y="70" width="28" height="58" rx="4" fill="#EFEAE1" />
                <!-- Internal Ultrafiltration Cartridge Lines -->
                <rect x="296" y="54" width="28" height="68" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
                <line x1="304" y1="62" x2="304" y2="114" stroke="#8E8E93" stroke-width="1.2" stroke-dasharray="3 2" />
                <line x1="310" y1="62" x2="310" y2="114" stroke="#8E8E93" stroke-width="1.2" stroke-dasharray="3 2" />
                <line x1="316" y1="62" x2="316" y2="114" stroke="#8E8E93" stroke-width="1.2" stroke-dasharray="3 2" />
                <line x1="286" y1="66" x2="296" y2="66" stroke="#111111" stroke-width="1.4" />
                <!-- Animated Desorption Rise -->
                <circle id="s15-foam-1" cx="266" cy="90" r="2.6" fill="#111111" />
                <circle id="s15-foam-2" cx="275" cy="76" r="2.2" fill="#111111" />
                <!-- Skid Base -->
                <line x1="262" y1="130" x2="262" y2="146" stroke="#111111" stroke-width="1.5" />
                <line x1="318" y1="122" x2="318" y2="146" stroke="#111111" stroke-width="1.5" />
                <text x="290" y="162" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">03 DESORB</text>
              </g>

              <!-- MODULE 04: Spray-Dryer Chamber & Cyclone -->
              <g class="s15-pid-mod" data-mod="3" style="cursor: pointer; transition: opacity 260ms ease;">
                <!-- Spray Tower -->
                <path d="M368 32 H444 V82 L419 124 H393 L368 82 V32 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" stroke-linejoin="round" />
                <!-- Atomizer Nozzle -->
                <line x1="406" y1="18" x2="406" y2="42" stroke="#111111" stroke-width="1.8" stroke-linecap="round" />
                <rect x="400" y="38" width="12" height="6" rx="2" fill="#111111" />
                <!-- Atomization Mist Cone (Animated) -->
                <g id="s15-mist">
                  <path d="M406 46 L383 84 H429 Z" fill="#EDE7DC" opacity="0.85" />
                  <circle id="s15-drop-1" cx="398" cy="64" r="1.8" fill="#111111" />
                  <circle id="s15-drop-2" cx="412" cy="72" r="2" fill="#111111" />
                  <circle id="s15-drop-3" cx="404" cy="84" r="1.8" fill="#111111" />
                </g>
                <!-- Dry Solids Collector -->
                <rect x="394" y="126" width="24" height="20" rx="3" fill="#111111" />
                <line x1="376" y1="96" x2="376" y2="146" stroke="#111111" stroke-width="1.4" />
                <line x1="436" y1="96" x2="436" y2="146" stroke="#111111" stroke-width="1.4" />
                <text x="406" y="162" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">04 SPRAY DRY</text>
              </g>

              <!-- MODULE 05: NaCl Blender & Commercial 10^6 IU/g Drum -->
              <g class="s15-pid-mod" data-mod="4" style="cursor: pointer; transition: opacity 260ms ease;">
                <!-- Blending Silo + Salt Input -->
                <path d="M490 48 H536 L524 102 H502 L490 48 Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" stroke-linejoin="round" />
                <rect x="498" y="30" width="30" height="12" rx="6" fill="#EDE7DC" stroke="#8E8E93" stroke-width="1" />
                <text x="513" y="38.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="6.8" font-weight="600">+NaCl</text>
                <line x1="513" y1="42" x2="513" y2="54" stroke="#111111" stroke-width="1.3" />
                <!-- Powder Pile -->
                <path d="M500 94 C505 84 521 84 526 94 L524 102 H502 Z" fill="#E5E0D8" />
                <!-- Discharge Chute to Commercial Drum -->
                <path d="M513 102 V116 H552" stroke="#111111" stroke-width="1.4" />
                <rect x="552" y="72" width="42" height="74" rx="5" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
                <rect x="552" y="72" width="42" height="14" rx="4" fill="#111111" />
                <text x="573" y="108" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">10⁶</text>
                <text x="573" y="120" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="6.8">IU/g</text>
                <line x1="504" y1="102" x2="504" y2="146" stroke="#111111" stroke-width="1.4" />
                <text x="542" y="162" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">05 BLEND</text>
              </g>
            </svg>
          </div>
        </article>

        <!-- Slide 14 Mirror Benchmark Card -->
        <article class="card no-hover" style="padding: 1.05rem 1.3rem; display: flex; flex-direction: column; justify-content: flex-start; gap: 0.75rem;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span class="stat-tag">Plant Mirror Summary</span>
            <span class="opener-pill">Commercial Benchmark</span>
          </div>
          <div>
            <div class="spec-row">
              <span class="spec-key">Producer Strain</span>
              <span class="spec-val"><em>Lactococcus lactis</em> subsp. <em>lactis</em> (GRAS)</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Upstream Medium</span>
              <span class="spec-val">Milk / Whey Controlled Fermentation</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Final Formulation</span>
              <span class="spec-val">Spray-Dried · 2.5% Nisin · 10⁶ IU/g</span>
            </div>
            <div class="spec-row" style="border-bottom: none;">
              <span class="spec-key">Active Focus</span>
              <span id="s15-focus-val" class="spec-val">01 · Dairy Whey Substrate Prep</span>
            </div>
          </div>
        </article>
      </section>

      <p class="slide-source reveal reveal-d4">
        Sources: Delves-Broughton (1990) Food Technol.; IFF (formerly DuPont / Danisco / Aplin &amp; Barrett Ltd.) Nisaplin® Technical Monograph.
      </p>
    </div>
  `,
  onMount: (container) => {
    const backBtn = container.querySelector("#s15-back-sim");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.location.hash = "#slide-14";
      });
    }

    const STAGE_LABELS = [
      { head: "Live Plant Schematic · Stage 01 Media Prep", spec: "01 · Dairy Whey Substrate Prep" },
      { head: "Live Plant Schematic · Stage 02 Anaerobic Batch", spec: "02 · Stirred-Tank Synthesis (pH 5.8)" },
      { head: "Live Plant Schematic · Stage 03 Acid Desorption", spec: "03 · pH 2.5 Desorption & Foam / UF" },
      { head: "Live Plant Schematic · Stage 04 Atomization", spec: "04 · Spray Drying (Solid Retention)" },
      { head: "Live Plant Schematic · Stage 05 Standardization", spec: "05 · NaCl Blend to 2.5% · 10⁶ IU/g" },
    ];

    const nodes = Array.from(container.querySelectorAll(".process-node-card"));
    const mods = Array.from(container.querySelectorAll(".s15-pid-mod"));
    const statusEl = container.querySelector("#s15-pid-status");
    const focusValEl = container.querySelector("#s15-focus-val");
    const playBtn = container.querySelector("#s15-play-btn");

    const imp1 = container.querySelector("#s15-impeller");
    const imp2 = container.querySelector("#s15-impeller-top");
    const bubs = [container.querySelector("#s15-bub-1"), container.querySelector("#s15-bub-2"), container.querySelector("#s15-bub-3")];
    const foams = [container.querySelector("#s15-foam-1"), container.querySelector("#s15-foam-2")];
    const drops = [container.querySelector("#s15-drop-1"), container.querySelector("#s15-drop-2"), container.querySelector("#s15-drop-3")];
    const mist = container.querySelector("#s15-mist");

    let current = 0;
    let isPlaying = true;
    let lastSwitchMs = performance.now();
    let rafId = null;

    function selectStage(idx) {
      current = idx;
      nodes.forEach((n, i) => n.classList.toggle("is-lit", i === idx));
      mods.forEach((m, i) => {
        m.style.opacity = i === idx ? "1" : "0.48";
      });
      if (statusEl) statusEl.textContent = STAGE_LABELS[idx].head;
      if (focusValEl) focusValEl.textContent = STAGE_LABELS[idx].spec;
    }

    function syncPlayBtn() {
      if (!playBtn) return;
      playBtn.textContent = isPlaying ? "Pause Flow" : "Play Flow";
      playBtn.setAttribute("aria-pressed", String(isPlaying));
      playBtn.style.background = isPlaying ? "#111111" : "#FFFFFF";
      playBtn.style.color = isPlaying ? "#FFFFFF" : "#111111";
    }

    function animate(now) {
      if (isPlaying && now - lastSwitchMs >= 2200) {
        selectStage((current + 1) % nodes.length);
        lastSwitchMs = now;
      }

      const t = now / 1000;

      // Stage 02 active motion: impeller horizontal blade oscillation (3D rotation projection) & rising bubbles
      const impScale = current === 1 ? Math.cos(t * 7.5) : Math.cos(t * 2.1);
      if (imp1) imp1.setAttribute("transform", `translate(171, 86) scale(${impScale.toFixed(2)}, 1)`);
      if (imp2) imp2.setAttribute("transform", `translate(171, 108) scale(${(-impScale).toFixed(2)}, 1)`);

      bubs.forEach((b, i) => {
        if (!b) return;
        const speed = current === 1 ? 0.55 : 0.2;
        const cy = 114 - (((t * speed + i * 0.33) % 1) * 50);
        b.setAttribute("cy", cy.toFixed(1));
        b.setAttribute("opacity", current === 1 ? "0.95" : "0.35");
      });

      // Stage 03 active motion: desorption foam bubbles rising
      foams.forEach((f, i) => {
        if (!f) return;
        const speed = current === 2 ? 0.7 : 0.22;
        const cy = 118 - (((t * speed + i * 0.45) % 1) * 58);
        f.setAttribute("cy", cy.toFixed(1));
        f.setAttribute("opacity", current === 2 ? "1" : "0.35");
      });

      // Stage 04 active motion: spray mist falling droplets
      if (mist) mist.setAttribute("opacity", current === 3 ? "1" : "0.4");
      drops.forEach((d, i) => {
        if (!d) return;
        const speed = current === 3 ? 0.95 : 0.25;
        const cy = 52 + (((t * speed + i * 0.31) % 1) * 46);
        d.setAttribute("cy", cy.toFixed(1));
      });

      rafId = requestAnimationFrame(animate);
    }

    nodes.forEach((n, idx) => {
      n.addEventListener("click", () => {
        isPlaying = false;
        syncPlayBtn();
        selectStage(idx);
      });
    });

    mods.forEach((m, idx) => {
      m.addEventListener("click", () => {
        isPlaying = false;
        syncPlayBtn();
        selectStage(idx);
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        lastSwitchMs = performance.now();
        syncPlayBtn();
      });
    }

    selectStage(0);
    syncPlayBtn();
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  },
});
