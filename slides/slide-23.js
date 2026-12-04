/* ==========================================================================
   Slide 23: Current Bottlenecks & Limitations
   ========================================================================== */

window.registerSlide({
  id: 23,
  act: "Act V — Applications, Challenges & The Future",
  title: "Current Bottlenecks & Limitations",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.8vh, 1.25rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Scientific &amp; Economic Reality Check</span>
        <h1 class="slide-title">Current Bottlenecks &amp; Limitations</h1>
        <p class="slide-subtitle">
          An honest audit of the four structural barriers still preventing native Nisin from displacing all synthetic food preservatives.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: 4 Interactive Numbered Bottleneck Cards -->
        <div style="display: flex; flex-direction: column; gap: 0.65rem;" role="tablist" aria-label="Four structural bottlenecks of Nisin">
          <button type="button" role="tab" aria-selected="true" class="card s23-barrier-btn reveal reveal-d1" data-barrier="lps" style="text-align: left; padding: 0.82rem 1.05rem; display: flex; flex-direction: column; gap: 0.2rem; cursor: pointer; border-color: #111111; background: var(--bg-surface);">
            <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
              <span style="font-family: var(--font-mono); font-size: 0.72rem; font-weight: 600; color: #111111; letter-spacing: 0.06em;">01 · NARROW SPECTRUM (GRAM-NEGATIVE WALL)</span>
              <span class="opener-pill">~3.4 kDa Blocked</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.38;">
              The lipopolysaccharide (LPS) outer membrane of <em>E. coli</em> &amp; <em>Salmonella</em> physically shields inner-membrane Lipid II.
            </p>
          </button>

          <button type="button" role="tab" aria-selected="false" class="card s23-barrier-btn reveal reveal-d2" data-barrier="ph" style="text-align: left; padding: 0.82rem 1.05rem; display: flex; flex-direction: column; gap: 0.2rem; cursor: pointer; background: var(--bg-surface);">
            <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
              <span style="font-family: var(--font-mono); font-size: 0.72rem; font-weight: 600; color: #111111; letter-spacing: 0.06em;">02 · NEUTRAL pH VULNERABILITY</span>
              <span class="opener-pill">Slide 7 Callback</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.38;">
              Sharp drop in aqueous solubility (&lt;0.5 mg/mL) and chemical stability above <strong>pH 6.5</strong> limits neutral foods.
            </p>
          </button>

          <button type="button" role="tab" aria-selected="false" class="card s23-barrier-btn reveal reveal-d3" data-barrier="matrix" style="text-align: left; padding: 0.82rem 1.05rem; display: flex; flex-direction: column; gap: 0.2rem; cursor: pointer; background: var(--bg-surface);">
            <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
              <span style="font-family: var(--font-mono); font-size: 0.72rem; font-weight: 600; color: #111111; letter-spacing: 0.06em;">03 · FOOD MATRIX INTERFERENCE</span>
              <span class="opener-pill">Fats · GSH · Proteases</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.38;">
              Binds fat droplets/phospholipids, reacts with meat glutathione (–SH thiols), and degrades under endogenous food proteases.
            </p>
          </button>

          <button type="button" role="tab" aria-selected="false" class="card s23-barrier-btn reveal reveal-d4" data-barrier="cost" style="text-align: left; padding: 0.82rem 1.05rem; display: flex; flex-direction: column; gap: 0.2rem; cursor: pointer; background: var(--bg-surface);">
            <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
              <span style="font-family: var(--font-mono); font-size: 0.72rem; font-weight: 600; color: #111111; letter-spacing: 0.06em;">04 · PRODUCTION COST &amp; LOW TITER</span>
              <span class="opener-pill">COGS Gap</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.38;">
              Higher cost per tonne than synthetic sorbates or benzoates due to low native broth titers and multi-step DSP concentration.
            </p>
          </button>
        </div>

        <!-- Right Column: Interactive Mechanistic Barrier Inspector -->
        <article class="card reveal reveal-d2" style="padding: 1.25rem 1.4rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
            <div>
              <span id="s23-vis-tag" class="stat-tag" style="display: block; margin-bottom: 0.12rem;">Barrier 01 · Cell Envelope Exclusion</span>
              <h2 id="s23-vis-title" class="stat-title" style="font-size: 1.06rem;">Gram-Positive vs. Gram-Negative Wall</h2>
            </div>
            <span class="opener-pill" style="white-space: nowrap;">Inspect 01–04</span>
          </div>

          <div id="s23-svg-host" style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.65rem;"></div>

          <p id="s23-vis-note" style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.44;">
            In Gram-negative bacteria, Mg²⁺/Ca²⁺-crosslinked LPS leaflets reject ~3.4 kDa Nisin before it can reach Lipid II on the cytoplasmic membrane—requiring chelators (e.g., EDTA) or engineered variants.
          </p>
        </article>
      </section>

      <!-- Clean Bottom Bridge to Slides 24-25 -->
      <div class="card reveal reveal-d5" style="padding: 0.85rem 1.3rem; background: var(--bg-subtle); display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
        <p style="font-size: 0.86rem; color: var(--ink-secondary); line-height: 1.4;">
          Each of these four bottlenecks defines the exact R&amp;D roadmap for next-generation Nisin companies.
        </p>
        <span class="opener-pill" style="background: var(--bg-surface); font-weight: 600; white-space: nowrap;">Next → Slides 24–25</span>
      </div>

      <p class="slide-source reveal reveal-d5">
        Sources: Helander &amp; Mattila-Sandholm (2000) J. Appl. Microbiol.; Rose et al. (1999) J. Food Sci. (Glutathione–Nisin adduct); Cleveland et al. (2001).
      </p>
    </div>
  `,
  onMount: (container) => {
    const VIEWS = {
      lps: {
        tag: "Barrier 01 · Cell Envelope Exclusion",
        title: "Gram-Positive vs. Gram-Negative Wall",
        note: "In Gram-negative bacteria, Mg²⁺/Ca²⁺-crosslinked LPS leaflets reject ~3.4 kDa Nisin before it can reach Lipid II on the cytoplasmic membrane—requiring chelators (e.g., EDTA) or engineered variants.",
        svg: `
          <svg viewBox="0 0 420 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of porous Gram-positive wall letting Nisin reach Lipid II versus Gram-negative LPS outer membrane blocking Nisin">
            <!-- Left Panel: Gram-Positive -->
            <rect x="12" y="12" width="186" height="201" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
            <text x="105" y="32" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="600">GRAM-POSITIVE (SUSCEPTIBLE)</text>
            <!-- Thick porous peptidoglycan -->
            <rect x="28" y="72" width="154" height="34" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" stroke-dasharray="4 3" />
            <!-- Cytoplasmic membrane + Lipid II -->
            <rect x="28" y="138" width="154" height="24" rx="4" fill="#111111" />
            <text x="105" y="153" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">Membrane + Lipid II</text>
            <!-- Nisin penetrating via lateral pores so label stays clean -->
            <circle cx="48" cy="52" r="5.5" fill="#111111" />
            <circle cx="162" cy="52" r="5.5" fill="#111111" />
            <path class="anim-pipe-march" d="M48 58 V136" stroke="#111111" stroke-width="1.6" />
            <path class="anim-pipe-march" d="M162 58 V136" stroke="#111111" stroke-width="1.6" />
            <text x="105" y="92" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="500">Porous Peptidoglycan</text>
            <text x="105" y="192" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Docks Lipid II → Pore</text>

            <!-- Right Panel: Gram-Negative -->
            <rect x="222" y="12" width="186" height="201" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
            <text x="315" y="32" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="600">GRAM-NEGATIVE (BLOCKED)</text>
            <!-- Outer LPS Barrier -->
            <rect x="238" y="72" width="154" height="20" rx="4" fill="#111111" />
            <text x="315" y="85" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">LPS Outer Membrane (Mg²⁺)</text>
            <!-- Thin PG + Inner Membrane -->
            <line x1="238" y1="112" x2="392" y2="112" stroke="#8E8E93" stroke-width="2" stroke-dasharray="3 3" />
            <rect x="238" y="138" width="154" height="24" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
            <text x="315" y="153" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Hidden Lipid II</text>
            <!-- Blocked Nisin rebounding -->
            <circle cx="290" cy="49" r="5.5" fill="#111111" />
            <circle cx="340" cy="49" r="5.5" fill="#111111" />
            <path d="M290 56 V66 M285 63 L290 67 L295 63" stroke="#B91C1C" stroke-width="1.5" stroke-linecap="round" />
            <path d="M340 56 V66 M335 63 L340 67 L345 63" stroke="#B91C1C" stroke-width="1.5" stroke-linecap="round" />
            <text x="315" y="192" text-anchor="middle" fill="#B91C1C" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">~3.4 kDa Physically Excluded</text>
          </svg>
        `,
      },
      ph: {
        tag: "Barrier 02 · Solubility & Chemical Drift",
        title: "Aqueous Solubility & Stability Drop Above pH 6.5",
        note: "As pH rises toward neutrality (milk, fresh meats, neutral sauces), Nisin loses net positive charge, precipitates out of solution, and undergoes nucleophilic degradation at unsaturated Dhb/Dha residues.",
        svg: `
          <svg viewBox="0 0 420 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nisin solubility and stability curve dropping sharply above pH 6.5">
            <rect x="20" y="18" width="380" height="189" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
            <!-- Axes -->
            <line x1="62" y1="38" x2="62" y2="174" stroke="#111111" stroke-width="1.4" />
            <line x1="62" y1="174" x2="376" y2="174" stroke="#111111" stroke-width="1.4" />
            <!-- Neutral ceiling threshold -->
            <rect x="260" y="38" width="116" height="136" fill="#F2EFE9" opacity="0.7" />
            <line x1="260" y1="38" x2="260" y2="174" stroke="#B45309" stroke-width="1.3" stroke-dasharray="4 3" />
            <text x="266" y="54" fill="#B45309" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">pH &gt; 6.5 Collapse</text>
            <!-- Curve -->
            <path d="M70 52 C135 54, 195 66, 245 104 C282 132, 320 162, 368 167" stroke="#111111" stroke-width="2.4" stroke-linecap="round" />
            <circle cx="95" cy="54" r="4" fill="#1E6F50" />
            <text x="95" y="72" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">pH 2.5 Optimal</text>
            <circle cx="295" cy="146" r="4" fill="#B91C1C" />
            <text x="318" y="138" text-anchor="middle" fill="#B91C1C" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="600">Precipitation</text>
            <!-- Axis labels -->
            <text x="218" y="194" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8">pH 2.0 ─────── pH 5.0 ─────── pH 6.5 ─────── pH 8.0</text>
          </svg>
        `,
      },
      matrix: {
        tag: "Barrier 03 · Complex Food Environment",
        title: "Three Matrix Sink Pathways Depleting Free Nisin",
        note: "In real foods, free active peptide is rapidly lost via hydrophobic fat partitioning, covalent Michael addition with meat glutathione (–SH), and cleavage by food or microbial proteases.",
        svg: `
          <svg viewBox="0 0 420 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Food matrix losses via fat partitioning, glutathione adduct, and protease cleavage">
            <rect x="18" y="20" width="384" height="185" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
            <!-- Free Nisin Node -->
            <rect x="148" y="34" width="124" height="32" rx="16" fill="#111111" />
            <text x="210" y="54" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">Free Active Nisin</text>
            <!-- Branch Arrows -->
            <path class="anim-pipe-march" d="M170 66 L80 108" stroke="#57575A" stroke-width="1.4" />
            <path class="anim-pipe-march" d="M210 66 V108" stroke="#57575A" stroke-width="1.4" />
            <path class="anim-pipe-march" d="M250 66 L340 108" stroke="#57575A" stroke-width="1.4" />
            <!-- Sink 1 -->
            <rect x="28" y="110" width="106" height="74" rx="8" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
            <text x="81" y="135" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Fat / Emulsion</text>
            <text x="81" y="154" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">Hydrophobic</text>
            <text x="81" y="168" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">sequestration</text>
            <!-- Sink 2 -->
            <rect x="157" y="110" width="106" height="74" rx="8" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
            <text x="210" y="135" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Meat Thiols</text>
            <text x="210" y="154" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">Glutathione (–SH)</text>
            <text x="210" y="168" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">inactive adduct</text>
            <!-- Sink 3 -->
            <rect x="286" y="110" width="106" height="74" rx="8" fill="#F2EFE9" stroke="#111111" stroke-width="1.3" />
            <text x="339" y="135" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Proteases</text>
            <text x="339" y="154" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">Enzymatic</text>
            <text x="339" y="168" text-anchor="middle" fill="#57575A" font-family="'Inter', sans-serif" font-size="9">peptide cleavage</text>
          </svg>
        `,
      },
      cost: {
        tag: "Barrier 04 · Bioprocess Economics",
        title: "Cost-per-Tonne Gap vs. Synthetic Preservatives",
        note: "Commodity chemical preservatives (sorbates, benzoates) require no aseptic fermentation or dilute peptide dewatering—making titer and DSP intensification essential for broader adoption.",
        svg: `
          <svg viewBox="0 0 420 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unit cost comparison showing synthetic sorbates/benzoates versus native fermentation Nisin">
            <rect x="20" y="20" width="380" height="185" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
            <text x="44" y="54" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">SYNTHETIC SORBATES / BENZOATES</text>
            <rect x="44" y="64" width="332" height="20" rx="5" fill="#F2EFE9" />
            <rect x="44" y="64" width="68" height="20" rx="5" fill="#8E8E93" />
            <text x="122" y="78" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8">Petrochemical Bulk Synthesis (Low $/kg)</text>

            <text x="44" y="122" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">NATIVE FERMENTATION NISIN (STANDARD DSP)</text>
            <rect x="44" y="132" width="332" height="20" rx="5" fill="#F2EFE9" />
            <rect x="44" y="132" width="270" height="20" rx="5" fill="#111111" />
            <text x="322" y="146" fill="#B45309" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">High COGS</text>

            <text x="44" y="182" fill="#57575A" font-family="'Inter', sans-serif" font-size="9.5">Driven by complex media (~40%) + low broth titer recovery (~45%)</text>
          </svg>
        `,
      },
    };

    const buttons = Array.from(container.querySelectorAll(".s23-barrier-btn"));
    const tagEl = container.querySelector("#s23-vis-tag");
    const titleEl = container.querySelector("#s23-vis-title");
    const svgHost = container.querySelector("#s23-svg-host");
    const noteEl = container.querySelector("#s23-vis-note");

    const selectBarrier = (key) => {
      const data = VIEWS[key] || VIEWS.lps;
      buttons.forEach((btn) => {
        const active = btn.dataset.barrier === key;
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.style.borderColor = active ? "#111111" : "var(--border-hairline)";
        btn.style.background = active ? "#FFFFFF" : "var(--bg-subtle)";
      });
      if (tagEl) tagEl.textContent = data.tag;
      if (titleEl) titleEl.textContent = data.title;
      if (svgHost) svgHost.innerHTML = data.svg;
      if (noteEl) noteEl.textContent = data.note;
    };

    const listeners = buttons.map((btn) => {
      const fn = () => selectBarrier(btn.dataset.barrier);
      btn.addEventListener("click", fn);
      return { btn, fn };
    });

    selectBarrier("lps");

    return () => {
      listeners.forEach(({ btn, fn }) => btn.removeEventListener("click", fn));
    };
  },
});
