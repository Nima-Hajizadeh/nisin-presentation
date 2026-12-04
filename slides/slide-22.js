/* ==========================================================================
   Slide 22: Beyond Food — Biomedical & Therapeutic Potential
   ========================================================================== */

window.registerSlide({
  id: 22,
  act: "Act V — Applications, Challenges & The Future",
  title: "Beyond Food — Biomedical & Therapeutic Potential",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.9rem, 1.9vh, 1.35rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Biomedical &amp; Veterinary Frontiers</span>
        <h1 class="slide-title">Beyond Food — Biomedical &amp; Therapeutic Potential</h1>
        <p class="slide-subtitle">
          Extending nanomolar Lipid II targeting from industrial food preservation into superbug defense, medical devices, dairy health, and oncology.
        </p>
      </header>

      <!-- 4 Clean Editorial Pillars with Monochrome 1.5px Stroke SVGs -->
      <section class="grid-4" style="gap: clamp(0.85rem, 1.45vw, 1.15rem); align-items: stretch;" aria-label="Four biomedical and veterinary application domains">
        <!-- Pillar 1: MRSA & VRE -->
        <article class="card stat-card reveal reveal-d1" style="padding: 1.15rem 1.25rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <span class="stat-tag">01 · Superbugs</span>
            <span class="opener-pill">Nanomolar</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.55rem; display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 180 76" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MRSA and VRE Lipid II targeting schematic">
              <circle cx="52" cy="38" r="14" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
              <circle cx="72" cy="38" r="14" fill="#F2EFE9" stroke="#111111" stroke-width="1.5" />
              <g class="soft-breathe">
                <path d="M114 22L134 28V40C134 50 125 56 114 60C103 56 94 50 94 40V28L114 22Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
                <path d="M107 40L112 45L122 34" stroke="#111111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </g>
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.02rem;">MRSA &amp; VRE Defense</h2>
          <p class="stat-desc" style="font-size: 0.83rem; line-height: 1.48;">
            Nanomolar bactericidal potency against multidrug-resistant <em>S. aureus</em> (MRSA) and vancomycin-resistant <em>Enterococci</em> (VRE) with low resistance frequency via conserved Lipid II binding.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">Lipid II Lock</span>
            <span class="matrix-pill">Preclinical</span>
          </div>
        </article>

        <!-- Pillar 2: Anti-Biofilm & Medical Coatings -->
        <article class="card stat-card reveal reveal-d2" style="padding: 1.15rem 1.25rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <span class="stat-tag">02 · Devices</span>
            <span class="opener-pill">Synergy</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.55rem; display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 180 76" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anti-biofilm catheter surface disruption schematic">
              <rect x="28" y="44" width="124" height="12" rx="4" fill="#F2EFE9" stroke="#111111" stroke-width="1.5" />
              <path d="M40 44C46 28 60 28 68 44C78 24 98 24 108 44C116 30 130 30 138 44" stroke="#57575A" stroke-width="1.4" stroke-dasharray="3 3" />
              <g class="anim-foam-rise">
                <circle cx="66" cy="22" r="3" fill="#111111" />
                <circle cx="92" cy="18" r="3.5" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" />
                <circle cx="118" cy="24" r="2.8" fill="#111111" />
              </g>
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.02rem;">Anti-Biofilm Coatings</h2>
          <p class="stat-desc" style="font-size: 0.83rem; line-height: 1.48;">
            Penetrates extracellular matrix to disrupt stubborn biofilms on catheters and wound dressings while boosting conventional antibiotic efficacy through membrane permeabilization.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">Catheters</span>
            <span class="matrix-pill">Wound Care</span>
          </div>
        </article>

        <!-- Pillar 3: Veterinary Commercial Reality -->
        <article class="card stat-card reveal reveal-d3" style="padding: 1.15rem 1.25rem; gap: 0.7rem; border-color: #111111;">
          <div class="stat-card-top">
            <span class="stat-tag">03 · Veterinary</span>
            <span class="opener-pill" style="background: #111111; color: #FFFFFF; border-color: #111111;">Commercial</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.55rem; display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 180 76" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Veterinary bovine mastitis zero milk discard schematic">
              <rect x="34" y="16" width="52" height="44" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
              <path d="M46 38L55 46L72 28" stroke="#111111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M124 18C124 18 140 36 140 46C140 54.8 132.8 61 124 61C115.2 61 108 54.8 108 46C108 36 124 18 124 18Z" fill="#F2EFE9" stroke="#111111" stroke-width="1.5" />
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.02rem;">Wipe Out® &amp; Mast Out®</h2>
          <p class="stat-desc" style="font-size: 0.83rem; line-height: 1.48;">
            Proven veterinary reality (ImmuCell) for bovine mastitis prevention and subclinical treatment—replacing traditional dairy antibiotics with <strong>zero milk-discard</strong> risk.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">Zero Discard</span>
            <span class="matrix-pill">Dairy Herd</span>
          </div>
        </article>

        <!-- Pillar 4: Oral Health & Oncology -->
        <article class="card stat-card reveal reveal-d4" style="padding: 1.15rem 1.25rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <span class="stat-tag" style="white-space: nowrap;">04 · Oncology</span>
            <span class="opener-pill" style="white-space: nowrap;">CHAC1 / Ca²⁺</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.55rem; display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 180 76" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oral health and HNSCC apoptosis signaling schematic">
              <circle class="anim-pipe-march" cx="90" cy="38" r="22" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
              <circle class="soft-breathe" cx="90" cy="38" r="10" fill="#F2EFE9" stroke="#111111" stroke-width="1.4" />
              <path d="M44 38H64M116 38H136" stroke="#111111" stroke-width="1.5" stroke-linecap="round" />
              <polyline points="60,34 65,38 60,42" stroke="#111111" stroke-width="1.4" fill="none" />
              <polyline points="120,34 115,38 120,42" stroke="#111111" stroke-width="1.4" fill="none" />
            </svg>
          </div>

          <h2 class="stat-title" style="font-size: 1.02rem;">Oral &amp; HNSCC Research</h2>
          <p class="stat-desc" style="font-size: 0.83rem; line-height: 1.48;">
            Suppresses oral plaque pathogens (<em>S. mutans</em>) and selectively triggers <strong>CHAC1</strong>-mediated Ca²⁺ influx and apoptosis in head-and-neck squamous cell carcinoma (HNSCC) models.
          </p>
          <div class="matrix-pills">
            <span class="matrix-pill">S. mutans</span>
            <span class="matrix-pill">HNSCC</span>
          </div>
        </article>
      </section>

      <!-- Smart Narrative Callback Banner to Slide 14 -->
      <div class="card reveal reveal-d5" style="padding: 0.95rem 1.35rem; background: var(--bg-subtle); border-left: 3px solid #111111; display: flex; align-items: center; justify-content: space-between; gap: 1.25rem;">
        <div>
          <span class="eyebrow" style="display: block; margin-bottom: 0.15rem;">Process Callback · Slide 14 Economics Reversed</span>
          <p style="font-size: 0.86rem; color: var(--ink-secondary); line-height: 1.42;">
            While 99% Preparative HPLC purification was an over-engineering trap for food-grade E234, high-margin biomedical therapeutics are precisely where pharma-grade chromatographic purification becomes economically viable.
          </p>
        </div>
        <span class="opener-pill" style="background: var(--bg-surface); white-space: nowrap;">Food ≠ Pharma DSP</span>
      </div>

      <p class="slide-source reveal reveal-d5">
        Sources: Shin et al. (2016) J. Appl. Microbiol.; Sears et al. (1992) J. Dairy Sci. (Wipe Out® / Mast Out®); Joo et al. (2012) Cancer Med.; Kamarajan et al. (2015) PLoS ONE.
      </p>
    </div>
  `,
});
