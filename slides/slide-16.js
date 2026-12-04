/* ==========================================================================
   Slide 16: Inside the Commercial Product & Quality Control
   ========================================================================== */

window.registerSlide({
  id: 16,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Inside the Commercial Product & Quality Control",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.8vh, 1.35rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act IV · Formulation &amp; Standardization</span>
        <h1 class="slide-title">Inside the Commercial Product &amp; Quality Control</h1>
        <p class="slide-subtitle">
          Commercial Nisaplin® dilutes ultra-potent Nisin with food-grade salt and milk solids so food plants can dose it accurately at gram scale.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr); align-items: stretch; gap: clamp(0.95rem, 1.9vw, 1.4rem);">
        <!-- Left Column: Segmented Composition Donut + Potency Standard -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
          <article class="card no-hover reveal reveal-d1" style="padding: 1.15rem 1.35rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 0.7rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
              <div>
                <span class="stat-tag" style="display: block; margin-bottom: 0.1rem;">Standardized Composition (w/w)</span>
                <h2 class="stat-title" style="font-size: 1.08rem;">Why Only 2.5% Active Nisin?</h2>
              </div>
              <span class="opener-pill">E234 Powder</span>
            </div>

            <!-- Editorial Segmented Donut Chart with Direct Callout Lines -->
            <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.55rem 0.75rem;">
              <svg viewBox="0 0 400 184" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Donut chart showing 2.5% active pure Nisin A, 77.5% NaCl carrier salt, and 20% milk solids">
                <!-- Segmented Donut Ring centered at (96, 92), r=60 (circumference = 376.99) -->
                <!-- 77.5% NaCl Carrier (Stone #DCD6CC): length 292.17, starts at angle +9deg -> offset -9.42 -->
                <circle cx="96" cy="92" r="60" stroke="#DCD6CC" stroke-width="22" stroke-dasharray="292.17 376.99" stroke-dashoffset="-9.42" transform="rotate(-90 96 92)" />
                <!-- 20% Milk Solids (Charcoal #7C7C82): length 75.40, starts after 80% -> offset -301.59 -->
                <circle cx="96" cy="92" r="60" stroke="#7C7C82" stroke-width="22" stroke-dasharray="75.40 376.99" stroke-dashoffset="-301.59" transform="rotate(-90 96 92)" />
                <!-- 2.5% Active Nisin A (Popped Dark #111111 arc at top 12 o'clock): length 9.42 -> drawn slightly thicker for clear visual hierarchy -->
                <circle cx="96" cy="92" r="60" stroke="#111111" stroke-width="28" stroke-dasharray="10.5 376.99" stroke-dashoffset="0" transform="rotate(-90 96 92)" />

                <!-- Center Donut Readout -->
                <text x="96" y="88" text-anchor="middle" fill="#111111" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="700">2.5%</text>
                <text x="96" y="105" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">PURE NISIN</text>

                <!-- Direct Architectural Callout Leaders & Labels -->
                <!-- Callout 1: 2.5% Pure Nisin -->
                <path d="M104 22 L124 14 H198" stroke="#111111" stroke-width="1.3" />
                <circle cx="101" cy="24" r="3" fill="#111111" />
                <rect x="202" y="10" width="188" height="46" rx="10" fill="#111111" />
                <text x="216" y="29" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="700">2.5% Active Nisin A</text>
                <text x="216" y="45" fill="#D8D2C8" font-family="'JetBrains Mono', monospace" font-size="8.5">25 mg/g pure bacteriocin</text>

                <!-- Callout 2: ~77.5% NaCl Carrier -->
                <path d="M158 100 H198" stroke="#8E8E93" stroke-width="1.2" />
                <circle cx="156" cy="100" r="2.8" fill="#DCD6CC" stroke="#57575A" stroke-width="1" />
                <rect x="202" y="68" width="188" height="46" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
                <text x="216" y="87" fill="#111111" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="700">~77.5% NaCl Carrier</text>
                <text x="216" y="103" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.5">Food-grade dosing bulking salt</text>

                <!-- Callout 3: ~20% Milk Solids -->
                <path d="M58 46 L40 166 H198" stroke="#7C7C82" stroke-width="1.2" stroke-dasharray="3 2" />
                <circle cx="58" cy="46" r="2.8" fill="#7C7C82" />
                <rect x="202" y="126" width="188" height="46" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
                <text x="216" y="145" fill="#111111" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="700">~20% Milk Solids</text>
                <text x="216" y="161" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.5">12% Prot · 6% Carb · ~2% H₂O</text>
              </svg>
            </div>
          </article>

          <!-- Potency & Gram-Scale Dosing Rationale Card -->
          <article class="card no-hover reveal reveal-d2" style="padding: 1.05rem 1.35rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
            <div>
              <span class="stat-tag" style="display: block; margin-bottom: 0.12rem;">International Unit Standard</span>
              <div id="s16-iu-counter" style="font-size: clamp(1.65rem, 2.5vw, 2.15rem); font-weight: 700; letter-spacing: -0.03em; color: var(--ink-primary);">
                1,000,000 IU/g
              </div>
              <p class="stat-desc" style="font-size: 0.82rem; margin-top: 0.18rem; line-height: 1.4;">
                Pure Nisin works at ppm doses (<strong>1 IU ≈ 0.025 µg</strong> · <strong>40 IU = 1 µg</strong>); diluting in NaCl lets factory operators weigh grams accurately instead of micrograms.
              </p>
            </div>
            <span class="opener-pill" style="white-space: nowrap; font-weight: 600;">40 IU / µg</span>
          </article>
        </div>

        <!-- Right Column: Biological M. luteus Agar Bioassay + Linear Calibration Curve -->
        <article class="card no-hover reveal reveal-d2" style="padding: 1.15rem 1.35rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.7rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <div>
              <span class="stat-tag" style="display: block; margin-bottom: 0.1rem;">Interactive QC Bioassay</span>
              <h2 class="stat-title" style="font-size: 1.08rem;"><em>Micrococcus luteus</em> Agar Plate &amp; Standard Curve</h2>
            </div>
            <span class="opener-pill">Click a Well</span>
          </div>

          <!-- Split Stage: Biological Lawn Petri Dish + Linear Regression Plot -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.65rem 0.75rem; display: grid; grid-template-columns: 1.12fr 0.88fr; gap: 0.65rem; align-items: center;">
            <!-- Realistic Turbid Bacterial Lawn + Pure-White Inhibition Clear Zones -->
            <svg viewBox="0 0 240 230" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Micrococcus luteus turbid bacterial lawn Petri dish with clear inhibition zones">
              <defs>
                <!-- Stippled Turbid Bacterial Lawn Texture -->
                <pattern id="s16-lawn-tex" width="10" height="10" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#DDD6CA" />
                  <circle cx="2" cy="3" r="0.9" fill="#C9C0B1" />
                  <circle cx="7" cy="2" r="0.7" fill="#D1C9BA" />
                  <circle cx="5" cy="7" r="1" fill="#C6BDB0" />
                  <circle cx="9" cy="8" r="0.8" fill="#CEC5B7" />
                </pattern>
              </defs>

              <text x="120" y="13" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600" letter-spacing="0.6">M. LUTEUS CONFLUENT LAWN</text>

              <!-- Glass Petri Dish Bezel & Bacterial Lawn -->
              <circle cx="120" cy="122" r="99" fill="#FFFFFF" stroke="#C9C3B8" stroke-width="1.6" />
              <circle cx="120" cy="122" r="91" fill="url(#s16-lawn-tex)" stroke="#C4BCB0" stroke-width="1.1" />

              <!-- Gentle Diffusion Wave Ring on Selected Well -->
              <circle id="s16-pulse-ring" cx="154" cy="154" r="32" stroke="#111111" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.55" />

              <!-- Well 0: Control (0 IU/mL) -->
              <g class="bioassay-well-btn" data-well="0">
                <circle id="s16-halo-0" cx="86" cy="86" r="8.5" fill="#FFFFFF" stroke="#A69F93" stroke-width="1" />
                <circle cx="86" cy="86" r="5.5" fill="#FAF8F5" stroke="#111111" stroke-width="1.4" />
                <text x="86" y="106" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="500">0 IU/mL</text>
              </g>

              <!-- Well 1: 50 IU/mL -->
              <g class="bioassay-well-btn" data-well="1">
                <circle id="s16-halo-1" cx="154" cy="86" r="15.5" fill="#FFFFFF" stroke="#A69F93" stroke-width="1" />
                <circle cx="154" cy="86" r="5.5" fill="#FAF8F5" stroke="#111111" stroke-width="1.4" />
                <text x="154" y="112" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="500">50 IU/mL</text>
              </g>

              <!-- Well 2: 250 IU/mL -->
              <g class="bioassay-well-btn" data-well="2">
                <circle id="s16-halo-2" cx="86" cy="154" r="21.5" fill="#FFFFFF" stroke="#A69F93" stroke-width="1" />
                <circle cx="86" cy="154" r="5.5" fill="#FAF8F5" stroke="#111111" stroke-width="1.4" />
                <text x="86" y="187" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="500">250 IU/mL</text>
              </g>

              <!-- Well 3: 1,000 IU/mL (Default Active) -->
              <g class="bioassay-well-btn" data-well="3">
                <circle id="s16-halo-3" cx="154" cy="154" r="27.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.7" />
                <circle cx="154" cy="154" r="5.5" fill="#111111" />
                <text x="154" y="193" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">1,000 IU/mL</text>
              </g>
            </svg>

            <!-- Live Linear Calibration Curve (Halo Diameter vs log10 Concentration) -->
            <svg viewBox="0 0 210 230" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linear calibration plot of clear zone diameter versus log10 Nisin concentration">
              <rect x="4" y="18" width="202" height="202" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.1" />
              <text x="105" y="34" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="700">CALIBRATION (Ø vs log₁₀)</text>

              <!-- Gridlines -->
              <line x1="38" y1="62" x2="188" y2="62" stroke="#F0ECE5" stroke-width="1" />
              <line x1="38" y1="100" x2="188" y2="100" stroke="#F0ECE5" stroke-width="1" />
              <line x1="38" y1="138" x2="188" y2="138" stroke="#F0ECE5" stroke-width="1" />

              <!-- Axes -->
              <line x1="38" y1="48" x2="38" y2="176" stroke="#111111" stroke-width="1.3" />
              <line x1="38" y1="176" x2="190" y2="176" stroke="#111111" stroke-width="1.3" />

              <!-- Y Axis Labels (mm) -->
              <text x="33" y="65" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7">24</text>
              <text x="33" y="103" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7">18</text>
              <text x="33" y="141" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7">12</text>
              <text x="33" y="176" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7">6</text>

              <!-- Linear Regression Line across active dynamic range (50..1,000 IU/mL) -->
              <line x1="94" y1="136" x2="186" y2="66" stroke="#111111" stroke-width="2" stroke-linecap="round" />

              <!-- Baseline & Active Standard Crosshair Lines -->
              <line id="s16-reg-vx" x1="174" y1="74" x2="174" y2="176" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 2" />
              <line id="s16-reg-hy" x1="38" y1="74" x2="174" y2="74" stroke="#8E8E93" stroke-width="1" stroke-dasharray="3 2" />

              <!-- 4 Standard Data Points -->
              <circle cx="46" cy="170" r="3.2" fill="#FFFFFF" stroke="#8E8E93" stroke-width="1.3" />
              <circle cx="116" cy="124" r="3.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.3" />
              <circle cx="147" cy="97" r="3.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.3" />
              <circle cx="174" cy="74" r="3.2" fill="#FFFFFF" stroke="#111111" stroke-width="1.3" />

              <!-- Live Active Highlight Point -->
              <circle id="s16-reg-halo" cx="174" cy="74" r="8" fill="rgba(17,17,17,0.10)" />
              <circle id="s16-reg-dot" cx="174" cy="74" r="4.5" fill="#111111" />
              <text id="s16-reg-val" x="192" y="51" text-anchor="end" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="700">log₁₀ 3.00 → 22.4 mm</text>

              <!-- X Axis Labels -->
              <text x="46" y="189" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7">Ctrl</text>
              <text x="116" y="189" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7">1.70</text>
              <text x="147" y="189" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7">2.40</text>
              <text x="174" y="189" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7">3.00</text>
              <text x="114" y="206" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.2">log₁₀ (Nisin IU/mL)</text>
            </svg>
          </div>

          <!-- Assay Calibration Readout -->
          <div style="background: var(--bg-subtle); border-radius: 12px; padding: 0.72rem 1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
            <div>
              <span id="s16-assay-label" class="stat-tag" style="display: block; margin-bottom: 0.15rem; text-transform: none; letter-spacing: 0.04em;">High · 1,000 IU/mL (log₁₀ = 3.00)</span>
              <p id="s16-assay-desc" style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.38;">
                Clear zone diameter scales linearly with <strong>log₁₀(Nisin concentration)</strong> for QC batch release.
              </p>
            </div>
            <span id="s16-assay-zone" class="opener-pill" style="background: var(--bg-surface); white-space: nowrap; font-weight: 700;">Ø 22.4 mm</span>
          </div>
        </article>
      </section>

      <p class="slide-source reveal reveal-d3">
        Sources: Tramer &amp; Fowler (1964) J. Sci. Food Agric.; Pongtharangkul &amp; Demirci (2004); FAO/WHO JECFA Nisaplin® Specifications.
      </p>
    </div>
  `,
  onMount: (container) => {
    const iuEl = container.querySelector("#s16-iu-counter");
    const stopCounter = window.animateCounter(iuEl, {
      from: 100000,
      to: 1000000,
      duration: 680,
      format: (v) => `${Math.round(v).toLocaleString()} IU/g`,
    });

    const WELLS = [
      {
        idx: 0,
        label: "Control · 0 IU/mL (Acid Buffer)",
        zone: "Ø 7.0 mm (Well)",
        desc: "Buffer-only negative control verifies low pH alone creates no clear zone in the turbid M. luteus lawn.",
        wx: 86,
        wy: 86,
        pr: 12,
        rx: 46,
        ry: 170,
        regLabel: "Ctrl 0 → 7.0 mm",
      },
      {
        idx: 1,
        label: "Low · 50 IU/mL (log₁₀ = 1.70)",
        zone: "Ø 14.2 mm",
        desc: "Small pure-white clear zone cuts through the lawn, anchoring the lower end of the linear QC curve.",
        wx: 154,
        wy: 86,
        pr: 19.5,
        rx: 116,
        ry: 124,
        regLabel: "log₁₀ 1.70 → 14.2 mm",
      },
      {
        idx: 2,
        label: "Mid · 250 IU/mL (log₁₀ = 2.40)",
        zone: "Ø 18.6 mm",
        desc: "Intermediate clear zone confirms dose-dependent agar diffusion linearity across the indicator lawn.",
        wx: 86,
        wy: 154,
        pr: 25.5,
        rx: 147,
        ry: 97,
        regLabel: "log₁₀ 2.40 → 18.6 mm",
      },
      {
        idx: 3,
        label: "High · 1,000 IU/mL (log₁₀ = 3.00)",
        zone: "Ø 22.4 mm",
        desc: "Clear zone diameter scales linearly with log₁₀(Nisin concentration) for QC batch release.",
        wx: 154,
        wy: 154,
        pr: 31.5,
        rx: 174,
        ry: 74,
        regLabel: "log₁₀ 3.00 → 22.4 mm",
      },
    ];

    const labelEl = container.querySelector("#s16-assay-label");
    const descEl = container.querySelector("#s16-assay-desc");
    const zoneEl = container.querySelector("#s16-assay-zone");
    const pulseEl = container.querySelector("#s16-pulse-ring");
    const regDot = container.querySelector("#s16-reg-dot");
    const regHalo = container.querySelector("#s16-reg-halo");
    const regVx = container.querySelector("#s16-reg-vx");
    const regHy = container.querySelector("#s16-reg-hy");
    const regVal = container.querySelector("#s16-reg-val");
    const wellBtns = container.querySelectorAll(".bioassay-well-btn");

    let activeIdx = 3;
    let rafId = null;

    function selectWell(idx) {
      const w = WELLS[idx];
      if (!w) return;
      activeIdx = idx;

      labelEl.textContent = w.label;
      descEl.textContent = w.desc;
      zoneEl.textContent = w.zone;

      if (regDot) {
        regDot.setAttribute("cx", String(w.rx));
        regDot.setAttribute("cy", String(w.ry));
      }
      if (regHalo) {
        regHalo.setAttribute("cx", String(w.rx));
        regHalo.setAttribute("cy", String(w.ry));
      }
      if (regVx) {
        regVx.setAttribute("x1", String(w.rx));
        regVx.setAttribute("x2", String(w.rx));
        regVx.setAttribute("y1", String(w.ry));
      }
      if (regHy) {
        regHy.setAttribute("y1", String(w.ry));
        regHy.setAttribute("y2", String(w.ry));
        regHy.setAttribute("x2", String(w.rx));
      }
      if (regVal) {
        regVal.textContent = w.regLabel;
      }

      wellBtns.forEach((g) => {
        const gIdx = Number(g.dataset.well);
        const halo = container.querySelector(`#s16-halo-${gIdx}`);
        const core = g.querySelectorAll("circle")[1];
        const txt = g.querySelector("text");
        const active = gIdx === idx;
        halo.setAttribute("stroke", active ? "#111111" : "#A69F93");
        halo.setAttribute("stroke-width", active ? "1.7" : "1");
        core.setAttribute("fill", active ? "#111111" : "#FAF8F5");
        txt.setAttribute("fill", active ? "#111111" : "#57575A");
        txt.setAttribute("font-weight", active ? "700" : "500");
      });
    }

    function animatePulse(now) {
      const w = WELLS[activeIdx];
      if (pulseEl && w) {
        const cycle = (now / 1900) % 1;
        const baseR = w.pr - 3.5;
        const r = baseR + cycle * 6.5;
        const op = (1 - cycle) * 0.65;
        pulseEl.setAttribute("cx", String(w.wx));
        pulseEl.setAttribute("cy", String(w.wy));
        pulseEl.setAttribute("r", r.toFixed(1));
        pulseEl.setAttribute("opacity", op.toFixed(2));
      }
      rafId = requestAnimationFrame(animatePulse);
    }

    wellBtns.forEach((btn) => {
      const idx = Number(btn.dataset.well);
      btn.addEventListener("click", () => selectWell(idx));
      btn.addEventListener("mouseenter", () => selectWell(idx));
    });

    selectWell(3);
    rafId = requestAnimationFrame(animatePulse);

    return () => {
      stopCounter();
      if (rafId) cancelAnimationFrame(rafId);
    };
  },
});
