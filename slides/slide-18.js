/* ==========================================================================
   Slide 18: Global Strategy 1 — pH-Stat Fed-Batch & Agro-Waste Valorization
   ========================================================================== */

window.registerSlide({
  id: 18,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Global Strategy 1 — pH-Stat Fed-Batch & Agro-Waste",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1rem, 2.1vh, 1.5rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act IV · Global Strategy 01</span>
        <h1 class="slide-title">pH-Stat Fed-Batch &amp; Agro-Waste Valorization</h1>
        <p class="slide-subtitle">
          How global manufacturers (IFF, DSM-Firmenich, Zhejiang Silver-Elephant) cut the 30–50% upstream media bottleneck by >60%.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); align-items: stretch;">
        <!-- Left Column: Interactive Waste-Substrate Explorer -->
        <div style="display: flex; flex-direction: column; gap: 0.9rem;">
          <!-- 3 Clickable Substrate Pills -->
          <div class="segmented-control reveal reveal-d1" style="width: 100%; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));" role="tablist" aria-label="Agro-industrial substrate options">
            <button type="button" class="segmented-btn is-selected s18-sub-btn" data-sub="whey" role="tab" aria-selected="true" style="padding: 0.45rem 0.4rem; font-size: 0.78rem;">
              Cheese Whey
            </button>
            <button type="button" class="segmented-btn s18-sub-btn" data-sub="molasses" role="tab" aria-selected="false" style="padding: 0.45rem 0.4rem; font-size: 0.78rem;">
              Molasses + CSL
            </button>
            <button type="button" class="segmented-btn s18-sub-btn" data-sub="hydrolysate" role="tab" aria-selected="false" style="padding: 0.45rem 0.4rem; font-size: 0.78rem;">
              Agro-Hydrolysates
            </button>
          </div>

          <!-- Dynamic Substrate Spec Card -->
          <article class="card reveal reveal-d2" style="padding: 1.35rem 1.55rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
              <div>
                <span id="s18-sub-tag" class="stat-tag" style="display: block; margin-bottom: 0.15rem;">Dairy Byproduct Stream</span>
                <h2 id="s18-sub-title" class="stat-title" style="font-size: 1.15rem;">Cheese Whey Permeate</h2>
              </div>
              <span id="s18-sub-pill" class="opener-pill" style="white-space: nowrap;">&gt;60% Media Savings</span>
            </div>

            <div>
              <div class="spec-row">
                <span class="spec-key">Primary Nutrients</span>
                <span id="s18-sub-nutr" class="spec-val">Lactose + Residual Dairy Peptides</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Cost Leverage</span>
                <span id="s18-sub-cost" class="spec-val">Replaces expensive glucose &amp; peptones</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Trade-Off</span>
                <span id="s18-sub-trade" class="spec-val">Often requires yeast extract / CSL boost</span>
              </div>
            </div>

            <div style="background: var(--bg-subtle); border-radius: 12px; padding: 0.8rem 1rem;">
              <p id="s18-sub-note" style="font-size: 0.85rem; color: var(--ink-secondary); line-height: 1.45;">
                Because <em>L. lactis</em> is native to milk ecosystems, lactose in deproteinized cheese whey permeate integrates seamlessly into homolactic fermentation.
              </p>
            </div>
          </article>
        </div>

        <!-- Right Column: Animated Monochrome pH-Stat Exponential Fed-Batch Schematic -->
        <article class="card no-hover reveal reveal-d2" style="padding: 1.35rem 1.5rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <span class="stat-tag" style="display: block; margin-bottom: 0.15rem;">Coupled Control Loop</span>
              <h2 class="stat-title" style="font-size: 1.08rem;">pH-Stat Exponential Fed-Batch</h2>
            </div>
            <span class="opener-pill">No Carbon Shock</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.75rem;">
            <svg viewBox="0 0 420 225" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated pH-stat fed-batch schematic linking base titration and agro-waste feed to the bioreactor">
              <!-- Left Tank: Base Dosing (NaOH / NH4OH) -->
              <rect x="20" y="34" width="84" height="54" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
              <rect x="22" y="54" width="80" height="32" rx="6" fill="#F2EFE9" />
              <text x="62" y="50" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">NaOH / NH₄OH</text>
              <text x="62" y="74" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">pH Control</text>

              <!-- Right Tank: Agro-Waste Carbon Feed -->
              <rect x="316" y="34" width="84" height="54" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
              <rect x="318" y="52" width="80" height="34" rx="6" fill="#F2EFE9" />
              <text x="358" y="49" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">Waste Feed</text>
              <text id="s18-svg-feed" x="358" y="73" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.5">Whey Permeate</text>

              <!-- Animated Feed Pipelines -->
              <path class="anim-pipe-march" d="M104 61 H158 V96" stroke="#111111" stroke-width="1.6" />
              <path class="anim-pipe-march" d="M316 61 H262 V96" stroke="#111111" stroke-width="1.6" />

              <!-- Central Bioreactor Vessel -->
              <rect x="192" y="84" width="36" height="12" rx="3" fill="#111111" />
              <path d="M148 102C148 97.6 151.6 94 156 94H264C268.4 94 272 97.6 272 102V188C272 199 246 208 210 208C174 208 148 199 148 188V102Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
              <path d="M150 132H270V187C270 196.5 244 205 210 205C176 205 150 196.5 150 187V132Z" fill="#F2EFE9" />

              <!-- Shaft & Gentle Impeller -->
              <line x1="210" y1="94" x2="210" y2="178" stroke="#111111" stroke-width="1.5" />
              <rect x="184" y="162" width="52" height="7" rx="2" fill="#111111" />

              <!-- pH Probe & Signal Link -->
              <line x1="170" y1="90" x2="170" y2="152" stroke="#57575A" stroke-width="1.5" stroke-linecap="round" />
              <circle cx="170" cy="153" r="3" fill="#111111" />

              <!-- Coupled Controller Badge -->
              <rect x="150" y="16" width="120" height="24" rx="12" fill="#111111" />
              <text x="210" y="31.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">pH 5.8 · EXP. FEED</text>
              <path d="M104 28 H150 M270 28 H316" stroke="#8E8E93" stroke-width="1.2" stroke-dasharray="3 3" />
            </svg>
          </div>

          <p style="font-size: 0.83rem; color: var(--ink-secondary); line-height: 1.45;">
            Lactic acid generation triggers base titration, which proportionally meters fresh sugar feed—extending exponential growth without osmotic or substrate inhibition.
          </p>
        </article>
      </section>

      <p class="slide-source reveal reveal-d3">
        Sources: De Vuyst &amp; Vandamme (1992); Guerra &amp; Pastrana (2002); de Arauz et al. (2009) Trends Food Sci. Technol.
      </p>
    </div>
  `,
  onMount: (container) => {
    const SUBSTRATES = {
      whey: {
        tag: "Dairy Byproduct Stream",
        title: "Cheese Whey Permeate",
        pill: ">60% Media Savings",
        nutr: "Lactose (~4–5% w/v) + Residual Peptides",
        cost: "Valorizes abundant cheese-making waste",
        trade: "Often needs low-cost N boost (CSL / YE)",
        note: "Because L. lactis is native to milk ecosystems, lactose in deproteinized cheese whey permeate integrates seamlessly into homolactic fermentation.",
        svgLabel: "Whey Permeate",
      },
      molasses: {
        tag: "Industrial Commodity Stream",
        title: "Molasses + Corn Steep Liquor (CSL)",
        pill: "Lowest Raw OPEX",
        nutr: "Sucrose / Invert Sugars + CSL Amino Acids & B-Vitamins",
        cost: "Global bulk favorite (Asia & large-scale plants)",
        trade: "Dark pigments & salts increase DSP decolorization",
        note: "Pairing cane/beet molasses with wet-milling Corn Steep Liquor replaces both refined sugars and expensive peptones at multi-ton scale.",
        svgLabel: "Molasses + CSL",
      },
      hydrolysate: {
        tag: "Circular Bioeconomy Stream",
        title: "Hydrolyzed Agro-Byproducts",
        pill: "Regional Feedstock",
        nutr: "Starch / Soy Meal / Lignocellulosic Sugars",
        cost: "Upcycles food-processing & crop residues",
        trade: "Requires enzymatic hydrolysis & inhibitor removal",
        note: "Enzymatic hydrolysates of soy meal, potato, or starch sidestreams offer strong sustainability upside once pretreatment is standardized.",
        svgLabel: "Agro-Hydrolysate",
      },
    };

    const btns = container.querySelectorAll(".s18-sub-btn");
    const tagEl = container.querySelector("#s18-sub-tag");
    const titleEl = container.querySelector("#s18-sub-title");
    const pillEl = container.querySelector("#s18-sub-pill");
    const nutrEl = container.querySelector("#s18-sub-nutr");
    const costEl = container.querySelector("#s18-sub-cost");
    const tradeEl = container.querySelector("#s18-sub-trade");
    const noteEl = container.querySelector("#s18-sub-note");
    const svgFeed = container.querySelector("#s18-svg-feed");

    function selectSub(key) {
      const d = SUBSTRATES[key];
      if (!d) return;
      btns.forEach((b) => {
        const active = b.dataset.sub === key;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-selected", String(active));
      });
      tagEl.textContent = d.tag;
      titleEl.textContent = d.title;
      pillEl.textContent = d.pill;
      nutrEl.textContent = d.nutr;
      costEl.textContent = d.cost;
      tradeEl.textContent = d.trade;
      noteEl.textContent = d.note;
      svgFeed.textContent = d.svgLabel;
    }

    btns.forEach((b) => b.addEventListener("click", () => selectSub(b.dataset.sub)));
  },
});
