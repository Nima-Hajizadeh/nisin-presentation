/* ==========================================================================
   Slide 21: Industrial Food Applications — Where E234 Excels
   ========================================================================== */

window.registerSlide({
  id: 21,
  act: "Act V — Applications, Challenges & The Future",
  title: "Industrial Food Applications — Where E234 Excels",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.9rem, 1.9vh, 1.35rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Commercial Food Systems</span>
        <h1 class="slide-title">Industrial Food Applications — Where E234 Excels</h1>
        <p class="slide-subtitle">
          Authorized globally as <strong>E234</strong> (EU) and <strong>GRAS</strong> (US FDA), Nisin pairs pathogen control with milder heat processing and clean-label appeal.
        </p>
      </header>

      <!-- 2x2 Pure-White Matrix with Interactive Hover Focus -->
      <section class="grid-2 split-focus-group" style="gap: clamp(0.95rem, 1.7vw, 1.35rem);" aria-label="Four major food sectors using Nisin">
        <!-- 1. Processed Cheese & Dairy -->
        <article class="card stat-card split-focus-item reveal reveal-d1" style="padding: 1.15rem 1.4rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="stat-icon" style="width: 40px; height: 40px; border-radius: 10px;">
                <svg class="soft-breathe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 12L19 5L21 12V18C21 18.6 20.6 19 20 19H4C3.4 19 3 18.6 3 18V12Z" />
                  <circle cx="9.5" cy="14.5" r="1.4" />
                  <circle cx="15" cy="15.5" r="1.8" />
                  <circle cx="15.5" cy="10.5" r="1" />
                </svg>
              </span>
              <div>
                <span class="stat-tag" style="display: block;">01 · Dairy Anchor</span>
                <h2 class="stat-title" style="font-size: 1.08rem;">Processed Cheese &amp; Dairy</h2>
              </div>
            </div>
            <span class="opener-pill">12.5 mg/kg EU</span>
          </div>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.5;">
            Prevents late gas blowing by <em>Clostridium tyrobutyricum</em> and inhibits <em>Listeria monocytogenes</em> in high-moisture spreads and chilled dairy desserts.
          </p>
        </article>

        <!-- 2. Canned Vegetables, Soups & Sauces -->
        <article class="card stat-card split-focus-item reveal reveal-d2" style="padding: 1.15rem 1.4rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="stat-icon" style="width: 40px; height: 40px; border-radius: 10px;">
                <svg class="soft-breathe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <ellipse cx="12" cy="6" rx="7" ry="2.2" />
                  <path d="M5 6V18C5 19.2 8.1 20.2 12 20.2C15.9 20.2 19 19.2 19 18V6" />
                  <path d="M5 11.5C5 12.7 8.1 13.7 12 13.7C15.9 13.7 19 12.7 19 11.5" />
                </svg>
              </span>
              <div>
                <span class="stat-tag" style="display: block;">02 · Thermal Hurdle</span>
                <h2 class="stat-title" style="font-size: 1.08rem;">Canned Vegetables, Soups &amp; Sauces</h2>
              </div>
            </div>
            <span class="opener-pill">Milder Retort</span>
          </div>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.5;">
            Inhibits heat-resistant <em>Clostridium botulinum</em> and thermophilic <em>Geobacillus stearothermophilus</em> spores—allowing milder thermal processing for superior texture, flavor, and lower energy cost.
          </p>
        </article>

        <!-- 3. Beer, Wine & Liquid Eggs -->
        <article class="card stat-card split-focus-item reveal reveal-d3" style="padding: 1.15rem 1.4rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="stat-icon" style="width: 40px; height: 40px; border-radius: 10px;">
                <svg class="soft-breathe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 4H14V11C14 13.2 12.2 15 10 15C7.8 15 6 13.2 6 11V4Z" />
                  <line x1="10" y1="15" x2="10" y2="20" />
                  <line x1="7" y1="20" x2="13" y2="20" />
                  <path d="M18.5 11C19.8 12.8 20.5 14.5 20.5 16.2C20.5 18.2 19.2 19.6 17.5 19.6C15.8 19.6 14.5 18.2 14.5 16.2" />
                </svg>
              </span>
              <div>
                <span class="stat-tag" style="display: block;">03 · Selective Spectrum</span>
                <h2 class="stat-title" style="font-size: 1.08rem;">Beer, Wine &amp; Liquid Eggs</h2>
              </div>
            </div>
            <span class="opener-pill">Yeast Safe</span>
          </div>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.5;">
            Eliminates spoilage Lactic Acid Bacteria (<em>Lactobacillus</em>, <em>Pediococcus</em>) without harming eukaryotic brewer&apos;s yeast (<em>Saccharomyces cerevisiae</em>), and extends pasteurized liquid egg shelf life.
          </p>
        </article>

        <!-- 4. Processed & Ready-to-Eat Meats -->
        <article class="card stat-card split-focus-item reveal reveal-d4" style="padding: 1.15rem 1.4rem; gap: 0.65rem;">
          <div class="stat-card-top">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="stat-icon" style="width: 40px; height: 40px; border-radius: 10px;">
                <svg class="soft-breathe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3.5" y="6.5" width="17" height="11" rx="5.5" />
                  <circle cx="9" cy="12" r="2.2" />
                  <path d="M14 10H17M14 14H16.5" />
                </svg>
              </span>
              <div>
                <span class="stat-tag" style="display: block;">04 · Nitrite Reduction</span>
                <h2 class="stat-title" style="font-size: 1.08rem;">Processed &amp; Ready-to-Eat Meats</h2>
              </div>
            </div>
            <span class="opener-pill">Slide 4 Callback</span>
          </div>
          <p class="stat-desc" style="font-size: 0.88rem; line-height: 1.5;">
            Controls Gram-positive spoilage and <em>L. monocytogenes</em> in cured and RTE meats—enabling substantial reduction of synthetic <strong>nitrites</strong> (bridging back to Slide 4).
          </p>
        </article>
      </section>

      <!-- Concise Verified Regulatory Dosing Micro-Note -->
      <div class="card reveal reveal-d5" style="padding: 0.9rem 1.35rem; background: var(--bg-subtle); display: flex; align-items: center; justify-content: space-between; gap: 1.25rem;">
        <div style="display: flex; align-items: center; gap: 0.85rem;">
          <span class="opener-pill" style="background: var(--bg-surface); font-weight: 600; white-space: nowrap;">Regulatory Dosing · E234 / FDA</span>
          <p style="font-size: 0.84rem; color: var(--ink-secondary); line-height: 1.4;">
            Typical pure Nisin usage is <strong>~2.5–12.5 mg/kg</strong> under EU Regulation (EC) No 1333/2008 (e.g., <strong>6.25 mg/kg</strong> pasteurized liquid egg; <strong>12.5 mg/kg</strong> ripened/processed cheese; up to <strong>25 mg/kg</strong> select heat-treated meats); US FDA 21 CFR 184.1538 permits up to <strong>250 ppm</strong> commercial preparation (~6.25 mg/kg pure Nisin) in pasteurized cheese spreads.
          </p>
        </div>
      </div>

      <p class="slide-source reveal reveal-d5">
        Sources: Delves-Broughton (1990) Food Technol.; EFSA ANS Panel (2017) EFSA Journal 15(12):5063; US FDA 21 CFR 184.1538; Ogden (1986) J. Inst. Brew.
      </p>
    </div>
  `,
});
