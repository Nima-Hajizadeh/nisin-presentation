/* ==========================================================================
   Slide 12: Quorum Sensing & Self-Immunity (Richer Conceptual Animations)
   ========================================================================== */

window.registerSlide({
  id: 12,
  act: "Act II — Inside the Cellular Factory",
  title: "Quorum Sensing & Self-Immunity",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.95rem, 2vh, 1.4rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act II · Regulation &amp; Survival</span>
        <h1 class="slide-title">Quorum Sensing &amp; Self-Immunity</h1>
        <p class="slide-subtitle">
          How <em>L. lactis</em> coordinates mass production at high cell density while actively defending its membrane against secreted Nisin.
        </p>
      </header>

      <section class="grid-2" style="gap: clamp(1rem, 2vw, 1.5rem); align-items: stretch;" aria-label="Auto-induction and dual self-immunity mechanisms">
        <!-- Left Card: Auto-Induction (NisK -> NisR -> Operon Amplification) -->
        <article class="card split-card reveal-left reveal-d1" style="padding: 1.25rem 1.45rem; gap: 0.85rem;">
          <div class="split-card-header" style="padding-bottom: 0.65rem;">
            <div>
              <span class="stat-tag">01 · Quorum Sensing</span>
              <h2 class="split-card-title">Auto-Induction ("Volume Knob")</h2>
            </div>
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="3" stroke="currentColor" stroke-width="1.5" />
                <path d="M4.5 4.5A6.4 6.4 0 0 1 13.5 4.5M4.5 13.5A6.4 6.4 0 0 0 13.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </div>
          </div>

          <!-- Rich Continuous Animated Quorum Sensing Stage -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.65rem 0.8rem;">
            <svg viewBox="0 0 440 138" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated quorum sensing: external Nisin docks on membrane sensor NisK, phosphorylates NisR, and amplifies PnisA transcription">
              <!-- Membrane Horizontal Band -->
              <rect x="14" y="48" width="412" height="20" rx="5" fill="#F2EFE9" stroke="#C9C3B8" stroke-width="1" />
              <text x="26" y="61" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.2">MEMBRANE</text>

              <!-- Incoming External Nisin Pheromones -->
              <g id="s12-qs-ligand">
                <circle cx="136" cy="18" r="6" fill="#111111" />
                <text x="150" y="21" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">Nisin</text>
              </g>
              <circle class="anim-qs-wave" cx="136" cy="40" r="14" stroke="#111111" stroke-width="1.1" />

              <!-- Transmembrane Sensor NisK -->
              <rect x="108" y="38" width="56" height="42" rx="9" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
              <text x="136" y="62.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700">NisK</text>

              <!-- Phosphotransfer Path (~P) to NisR -->
              <path d="M164 64 H222" stroke="#111111" stroke-width="1.4" stroke-dasharray="3 3" />
              <g id="s12-phosphate-dot">
                <circle cx="192" cy="64" r="7" fill="#111111" />
                <text x="192" y="67" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">P</text>
              </g>

              <!-- Regulator NisR~P -->
              <rect x="224" y="46" width="84" height="36" rx="9" fill="#111111" />
              <text x="266" y="68" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600">NisR ~ P</text>

              <!-- Positive Feedback Amplification Arrow down to DNA Promoter -->
              <path class="anim-pipe-march" d="M266 82 V108 H332" stroke="#1E6F50" stroke-width="1.8" />
              <rect x="334" y="94" width="88" height="28" rx="8" fill="#FFFFFF" stroke="#1E6F50" stroke-width="1.5" />
              <text x="378" y="111.5" text-anchor="middle" fill="#1E6F50" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700">PnisA ↑↑</text>

              <!-- Loop Return Label -->
              <text x="26" y="112" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8">Positive Feedback Loop → Higher Output</text>
            </svg>
          </div>

          <ul class="editorial-list" style="gap: 0.7rem;">
            <li>
              <span class="editorial-list-head">Nisin Signals Itself</span>
              <span class="editorial-list-body">
                Secreted Nisin acts as a quorum-sensing pheromone—once broth concentration crosses a threshold, production accelerates autocatalytically.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">NisK → NisR Relay Switch</span>
              <span class="editorial-list-body">
                Histidine kinase <strong>NisK</strong> binds external Nisin and transfers phosphate (<strong>~P</strong>) to <strong>NisR</strong>, super-activating <code>PnisA</code> and <code>PnisF</code>.
              </span>
            </li>
          </ul>
        </article>

        <!-- Right Card: Dual Self-Immunity (NisI Intercept + NisFEG Efflux) -->
        <article class="card split-card reveal-right reveal-d2" style="padding: 1.25rem 1.45rem; gap: 0.85rem;">
          <div class="split-card-header" style="padding-bottom: 0.65rem;">
            <div>
              <span class="stat-tag">02 · Self-Defense</span>
              <h2 class="split-card-title">Dual Self-Immunity ("Shield + Pump")</h2>
            </div>
            <div class="stat-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2.25L14.25 4.5V8.625C14.25 12.15 12.01 15.14 9 16.125C5.99 15.14 3.75 12.15 3.75 8.625V4.5L9 2.25Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              </svg>
            </div>
          </div>

          <!-- Rich Continuous Animated Self-Immunity Stage -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 14px; padding: 0.65rem 0.8rem;">
            <svg viewBox="0 0 440 138" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated self-immunity: NisI intercepts Nisin at the surface while NisFEG ABC transporter expels penetrating Nisin back outside">
              <!-- Membrane Band -->
              <rect x="14" y="64" width="412" height="32" rx="6" fill="#F2EFE9" stroke="#C9C3B8" stroke-width="1" />
              <text x="26" y="83" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="7.2">BILAYER</text>

              <!-- Mechanism A: NisI Surface Interceptor -->
              <rect x="74" y="44" width="96" height="28" rx="14" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" />
              <text x="122" y="61.5" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700">NisI Shield</text>
              <!-- Animated incoming Nisin intercepted above NisI -->
              <g id="s12-nisi-target">
                <circle cx="122" cy="24" r="5.5" fill="#57575A" />
                <path d="M122 30 V40" stroke="#57575A" stroke-width="1.3" stroke-dasharray="2 2" />
              </g>
              <text x="122" y="118" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.8">1. Traps Surface Nisin</text>

              <!-- Mechanism B: NisFEG ATP-Driven ABC Efflux Pump -->
              <rect x="266" y="48" width="110" height="52" rx="10" fill="#111111" />
              <text x="321" y="72" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700">NisFEG</text>
              <text x="321" y="86" text-anchor="middle" fill="#D4D0C8" font-family="'JetBrains Mono', monospace" font-size="7.5">ABC Pump</text>
              <text x="321" y="118" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.8" font-weight="600">2. Expels Out + ATP</text>

              <!-- Animated Expelled Nisin Molecule shooting upward out of pump -->
              <g id="s12-pump-eject">
                <circle cx="321" cy="30" r="6" fill="#111111" />
                <path d="M321 44 V36" stroke="#1E6F50" stroke-width="1.8" stroke-linecap="round" />
                <polyline points="317,39 321,34 325,39" stroke="#1E6F50" stroke-width="1.5" fill="none" />
              </g>
            </svg>
          </div>

          <ul class="editorial-list" style="gap: 0.7rem;">
            <li>
              <span class="editorial-list-head">NisI ("Surface Bodyguard")</span>
              <span class="editorial-list-body">
                Membrane-anchored lipoprotein that physically binds free Nisin at the surface before it can dock onto the host&apos;s own Lipid II.
              </span>
            </li>
            <li>
              <span class="editorial-list-head">NisFEG ("Membrane Bouncer")</span>
              <span class="editorial-list-body">
                ATP-powered ABC transporter that actively grabs membrane-inserted Nisin and expels it back into the fermentation broth.
              </span>
            </li>
          </ul>
        </article>
      </section>

      <!-- High-Impact Process Bridge Callout -->
      <div class="card reveal reveal-d3" style="padding: 1rem 1.45rem; border-color: #111111; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem;">
        <div>
          <span class="eyebrow" style="display: block; margin-bottom: 0.2rem; color: #B45309;">Engineering Bridge · Finite Immunity Ceiling</span>
          <p style="font-size: 0.92rem; color: var(--ink-primary); font-weight: 500; line-height: 1.42;">
            Once broth Nisin saturates NisI/NisFEG capacity, excess Nisin turns on its own producer—triggering <strong>Product Inhibition</strong> and setting our Act III scale-up challenge.
          </p>
        </div>
        <span class="opener-pill" style="white-space: nowrap; background: #111111; color: #FFFFFF; border-color: #111111;">Act III Next →</span>
      </div>

      <p class="slide-source reveal reveal-d4">
        Sources: Kuipers et al. (1995) J. Biol. Chem. (NisRK quorum sensing); Stein et al. (2003) J. Biol. Chem. (NisI &amp; NisFEG immunity).
      </p>
    </div>
  `,
  onMount: (container) => {
    const ligand = container.querySelector("#s12-qs-ligand");
    const phos = container.querySelector("#s12-phosphate-dot");
    const nisiDot = container.querySelector("#s12-nisi-target");
    const pumpEject = container.querySelector("#s12-pump-eject");

    let rafId = null;
    const startMs = performance.now();

    function frame(now) {
      const t = (now - startMs) / 1000;

      // 1. Nisin approaching NisK gently without overlapping box edge
      if (ligand) {
        const y = Math.sin(t * 2.2) * 4;
        ligand.setAttribute("transform", `translate(0, ${y.toFixed(1)})`);
      }
      // 2. ~P signal traveling from NisK (164) to NisR (222)
      if (phos) {
        const c = (t * 0.75) % 1;
        const dx = -28 + c * 56;
        const op = c < 0.15 ? c / 0.15 : c > 0.85 ? (1 - c) / 0.15 : 1;
        phos.setAttribute("transform", `translate(${dx.toFixed(1)}, 0)`);
        phos.setAttribute("opacity", op.toFixed(2));
      }
      // 3. Nisin bouncing/captured on NisI shield
      if (nisiDot) {
        const dip = Math.abs(Math.sin(t * 2.1)) * 7;
        nisiDot.setAttribute("transform", `translate(0, ${dip.toFixed(1)})`);
      }
      // 4. Nisin ejected upward out of NisFEG pump
      if (pumpEject) {
        const c = (t * 0.65) % 1;
        const dy = 14 - c * 28;
        const op = c < 0.15 ? c / 0.15 : c > 0.8 ? (1 - c) / 0.2 : 1;
        pumpEject.setAttribute("transform", `translate(0, ${dy.toFixed(1)})`);
        pumpEject.setAttribute("opacity", op.toFixed(2));
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  },
});
