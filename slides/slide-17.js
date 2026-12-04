/* ==========================================================================
   Slide 17: Bioprocess Economics — Where the Cost Goes
   ========================================================================== */

window.registerSlide({
  id: 17,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Bioprocess Economics — Where the Cost Goes",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1.05rem, 2.2vh, 1.55rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.5rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow">Act IV · Techno-Economic Breakdown</span>
          <h1 class="slide-title">Bioprocess Economics — Where the Cost Goes</h1>
          <p class="slide-subtitle">
            Unlike high-titer commodity amino acids, Nisin manufacturing is squeezed by both expensive refined media and dilute downstream recovery.
          </p>
        </div>

        <div class="segmented-control" role="tablist" aria-label="Plant cost structure comparison">
          <button id="s17-btn-conv" class="segmented-btn is-selected" type="button" role="tab" aria-selected="true">
            Refined Batch (MRS)
          </button>
          <button id="s17-btn-opt" class="segmented-btn" type="button" role="tab" aria-selected="false">
            Optimized Agro-Waste
          </button>
        </div>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); align-items: stretch;">
        <!-- Left Card: Animated Cost Breakdown Bars -->
        <article class="card reveal reveal-d1" style="padding: 1.4rem 1.65rem; display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div>
              <span id="s17-mode-tag" class="stat-tag" style="display: block; margin-bottom: 0.15rem;">Conventional Scenario</span>
              <h2 id="s17-mode-title" class="stat-title" style="font-size: 1.12rem;">Operating Cost Distribution (COGS Share)</h2>
            </div>
            <span id="s17-index-pill" class="opener-pill" style="font-weight: 600;">Unit Cost: 1.00×</span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <!-- Bar 1: Upstream Media -->
            <div>
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
                <span style="font-size: 0.9rem; font-weight: 600; color: var(--ink-primary);">Upstream Media &amp; Substrates</span>
                <span id="s17-val-media" style="font-family: var(--font-mono); font-size: 0.84rem; font-weight: 600; color: var(--ink-primary);">~42% (30–50% range)</span>
              </div>
              <div class="econ-bar-track">
                <div id="s17-bar-media" class="econ-bar-fill" style="width: 42%; background: #111111;"></div>
              </div>
              <p id="s17-desc-media" style="font-size: 0.8rem; color: var(--ink-secondary); margin-top: 0.3rem;">
                Refined peptones, tryptone, and yeast extract dominate raw-material spend.
              </p>
            </div>

            <!-- Bar 2: Downstream Recovery & Drying -->
            <div>
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
                <span style="font-size: 0.9rem; font-weight: 600; color: var(--ink-primary);">Downstream Recovery &amp; Drying</span>
                <span id="s17-val-dsp" style="font-family: var(--font-mono); font-size: 0.84rem; font-weight: 600; color: var(--ink-primary);">~45% (40–60% range)</span>
              </div>
              <div class="econ-bar-track">
                <div id="s17-bar-dsp" class="econ-bar-fill" style="width: 45%; background: #57575A;"></div>
              </div>
              <p id="s17-desc-dsp" style="font-size: 0.8rem; color: var(--ink-secondary); margin-top: 0.3rem;">
                Low broth titer and cell-wall adsorption force multi-step concentration &amp; spray drying.
              </p>
            </div>

            <!-- Bar 3: Utilities, Labor & QC -->
            <div>
              <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
                <span style="font-size: 0.9rem; font-weight: 600; color: var(--ink-primary);">Fermentation Utilities &amp; QC</span>
                <span id="s17-val-util" style="font-family: var(--font-mono); font-size: 0.84rem; font-weight: 600; color: var(--ink-primary);">~13%</span>
              </div>
              <div class="econ-bar-track">
                <div id="s17-bar-util" class="econ-bar-fill" style="width: 13%; background: #AEA89D;"></div>
              </div>
            </div>
          </div>
        </article>

        <!-- Right Column: 2 Strategic Insight Cards -->
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <article class="card reveal reveal-d2" style="padding: 1.25rem 1.45rem; flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 0.45rem;">
            <span class="stat-tag">Lever 01 · Upstream</span>
            <h2 class="stat-title" style="font-size: 1.08rem;">Why Agro-Waste Valorization Matters</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Replacing refined peptones with cheese whey permeate, molasses, and corn steep liquor cuts media expenditure by <strong>&gt;60%</strong> while maintaining food-grade status.
            </p>
          </article>

          <article class="card reveal reveal-d3" style="padding: 1.25rem 1.45rem; flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 0.45rem;">
            <span class="stat-tag">Lever 02 · Productivity</span>
            <h2 class="stat-title" style="font-size: 1.08rem;">Breaking the Low-Titer Penalty</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Because downstream purification scales with broth volume processed, raising volumetric productivity via continuous reactors and <strong>In-Situ Product Removal</strong> slashes DSP energy.
            </p>
          </article>
        </div>
      </section>

      <!-- Bridge to Slides 18-20 -->
      <div class="card reveal reveal-d4" style="padding: 1.05rem 1.45rem; background: var(--bg-subtle); display: flex; align-items: center; justify-content: space-between; gap: 1.5rem;">
        <div>
          <span class="eyebrow" style="display: block; margin-bottom: 0.2rem;">Next · Three Global Production Strategies</span>
          <p style="font-size: 0.92rem; color: var(--ink-secondary); line-height: 1.4;">
            To overcome both media and downstream ceilings, global producers deploy: <strong>(1) pH-Stat Agro-Waste Fed-Batch</strong>, <strong>(2) Immobilized Continuous Reactors</strong>, and <strong>(3) In-Situ Product Removal</strong>.
          </p>
        </div>
        <span class="opener-pill" style="background: var(--bg-surface); white-space: nowrap;">Slides 18–20 →</span>
      </div>

      <p class="slide-source reveal reveal-d5">
        Sources: de Arauz et al. (2009) Trends Food Sci. Technol.; Juturu &amp; Wu (2018) Crit. Rev. Biotechnol. (Illustrative cost-share ranges).
      </p>
    </div>
  `,
  onMount: (container) => {
    const btnConv = container.querySelector("#s17-btn-conv");
    const btnOpt = container.querySelector("#s17-btn-opt");
    const modeTag = container.querySelector("#s17-mode-tag");
    const indexPill = container.querySelector("#s17-index-pill");
    const valMedia = container.querySelector("#s17-val-media");
    const barMedia = container.querySelector("#s17-bar-media");
    const descMedia = container.querySelector("#s17-desc-media");
    const valDsp = container.querySelector("#s17-val-dsp");
    const barDsp = container.querySelector("#s17-bar-dsp");
    const descDsp = container.querySelector("#s17-desc-dsp");
    const valUtil = container.querySelector("#s17-val-util");
    const barUtil = container.querySelector("#s17-bar-util");

    function setMode(isOpt) {
      btnConv.classList.toggle("is-selected", !isOpt);
      btnOpt.classList.toggle("is-selected", isOpt);
      btnConv.setAttribute("aria-selected", String(!isOpt));
      btnOpt.setAttribute("aria-selected", String(isOpt));

      if (!isOpt) {
        modeTag.textContent = "Conventional Scenario (Illustrative Share)";
        indexPill.textContent = "Relative Cost: 1.00×";
        valMedia.textContent = "~42% (30–50% range)";
        barMedia.style.width = "42%";
        descMedia.textContent = "Refined peptones, tryptone, and yeast extract dominate raw-material spend.";
        valDsp.textContent = "~45% (40–60% range)";
        barDsp.style.width = "45%";
        descDsp.textContent = "Low broth titer and cell-wall adsorption force multi-step concentration & spray drying.";
        valUtil.textContent = "~13%";
        barUtil.style.width = "13%";
      } else {
        modeTag.textContent = "Optimized Agro-Waste Plant (Illustrative Share)";
        indexPill.textContent = "Relative Cost: ~0.52×";
        valMedia.textContent = "~18% (Whey / Molasses + CSL)";
        barMedia.style.width = "18%";
        descMedia.textContent = "Dairy whey permeate & agro-industrial sidestreams cut media expenditure by >60%.";
        valDsp.textContent = "~30% (Acid Desorb + Foam/UF)";
        barDsp.style.width = "30%";
        descDsp.textContent = "Higher fed-batch titer + direct acid desorption/UF cut volume handled per gram of Nisin.";
        valUtil.textContent = "~10% (Continuous / Controlled)";
        barUtil.style.width = "10%";
      }
    }

    btnConv.addEventListener("click", () => setMode(false));
    btnOpt.addEventListener("click", () => setMode(true));
  },
});
