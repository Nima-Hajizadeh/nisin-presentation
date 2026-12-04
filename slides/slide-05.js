/* ==========================================================================
   Slide 05: Enter Nisin — Nature's Precision Shield
   ========================================================================== */

window.registerSlide({
  id: 5,
  act: "Act I — The Problem & The Molecule",
  title: "Enter Nisin — Nature's Precision Shield",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(1rem, 2.2vh, 1.55rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act I · Discovery &amp; Regulatory Profile</span>
        <h1 class="slide-title">Enter Nisin — Nature's Precision Shield</h1>
        <p class="slide-subtitle">
          A Class I lantibiotic produced by <em>Lactococcus lactis</em>—combining nearly a century of safe dairy use with global regulatory clearance.
        </p>
      </header>

      <!-- Animated Horizontal Timeline Connector -->
      <div class="timeline-track reveal reveal-d1" aria-hidden="true">
        <div class="timeline-progress"></div>
      </div>

      <section class="grid-4" aria-label="Key milestones and safety attributes of Nisin">
        <!-- Card 1: Discovery -->
        <article class="card stat-card reveal reveal-d1" style="padding: 1.25rem 1.35rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg class="soft-breathe" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="8" cy="8" r="4.75" stroke="currentColor" stroke-width="1.5" />
                <path d="M11.5 11.5L15 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </div>
            <span class="stat-tag">01 · Origin</span>
          </div>
          <div class="stat-value">1928</div>
          <h2 class="stat-title">Dairy Discovery</h2>
          <p class="stat-desc" style="font-size: 0.86rem;">
            Inhibitory activity first observed in milk cultures by Rogers &amp; Whittier (1928); isolated and named <em>nisin</em> by Mattick &amp; Hirsch (1947).
          </p>
        </article>

        <!-- Card 2: Classification -->
        <article class="card stat-card reveal reveal-d2" style="padding: 1.25rem 1.35rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg class="soft-breathe" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="6.25" cy="9" r="3.25" stroke="currentColor" stroke-width="1.5" />
                <circle cx="11.75" cy="9" r="3.25" stroke="currentColor" stroke-width="1.5" />
              </svg>
            </div>
            <span class="stat-tag">02 · Class</span>
          </div>
          <div class="stat-value">Class I</div>
          <h2 class="stat-title">Lantibiotic Peptide</h2>
          <p class="stat-desc" style="font-size: 0.86rem;">
            Ribosomally synthesized, post-translationally modified bacteriocin defined by intramolecular lanthionine and β-methyllanthionine rings.
          </p>
        </article>

        <!-- Card 3: Regulatory Approval -->
        <article class="card stat-card reveal reveal-d3" style="padding: 1.25rem 1.35rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2.5L14.25 4.75V8.75C14.25 12 12 14.8 9 15.75C6 14.8 3.75 12 3.75 8.75V4.75L9 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              </svg>
            </div>
            <span class="stat-tag">03 · Regulation</span>
          </div>
          <div class="stat-value">E234 · GRAS</div>
          <h2 class="stat-title">50–80+ Countries</h2>
          <p class="stat-desc" style="font-size: 0.86rem;">
            JECFA evaluated (1969), EU additive <strong>E234</strong>, and affirmed FDA <strong>GRAS</strong> (1988, 21 CFR 184.1538); listed in Codex GSFA.
          </p>
        </article>

        <!-- Card 4: Proteolytic Safety -->
        <article class="card stat-card reveal reveal-d4" style="padding: 1.25rem 1.35rem; gap: 0.7rem;">
          <div class="stat-card-top">
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M5 4.5C7 6.5 11 11.5 13 13.5M13 4.5C11 6.5 7 11.5 5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </div>
            <span class="stat-tag">04 · Digestion</span>
          </div>
          <div class="stat-value">Degraded</div>
          <h2 class="stat-title">GI Protease Cleavage</h2>
          <p class="stat-desc" style="font-size: 0.86rem;">
            Rapidly inactivated in the upper GI tract by <strong>α-chymotrypsin</strong> and <strong>pancreatin</strong>, leaving colonic gut flora intact.
          </p>
        </article>
      </section>

      <div class="reveal reveal-d5" style="display: grid; grid-template-columns: minmax(0, 1fr) 256px; gap: 1.25rem; align-items: stretch;">
        <div class="card" style="padding: 1.15rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem;">
          <div>
            <span class="eyebrow" style="display: block; margin-bottom: 0.25rem;">Why Nisin Stands Apart</span>
            <p style="font-size: 0.94rem; color: var(--ink-secondary); line-height: 1.45;">
              Unlike clinical antibiotics, Nisin is exclusively a food-grade biopreservative—exhibiting no cross-resistance with therapeutic drugs and complete enzymatic digestion upon ingestion.
            </p>
          </div>
          <span class="opener-pill" style="white-space: nowrap;">21 CFR 184.1538</span>
        </div>

        <div class="editorial-image-frame" style="width: 256px; aspect-ratio: 16 / 9; border-radius: 20px; overflow: hidden;">
          <img
            src="assets/images/slide-05-dairy.png"
            alt="Minimalist frosted-glass milk bottle and artisanal cheese wedge"
            class="editorial-image"
            style="width: 100%; height: 100%; object-fit: cover; object-position: center 48%;"
          />
        </div>
      </div>

      <p class="slide-source reveal reveal-d6">
        Sources: Rogers &amp; Whittier (1928) J. Bacteriol.; Mattick &amp; Hirsch (1947) Lancet; Jarvis &amp; Mahoney (1969) J. Dairy Sci.; FDA (1988); EFSA ANS Panel (2017).
      </p>
    </div>
  `,
});
