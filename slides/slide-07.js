/* ==========================================================================
   Slide 07: Nisin Variants & The pH Rule
   ========================================================================== */

window.registerSlide({
  id: 7,
  act: "Act I — The Problem & The Molecule",
  title: "Nisin Variants & The pH Rule",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1rem, 2.1vh, 1.5rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act I · Variants &amp; Stability</span>
        <h1 class="slide-title">Nisin Variants &amp; The pH Rule</h1>
        <p class="slide-subtitle">
          A single amino-acid difference separates Nisin A from Nisin Z, while environmental pH governs solubility and heat resistance.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: Variants Card + Editorial Studio Image -->
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <article class="card reveal reveal-d1" style="padding: 1.2rem 1.4rem; display: flex; flex-direction: column; gap: 0.55rem;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <span class="stat-tag">Natural Variants</span>
              <span class="opener-pill">His27 → Asn27</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.1rem;">Nisin A vs. Nisin Z</h2>
            <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.5;">
              Nisin Z replaces histidine-27 with asparagine. Both share identical Lipid II targeting, yet <strong>Nisin Z dissolves and diffuses faster</strong> in neutral, high-moisture foods.
            </p>
          </article>

          <div class="editorial-image-frame reveal reveal-d2" style="flex: 1; min-height: 205px; max-height: 270px; border-radius: 20px; overflow: hidden;">
            <img
              src="assets/images/slide-07-ph-lab.png"
              alt="Minimalist frosted glass laboratory vials on a warm cream stone surface"
              class="editorial-image"
              style="width: 100%; height: 100%; object-fit: cover; object-position: center;"
            />
          </div>
        </div>

        <!-- Right Column: Interactive pH Explorer with Publication-Grade SVG Chart -->
        <article id="s7-interactive-card" class="card reveal reveal-d2" style="padding: 1.3rem 1.55rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
            <div>
              <span class="stat-tag" style="display: block; margin-bottom: 0.15rem;">Interactive Profile · Drag Slider</span>
              <h2 class="stat-title" style="font-size: 1.1rem;">pH Solubility &amp; Heat Stability</h2>
            </div>
            <span id="s7-ph-badge" class="opener-pill" style="font-size: 0.85rem; font-weight: 600; color: #FFFFFF; background: #111111; border-color: #111111; padding: 0.38rem 0.95rem;">
              pH 3.0
            </span>
          </div>

          <!-- pH Slider -->
          <div style="display: flex; flex-direction: column; gap: 0.35rem;">
            <input
              id="s7-ph-slider"
              class="mono-slider"
              type="range"
              min="2.0"
              max="8.0"
              step="0.5"
              value="3.0"
              aria-label="Adjust solution pH from 2.0 to 8.0"
            />
            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.67rem; color: var(--ink-muted);">
              <span>pH 2.0 (Acidic)</span>
              <span>pH 4.5 (Optimal Limit)</span>
              <span>pH 8.0 (Alkaline)</span>
            </div>
          </div>

          <!-- Publication-Grade Apple-Minimalist SVG Chart -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.65rem 0.85rem;">
            <svg id="s7-chart-svg" viewBox="0 0 470 170" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nisin solubility and thermal stability curve across pH 2.0 to 8.0">
              <defs>
                <linearGradient id="s7-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#111111" stop-opacity="0.12" />
                  <stop offset="100%" stop-color="#111111" stop-opacity="0.01" />
                </linearGradient>
                <clipPath id="s7-progress-clip">
                  <rect id="s7-clip-rect" x="52" y="16" width="67" height="122" />
                </clipPath>
              </defs>

              <!-- Optimal Acidic Zone (pH 2.0 - 4.5) -->
              <rect x="52" y="18" width="165" height="114" rx="4" fill="#1E6F50" fill-opacity="0.06" />
              <line x1="217" y1="18" x2="217" y2="132" stroke="#1E6F50" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.45" />
              <rect x="78" y="111" width="112" height="15" rx="7.5" fill="#FAF8F5" fill-opacity="0.92" stroke="#1E6F50" stroke-opacity="0.22" stroke-width="0.8" />
              <text x="134" y="121.2" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="7.2" font-weight="600">OPTIMAL ACID WINDOW</text>

              <!-- Horizontal Gridlines & Y-Axis Ticks (y=22 is 100%, y=77 is 50%, y=132 is 0%) -->
              <line x1="52" y1="22"  x2="448" y2="22"  stroke="#E5E0D8" stroke-width="1" stroke-dasharray="3 3" />
              <line x1="52" y1="77"  x2="448" y2="77"  stroke="#E5E0D8" stroke-width="1" stroke-dasharray="3 3" />
              <line x1="52" y1="132" x2="448" y2="132" stroke="#C9C3B8" stroke-width="1.2" />
              <line x1="52" y1="18"  x2="52"  y2="132" stroke="#C9C3B8" stroke-width="1.2" />

              <!-- Vertical Gridlines for pH 3..7 -->
              <line x1="118" y1="18" x2="118" y2="132" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3" />
              <line x1="184" y1="18" x2="184" y2="132" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3" />
              <line x1="250" y1="18" x2="250" y2="132" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3" />
              <line x1="316" y1="18" x2="316" y2="132" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3" />
              <line x1="382" y1="18" x2="382" y2="132" stroke="#E5E0D8" stroke-width="0.9" stroke-dasharray="2 3" />

              <!-- Y-Axis Labels -->
              <text x="45" y="25"  text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8">100%</text>
              <text x="45" y="80"  text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8">50%</text>
              <text x="45" y="135" text-anchor="end" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8">0%</text>
              <text x="14" y="77" text-anchor="middle" transform="rotate(-90 14 77)" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.2" letter-spacing="0.5">STABILITY</text>

              <!-- Shaded Progress Area Under Curve (Clipped up to current pH) -->
              <path id="s7-area-path" d="" fill="url(#s7-area-grad)" clip-path="url(#s7-progress-clip)" />

              <!-- Full Reference Curve + Active Highlighted Portion -->
              <path id="s7-curve-bg" d="" stroke="#C9C3B8" stroke-width="1.8" stroke-linecap="round" />
              <path id="s7-curve-fg" d="" stroke="#111111" stroke-width="2.4" stroke-linecap="round" clip-path="url(#s7-progress-clip)" />

              <!-- Active Crosshair Guides + Glowing Carbon Dot -->
              <line id="s7-guide-v" x1="118" y1="18" x2="118" y2="132" stroke="#57575A" stroke-width="1" stroke-dasharray="3 3" />
              <line id="s7-guide-h" x1="52" y1="24" x2="118" y2="24" stroke="#8E8E93" stroke-width="1" stroke-dasharray="2 3" />
              <circle id="s7-dot-halo" cx="118" cy="24" r="10" fill="#111111" fill-opacity="0.12" />
              <circle id="s7-guide-dot" cx="118" cy="24" r="5" fill="#111111" stroke="#FAF8F5" stroke-width="2" />

              <!-- X-Axis Labels (pH 2.0 to 8.0, 66px per unit from x=52 to x=448) -->
              <text x="52"  y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">2.0</text>
              <text x="118" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">3.0</text>
              <text x="184" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">4.0</text>
              <text x="250" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">5.0</text>
              <text x="316" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">6.0</text>
              <text x="382" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">7.0</text>
              <text x="448" y="149" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.2">8.0</text>
              <text x="250" y="164" text-anchor="middle" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.5" letter-spacing="0.8">SOLUTION pH</text>
            </svg>
          </div>

          <!-- 3 Practical Readouts -->
          <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.7rem;">
            <div style="background: var(--bg-subtle); border-radius: 12px; padding: 0.7rem 0.85rem;">
              <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">Solubility</span>
              <span id="s7-solubility" style="font-size: 0.9rem; font-weight: 600; color: var(--ink-primary);">High (~50+ mg/mL)</span>
            </div>
            <div style="background: var(--bg-subtle); border-radius: 12px; padding: 0.7rem 0.85rem;">
              <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">Heat Stability (121°C)</span>
              <span id="s7-stability" style="font-size: 0.9rem; font-weight: 600; color: var(--ink-primary);">Optimal (&lt;5% loss)</span>
            </div>
            <div style="background: var(--bg-subtle); border-radius: 12px; padding: 0.7rem 0.85rem;">
              <span class="meta-label" style="display: block; margin-bottom: 0.2rem;">Food Takeaway</span>
              <span id="s7-takeaway" style="font-size: 0.86rem; font-weight: 500; color: var(--ink-secondary);">Rock-solid &amp; heat-proof</span>
            </div>
          </div>
        </article>
      </section>

      <p class="slide-source reveal reveal-d3">
        Sources: Mulders et al. (1991) Eur. J. Biochem.; Rollema et al. (1995) Appl. Environ. Microbiol.; Davies et al. (1998).
      </p>
    </div>
  `,
  onMount: (container) => {
    const slider = container.querySelector("#s7-ph-slider");
    const badge = container.querySelector("#s7-ph-badge");
    const card = container.querySelector("#s7-interactive-card");
    const curveBg = container.querySelector("#s7-curve-bg");
    const curveFg = container.querySelector("#s7-curve-fg");
    const areaPath = container.querySelector("#s7-area-path");
    const clipRect = container.querySelector("#s7-clip-rect");
    const guideV = container.querySelector("#s7-guide-v");
    const guideH = container.querySelector("#s7-guide-h");
    const dotHalo = container.querySelector("#s7-dot-halo");
    const guideDot = container.querySelector("#s7-guide-dot");
    const solEl = container.querySelector("#s7-solubility");
    const stabEl = container.querySelector("#s7-stability");
    const takeEl = container.querySelector("#s7-takeaway");

    if (!slider || !curveBg || !curveFg || !areaPath) return;

    const X_MIN = 52;
    const X_MAX = 448;
    const Y_TOP = 22;   // 100% stability/solubility
    const Y_BOT = 132;  // 0%

    // Single mathematical curve model so SVG path & active tracking dot always match 100%
    function scoreAtPh(ph) {
      // Peak near pH 2.5–3.0 (~96–98%), gentle shoulder to pH 4.5 (~82%), sharp sigmoidal drop across pH 5–7 down to ~3% at pH 8
      const acidPeak = 0.98 * Math.exp(-Math.pow((ph - 2.6) / 2.2, 2) * 0.25);
      const drop = 1 / (1 + Math.exp((ph - 5.25) / 0.58));
      return Math.max(0.03, Math.min(0.98, 0.03 + 0.95 * drop * (0.94 + 0.06 * acidPeak)));
    }

    function coordsForPh(ph) {
      const clamped = Math.max(2.0, Math.min(8.0, ph));
      const x = X_MIN + ((clamped - 2.0) / 6.0) * (X_MAX - X_MIN);
      const s = scoreAtPh(clamped);
      const y = Y_BOT - s * (Y_BOT - Y_TOP);
      return { x, y };
    }

    // Build smooth polyline SVG path from exact curve function (49 samples -> 0.125 pH step)
    const samples = [];
    for (let i = 0; i <= 48; i += 1) {
      const ph = 2.0 + (i / 48) * 6.0;
      samples.push(coordsForPh(ph));
    }
    const lineD = samples
      .map((pt, idx) => `${idx === 0 ? "M" : "L"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(" ");
    const areaD = `${lineD} L${X_MAX} ${Y_BOT} L${X_MIN} ${Y_BOT} Z`;

    curveBg.setAttribute("d", lineD);
    curveFg.setAttribute("d", lineD);
    areaPath.setAttribute("d", areaD);

    const READOUTS = {
      "2.0": { sol: "Very High (~60 mg/mL)", stab: "High (slight acid stress)", take: "Strong for acidic beverages" },
      "2.5": { sol: "Very High (~55+ mg/mL)", stab: "Near-Peak Stability", take: "Ideal for acid extraction" },
      "3.0": { sol: "High (~50+ mg/mL)", stab: "Optimal (<5% loss)", take: "Rock-solid & heat-proof" },
      "3.5": { sol: "High (~40 mg/mL)", stab: "Very High", take: "Great for fruit & sauces" },
      "4.0": { sol: "Moderate–High", stab: "High", take: "Effective in dressings" },
      "4.5": { sol: "Moderate", stab: "Good (Pasteurization)", take: "Suitable for dairy/cheese" },
      "5.0": { sol: "Declining (~10 mg/mL)", stab: "Moderate", take: "Use Nisin Z for diffusion" },
      "5.5": { sol: "Low–Moderate", stab: "Reduced under retort", take: "Nisin Z preferred" },
      "6.0": { sol: "Low (Sharp drop)", stab: "Poor at 121°C", take: "Avoid severe heat" },
      "6.5": { sol: "Very Low (<0.5 mg/mL)", stab: "Rapid inactivation", take: "Needs cold-chain/hurdles" },
      "7.0": { sol: "Poor (<0.25 mg/mL)", stab: "Near-total loss", take: "Weak & poorly soluble" },
      "7.5": { sol: "Insoluble / Aggregates", stab: "Destroyed by heat", take: "Unsuitable unformulated" },
      "8.0": { sol: "Insoluble / Precipitates", stab: "Destroyed by heat", take: "Inactive at alkaline pH" },
    };

    let currentPh = parseFloat(slider.value) || 3.0;
    let targetPh = currentPh;
    let rafId = null;

    function drawMarker(ph) {
      const { x, y } = coordsForPh(ph);
      guideV.setAttribute("x1", x.toFixed(1));
      guideV.setAttribute("x2", x.toFixed(1));
      guideV.setAttribute("y1", y.toFixed(1));
      guideH.setAttribute("x2", x.toFixed(1));
      guideH.setAttribute("y1", y.toFixed(1));
      guideH.setAttribute("y2", y.toFixed(1));
      dotHalo.setAttribute("cx", x.toFixed(1));
      dotHalo.setAttribute("cy", y.toFixed(1));
      guideDot.setAttribute("cx", x.toFixed(1));
      guideDot.setAttribute("cy", y.toFixed(1));
      clipRect.setAttribute("width", Math.max(0, x - X_MIN).toFixed(1));
    }

    function tick() {
      const diff = targetPh - currentPh;
      currentPh += diff * 0.28;
      drawMarker(currentPh);
      if (Math.abs(diff) > 0.01) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentPh = targetPh;
        drawMarker(currentPh);
        rafId = null;
      }
    }

    function updatePh(val, immediate = false) {
      const num = parseFloat(val);
      const snapped = Math.round(num * 2) / 2;
      const key = snapped.toFixed(1);
      const data = READOUTS[key] || READOUTS["3.0"];

      targetPh = num;
      badge.textContent = `pH ${num.toFixed(1)}`;

      if (num <= 4.5) {
        badge.style.backgroundColor = "#111111";
        badge.style.color = "#FFFFFF";
        badge.style.borderColor = "#111111";
        card.style.borderColor = "var(--border-hairline)";
      } else if (num < 6.0) {
        badge.style.backgroundColor = "var(--bg-subtle)";
        badge.style.color = "var(--ink-primary)";
        badge.style.borderColor = "var(--border-strong)";
        card.style.borderColor = "var(--border-hairline)";
      } else {
        badge.style.backgroundColor = "var(--bg-canvas)";
        badge.style.color = "#B91C1C";
        badge.style.borderColor = "#B91C1C";
        card.style.borderColor = "var(--border-strong)";
      }

      solEl.textContent = data.sol;
      stabEl.textContent = data.stab;
      takeEl.textContent = data.take;

      if (immediate) {
        currentPh = targetPh;
        drawMarker(currentPh);
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    const onInput = (e) => updatePh(e.target.value, false);
    const onChange = (e) => updatePh(e.target.value, false);

    slider.addEventListener("input", onInput);
    slider.addEventListener("change", onChange);
    updatePh(slider.value, true);

    return () => {
      slider.removeEventListener("input", onInput);
      slider.removeEventListener("change", onChange);
      if (rafId) cancelAnimationFrame(rafId);
    };
  },
});
