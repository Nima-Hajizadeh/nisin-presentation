/* ==========================================================================
   Slide 08: Dual Mode of Action (Complete Animated Dock & Pore Stage)
   ========================================================================== */

window.registerSlide({
  id: 8,
  act: "Act I — The Problem & The Molecule",
  title: "Dual Mode of Action",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.95rem, 2vh, 1.4rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.25rem; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 300px;">
          <span class="eyebrow">Act I · Mechanism of Killing</span>
          <h1 class="slide-title">Dual Mode of Action</h1>
          <p class="slide-subtitle">
            Why Nisin kills Gram-positive bacteria at nanomolar potency—halting wall synthesis first, then punching lethal transmembrane pores.
          </p>
        </div>

        <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
          <div class="segmented-control" role="tablist" aria-label="Dual mode of action steps">
            <button id="s8-btn-1" class="segmented-btn is-selected" type="button" role="tab" aria-selected="true">
              Step 1 · Dock &amp; Block
            </button>
            <button id="s8-btn-2" class="segmented-btn" type="button" role="tab" aria-selected="false">
              Step 2 · Punch &amp; Drain
            </button>
          </div>
          <button id="s8-autoplay-btn" type="button" class="opener-pill" aria-pressed="false" style="cursor: pointer; background: var(--bg-surface); border-color: var(--border-hairline); padding: 0.42rem 0.85rem; transition: all 180ms ease;">
            Auto-Play
          </button>
        </div>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 1.38fr) minmax(0, 0.62fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: High-Clarity Animated Mechanism Stage -->
        <article class="card no-hover reveal reveal-d1" style="padding: 1.15rem 1.35rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <span id="s8-stage-badge" class="stat-tag" style="color: #111111; font-weight: 600;">PHASE 01 · CELL WALL SYNTHESIS ARRESTED</span>
            <span id="s8-potency-pill" class="opener-pill" style="font-weight: 600;">Lipid II Target Lock</span>
          </div>

          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 16px; padding: 0.65rem 0.75rem; position: relative; overflow: hidden;">
            <svg id="s8-mech-svg" viewBox="0 0 640 305" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated mechanism showing Step 1 Lipid II docking and Step 2 8-to-4 transmembrane pore with ATP and K+ efflux">
              <!-- Zone Labels on Left Edge -->
              <text x="14" y="28" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">EXTRACELLULAR</text>
              <text x="14" y="61" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">PEPTIDOGLYCAN</text>
              <text x="14" y="164" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">BILAYER</text>
              <text x="14" y="278" fill="#8E8E93" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">CYTOPLASM</text>

              <!-- Porous Peptidoglycan Lattice -->
              <rect x="112" y="45" width="510" height="24" rx="6" fill="#FFFFFF" stroke="#C9C3B8" stroke-width="1.2" stroke-dasharray="5 4" />
              <line x1="126" y1="57" x2="608" y2="57" stroke="#E5E0D8" stroke-width="1.2" stroke-dasharray="3 6" />

              <!-- Membrane Bilayer Backdrop (left & right leaflets) -->
              <g id="s8-bilayer-static">
                <!-- Left leaflet lipids -->
                <g stroke="#C9C3B8" stroke-width="1.4">
                  <line x1="132" y1="122" x2="132" y2="196" /><line x1="158" y1="122" x2="158" y2="196" />
                  <line x1="184" y1="122" x2="184" y2="196" /><line x1="210" y1="122" x2="210" y2="196" />
                  <line x1="236" y1="122" x2="236" y2="196" /><line x1="262" y1="122" x2="262" y2="196" />
                  <line x1="472" y1="122" x2="472" y2="196" /><line x1="498" y1="122" x2="498" y2="196" />
                  <line x1="524" y1="122" x2="524" y2="196" /><line x1="550" y1="122" x2="550" y2="196" />
                  <line x1="576" y1="122" x2="576" y2="196" /><line x1="602" y1="122" x2="602" y2="196" />
                </g>
                <!-- Headgroups -->
                <g fill="#FFFFFF" stroke="#8E8E93" stroke-width="1.2">
                  <circle cx="132" cy="118" r="8" /><circle cx="158" cy="118" r="8" /><circle cx="184" cy="118" r="8" />
                  <circle cx="210" cy="118" r="8" /><circle cx="236" cy="118" r="8" /><circle cx="262" cy="118" r="8" />
                  <circle cx="472" cy="118" r="8" /><circle cx="498" cy="118" r="8" /><circle cx="524" cy="118" r="8" />
                  <circle cx="550" cy="118" r="8" /><circle cx="576" cy="118" r="8" /><circle cx="602" cy="118" r="8" />
                </g>
                <g fill="#F2EFE9" stroke="#AEA69B" stroke-width="1.2">
                  <circle cx="132" cy="202" r="8" /><circle cx="158" cy="202" r="8" /><circle cx="184" cy="202" r="8" />
                  <circle cx="210" cy="202" r="8" /><circle cx="236" cy="202" r="8" /><circle cx="262" cy="202" r="8" />
                  <circle cx="472" cy="202" r="8" /><circle cx="498" cy="202" r="8" /><circle cx="524" cy="202" r="8" />
                  <circle cx="550" cy="202" r="8" /><circle cx="576" cy="202" r="8" /><circle cx="602" cy="202" r="8" />
                </g>
              </g>

              <!-- STEP 1 LAYER: Dock & Block Cell Wall Synthesis -->
              <g id="s8-layer-step1">
                <!-- Intact Center Bilayer -->
                <g stroke="#C9C3B8" stroke-width="1.4">
                  <line x1="288" y1="122" x2="288" y2="196" /><line x1="314" y1="122" x2="314" y2="196" />
                  <line x1="340" y1="122" x2="340" y2="196" /><line x1="394" y1="122" x2="394" y2="196" />
                  <line x1="420" y1="122" x2="420" y2="196" /><line x1="446" y1="122" x2="446" y2="196" />
                </g>
                <g fill="#FFFFFF" stroke="#8E8E93" stroke-width="1.2">
                  <circle cx="288" cy="118" r="8" /><circle cx="314" cy="118" r="8" /><circle cx="340" cy="118" r="8" />
                  <circle cx="394" cy="118" r="8" /><circle cx="420" cy="118" r="8" /><circle cx="446" cy="118" r="8" />
                </g>
                <g fill="#F2EFE9" stroke="#AEA69B" stroke-width="1.2">
                  <circle cx="288" cy="202" r="8" /><circle cx="314" cy="202" r="8" /><circle cx="340" cy="202" r="8" />
                  <circle cx="394" cy="202" r="8" /><circle cx="420" cy="202" r="8" /><circle cx="446" cy="202" r="8" />
                </g>

                <!-- Central Target Lipid II Carrier anchored in membrane -->
                <path d="M367 118 V196" stroke="#111111" stroke-width="2.2" />
                <circle cx="367" cy="115" r="10.5" fill="#111111" />
                <text x="367" y="118.5" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="700">L2</text>
                <text x="367" y="226" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="600">Lipid II Anchor</text>

                <!-- Animated Approaching / Locking Nisin (driven cleanly via RAF for unmistakable dock pulse) -->
                <g id="s8-docking-nisin">
                  <!-- Rings A/B pyrophosphate clamp + C-tail -->
                  <path d="M342 96 C342 114, 392 114, 392 96" stroke="#111111" stroke-width="3.2" stroke-linecap="round" fill="none" />
                  <path d="M392 96 Q418 92, 434 102" stroke="#57575A" stroke-width="2.8" stroke-linecap="round" fill="none" />
                  <circle cx="352" cy="96" r="5" fill="#111111" />
                  <circle cx="382" cy="96" r="5" fill="#111111" />
                  <text x="367" y="84" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700">Nisin Rings A–B</text>
                </g>
                <circle id="s8-lock-pulse" cx="367" cy="112" r="16" stroke="#1E6F50" stroke-width="1.8" fill="none" opacity="0.6" />

                <!-- Blocked Cell Wall Synthesis Callout -->
                <rect x="448" y="22" width="174" height="24" rx="12" fill="#111111" />
                <text x="535" y="37" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">✕ WALL SYNTHESIS BLOCKED</text>

                <!-- Cytoplasmic Potential Intact -->
                <rect x="242" y="250" width="250" height="32" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1.2" />
                <text x="367" y="270" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="8.5">Lipid II sequestered → peptidoglycan halted</text>
              </g>

              <!-- STEP 2 LAYER: Transmembrane 8:4 Pore & Ion/ATP Efflux -->
              <g id="s8-layer-step2" style="display: none;">
                <!-- Open Aqueous Pore Channel (x=316..418) -->
                <rect x="328" y="108" width="78" height="106" rx="10" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="1" />

                <!-- Left & Right Inserted Nisin + Lipid II Pore Staves (Cross-section of 8 Nisin : 4 Lipid II barrel) -->
                <rect x="294" y="100" width="14" height="120" rx="7" fill="#111111" />
                <rect x="312" y="105" width="12" height="110" rx="6" fill="#57575A" />
                <circle cx="318" cy="108" r="6" fill="#111111" stroke="#FAF8F5" stroke-width="1.2" />

                <rect x="410" y="105" width="12" height="110" rx="6" fill="#57575A" />
                <circle cx="416" cy="108" r="6" fill="#111111" stroke="#FAF8F5" stroke-width="1.2" />
                <rect x="426" y="100" width="14" height="120" rx="7" fill="#111111" />

                <!-- Pore Diameter Dimension Line -->
                <line x1="334" y1="160" x2="400" y2="160" stroke="#111111" stroke-width="1.2" stroke-dasharray="3 2" />
                <text x="367" y="153" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="700">~2.5 nm Pore</text>

                <!-- Continuous Cytoplasmic ATP & K+ Efflux Particles animated upward via RAF -->
                <g id="s8-efflux-stream">
                  <g class="s8-ion" data-idx="0">
                    <circle cx="352" cy="220" r="9.5" fill="#111111" />
                    <text x="352" y="223" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700">ATP</text>
                  </g>
                  <g class="s8-ion" data-idx="1">
                    <circle cx="382" cy="180" r="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
                    <text x="382" y="183" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">K⁺</text>
                  </g>
                  <g class="s8-ion" data-idx="2">
                    <circle cx="356" cy="140" r="9.5" fill="#111111" />
                    <text x="356" y="143" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="7" font-weight="700">ATP</text>
                  </g>
                  <g class="s8-ion" data-idx="3">
                    <circle cx="378" cy="100" r="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.5" />
                    <text x="378" y="103" text-anchor="middle" fill="#111111" font-family="'JetBrains Mono', monospace" font-size="7.5" font-weight="700">K⁺</text>
                  </g>
                </g>

                <!-- Efflux Label Top -->
                <rect x="444" y="22" width="178" height="24" rx="12" fill="#B91C1C" />
                <text x="533" y="37" text-anchor="middle" fill="#FFFFFF" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600">↑ RAPID ATP &amp; K⁺ EFFLUX</text>

                <!-- PMF Collapse Bar -->
                <rect x="206" y="248" width="322" height="36" rx="10" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.2" />
                <text x="367" y="264" text-anchor="middle" fill="#B91C1C" font-family="'JetBrains Mono', monospace" font-size="8.2" font-weight="700">PMF COLLAPSE (−160 mV → 0 mV)</text>
                <text x="367" y="277" text-anchor="middle" fill="#57575A" font-family="'JetBrains Mono', monospace" font-size="7.6">8 Nisin + 4 Lipid II barrel → Rapid Cell Death</text>
              </g>
            </svg>
          </div>
        </article>

        <!-- Right Column: Matte Porcelain Render + Step Explanation -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.9rem;">
          <div class="editorial-image-frame reveal reveal-d2" style="width: 100%; aspect-ratio: 16 / 9; border-radius: 18px; overflow: hidden;">
            <img
              src="assets/images/slide-08-membrane.png"
              alt="Matte porcelain 3D architectural rendering of a lipid bilayer membrane with a central transmembrane pore"
              class="editorial-image"
              style="width: 100%; height: 100%; object-fit: cover; object-position: center;"
            />
          </div>

          <article id="s8-copy-card" class="card reveal reveal-d3" style="padding: 1.15rem 1.3rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.3rem;">
                <span id="s8-copy-tag" class="stat-tag" style="white-space: nowrap;">Step 01 · Growth Arrest</span>
                <span class="opener-pill" style="white-space: nowrap;">nM Potency</span>
              </div>
              <h2 id="s8-copy-title" class="stat-title" style="font-size: 1.06rem; margin-bottom: 0.3rem;">Dock &amp; Block Peptidoglycan</h2>
              <p id="s8-copy-desc" class="stat-desc" style="font-size: 0.85rem; line-height: 1.48;">
                Nisin&apos;s N-terminal rings lock around Lipid II&apos;s pyrophosphate head at the membrane surface, freezing new cell-wall synthesis.
              </p>
            </div>

            <div style="background: var(--bg-subtle); border-radius: 10px; padding: 0.6rem 0.8rem; display: flex; align-items: center; justify-content: space-between; gap: 0.45rem;">
              <span class="meta-label" style="font-size: 0.62rem; white-space: nowrap;">Pore Ratio</span>
              <span style="font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; color: #111111; white-space: nowrap;">8 Nisin : 4 Lipid II (~2.5 nm)</span>
            </div>
          </article>
        </div>
      </section>

      <p class="slide-source reveal reveal-d4">
        Sources: Breukink et al. (1999) Science; Hasper et al. (2004) Biochemistry.
      </p>
    </div>
  `,
  onMount: (container) => {
    const btn1 = container.querySelector("#s8-btn-1");
    const btn2 = container.querySelector("#s8-btn-2");
    const autoBtn = container.querySelector("#s8-autoplay-btn");
    const layer1 = container.querySelector("#s8-layer-step1");
    const layer2 = container.querySelector("#s8-layer-step2");
    const dockGroup = container.querySelector("#s8-docking-nisin");
    const lockPulse = container.querySelector("#s8-lock-pulse");
    const ionNodes = Array.from(container.querySelectorAll(".s8-ion"));

    const stageBadge = container.querySelector("#s8-stage-badge");
    const potencyPill = container.querySelector("#s8-potency-pill");
    const copyTag = container.querySelector("#s8-copy-tag");
    const copyTitle = container.querySelector("#s8-copy-title");
    const copyDesc = container.querySelector("#s8-copy-desc");

    let activeStep = 1;
    let autoPlay = false;
    let autoTimerId = null;
    let rafId = null;
    const startMs = performance.now();

    function applyStep(step) {
      activeStep = step;
      const isStep1 = step === 1;
      btn1?.classList.toggle("is-selected", isStep1);
      btn2?.classList.toggle("is-selected", !isStep1);
      btn1?.setAttribute("aria-selected", String(isStep1));
      btn2?.setAttribute("aria-selected", String(!isStep1));

      if (layer1) layer1.style.display = isStep1 ? "inline" : "none";
      if (layer2) layer2.style.display = isStep1 ? "none" : "inline";

      if (isStep1) {
        if (stageBadge) stageBadge.textContent = "PHASE 01 · CELL WALL SYNTHESIS ARRESTED";
        if (potencyPill) potencyPill.textContent = "Lipid II Target Lock";
        if (copyTag) copyTag.textContent = "Step 01 · Growth Arrest";
        if (copyTitle) copyTitle.textContent = "Dock & Block Peptidoglycan";
        if (copyDesc) {
          copyDesc.textContent =
            "Nisin's N-terminal rings lock around Lipid II's pyrophosphate head at the membrane surface, freezing new cell-wall synthesis.";
        }
      } else {
        if (stageBadge) stageBadge.textContent = "PHASE 02 · TRANSMEMBRANE PORE & EFFLUX";
        if (potencyPill) potencyPill.textContent = "Rapid Bactericidal Kill";
        if (copyTag) copyTag.textContent = "Step 02 · Pore Formation";
        if (copyTitle) copyTitle.textContent = "Punch & Drain ATP / K⁺";
        if (copyDesc) {
          copyDesc.textContent =
            "The flexible hinge bends to insert the cationic tail into an 8 Nisin : 4 Lipid II barrel—draining ATP and K⁺ and collapsing membrane potential.";
        }
      }
    }

    function stopAuto() {
      autoPlay = false;
      if (autoTimerId) {
        clearInterval(autoTimerId);
        autoTimerId = null;
      }
      if (autoBtn) {
        autoBtn.setAttribute("aria-pressed", "false");
        autoBtn.style.background = "var(--bg-surface)";
        autoBtn.style.color = "var(--ink-secondary)";
        autoBtn.style.borderColor = "var(--border-hairline)";
      }
    }

    function toggleAuto() {
      if (autoPlay) {
        stopAuto();
      } else {
        autoPlay = true;
        if (autoBtn) {
          autoBtn.setAttribute("aria-pressed", "true");
          autoBtn.style.background = "#111111";
          autoBtn.style.color = "#FFFFFF";
          autoBtn.style.borderColor = "#111111";
        }
        autoTimerId = window.setInterval(() => {
          applyStep(activeStep === 1 ? 2 : 1);
        }, 4200);
      }
    }

    function animateFrame(now) {
      const t = (now - startMs) / 1000;
      if (activeStep === 1) {
        // Gentle approach-and-lock cycle
        const phase = t % 2.4;
        const approach = phase < 0.9 ? Math.pow(1 - phase / 0.9, 2) * -22 : 0;
        if (dockGroup) dockGroup.setAttribute("transform", `translate(0, ${approach.toFixed(1)})`);
        if (lockPulse) {
          const pulseT = phase >= 0.9 ? (phase - 0.9) / 1.5 : 0;
          lockPulse.setAttribute("r", (13 + pulseT * 18).toFixed(1));
          lockPulse.setAttribute("opacity", phase >= 0.9 ? (0.8 * (1 - pulseT)).toFixed(2) : "0");
        }
      } else {
        // Continuous ATP / K+ upward efflux rushing from y=225 up to y=32
        ionNodes.forEach((node, idx) => {
          const cycle = (t * 0.55 + idx * 0.25) % 1;
          const dx = Math.sin(t * 4 + idx * 1.7) * 5;
          const baseY = [220, 180, 140, 100][idx];
          // Shift each ion relative to its nominal baseline position so cycle spans y=232 -> y=36 cleanly
          const yTarget = 232 - cycle * 196;
          const shiftY = yTarget - baseY;
          const op = cycle < 0.12 ? cycle / 0.12 : cycle > 0.85 ? (1 - cycle) / 0.15 : 1;
          node.setAttribute("transform", `translate(${dx.toFixed(1)}, ${shiftY.toFixed(1)})`);
          node.setAttribute("opacity", op.toFixed(2));
        });
      }
      rafId = requestAnimationFrame(animateFrame);
    }

    const onBtn1 = () => {
      stopAuto();
      applyStep(1);
    };
    const onBtn2 = () => {
      stopAuto();
      applyStep(2);
    };

    btn1?.addEventListener("click", onBtn1);
    btn2?.addEventListener("click", onBtn2);
    autoBtn?.addEventListener("click", toggleAuto);

    applyStep(1);
    rafId = requestAnimationFrame(animateFrame);

    return () => {
      stopAuto();
      if (rafId) cancelAnimationFrame(rafId);
      btn1?.removeEventListener("click", onBtn1);
      btn2?.removeEventListener("click", onBtn2);
      autoBtn?.removeEventListener("click", toggleAuto);
    };
  },
});
