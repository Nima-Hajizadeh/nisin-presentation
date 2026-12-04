/* ==========================================================================
   Slide 13: From Lab Flask to Industrial Scale (Interactive Simulator Launch)
   ========================================================================== */

window.registerSlide({
  id: 13,
  act: "Act III — Interactive Bioprocess Engineering",
  title: "From Lab Flask to Industrial Scale",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1.05rem, 2.2vh, 1.55rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act III · Scale-Up Transition</span>
        <h1 class="slide-title">From Lab Flask to Industrial Scale</h1>
        <p class="slide-subtitle">
          Moving from milliliter shake flasks to multi-ton bioreactors exposes four coupled engineering bottlenecks we must solve in sequence.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: Lab Flask vs Industrial Bioreactor Render + Working Simulator Launcher -->
        <div class="reveal reveal-d1" style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem;">
          <div class="editorial-image-frame" style="flex: 1; min-height: 255px; max-height: 350px; border-radius: 20px; overflow: hidden;">
            <img
              src="assets/images/slide-13-scaleup.png"
              alt="Minimalist comparison of a glass laboratory Erlenmeyer flask and a matte industrial bioreactor vessel"
              class="editorial-image"
              style="width: 100%; height: 100%; object-fit: cover; object-position: center;"
            />
          </div>

          <div class="card" style="padding: 0.85rem 1.05rem; display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;">
            <span class="meta-label">Next Slide · Live Lab</span>
            <button
              id="s13-launch-lab"
              type="button"
              style="appearance: none; border: 1px solid #111111; background: #111111; color: #FFFFFF; font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; padding: 0.5rem 0.95rem; border-radius: 999px; cursor: pointer; transition: transform 180ms ease, opacity 180ms ease;"
            >
              Build Your Nisin Plant →
            </button>
          </div>
        </div>

        <!-- Right Column: 4 Numbered Editorial Pillars -->
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem;">
          <article class="card stat-card reveal reveal-d1">
            <div class="stat-card-top">
              <span class="stat-tag">Challenge 01</span>
              <span class="opener-pill">pH &amp; Temp</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Acidification &amp; Thermal Stress</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Homolactic acid buildup crashes pH (~4.1) while metabolic heat drifts temperature above 30°C—arresting cell growth.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d2">
            <div class="stat-card-top">
              <span class="stat-tag">Challenge 02</span>
              <span class="opener-pill">OPEX</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Substrate Economics</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Lab MRS broth is cost-prohibitive at scale; industrial plants must switch to low-cost dairy whey or agro-waste feeds.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d3">
            <div class="stat-card-top">
              <span class="stat-tag">Challenge 03</span>
              <span class="opener-pill">Recovery</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Adsorption &amp; Product Inhibition</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              At pH ~5.8, cationic Nisin sticks to cell walls and exceeds immunity limits—requiring acid desorption and concentration.
            </p>
          </article>

          <article class="card stat-card reveal reveal-d4">
            <div class="stat-card-top">
              <span class="stat-tag">Challenge 04</span>
              <span class="opener-pill">10⁶ IU/g</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.08rem;">Formulation &amp; Standardization</h2>
            <p class="stat-desc" style="font-size: 0.88rem;">
              Dilute liquid broth degrades and is bulky to ship; commercial food dosing demands a stable, standardized dry powder.
            </p>
          </article>
        </div>
      </section>

      <p class="slide-source reveal reveal-d5">
        Source: de Arauz et al. (2009) Trends Food Sci. Technol. (Nisin biotechnological production &amp; scale-up bottlenecks).
      </p>
    </div>
  `,
  onMount: (container) => {
    const launchBtn = container.querySelector("#s13-launch-lab");
    if (!launchBtn) return;

    const onLaunch = (e) => {
      e.preventDefault();
      window.location.hash = "#slide-14";
    };

    launchBtn.addEventListener("click", onLaunch);
    return () => {
      launchBtn.removeEventListener("click", onLaunch);
    };
  },
});
