/* ==========================================================================
   Slide 11: Cellular Assembly Line — Live Animated Cell Cross-Section Stage
   ========================================================================== */

window.registerSlide({
  id: 11,
  act: "Act II — Inside the Cellular Factory",
  title: "Cellular Assembly Line",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.8vh, 1.25rem);">
      <header class="slide-header reveal" style="flex-direction: row; align-items: flex-end; justify-content: space-between; gap: 1.25rem; flex-wrap: wrap;">
        <div>
          <span class="eyebrow">Act II · Biosynthesis &amp; Secretion</span>
          <h1 class="slide-title">Cellular Assembly Line</h1>
          <p class="slide-subtitle">
            How <em>L. lactis</em> sculpts, exports, and activates a lethal pore-former without harming its own cytoplasm.
          </p>
        </div>

        <div class="segmented-control" role="tablist" aria-label="Filter biosynthetic compartment">
          <button type="button" class="segmented-btn is-selected s11-phase-btn" data-phase="all" role="tab" aria-selected="true">All 4 Stages</button>
          <button type="button" class="segmented-btn s11-phase-btn" data-phase="inside" role="tab" aria-selected="false">Inside Cell (01–02)</button>
          <button type="button" class="segmented-btn s11-phase-btn" data-phase="outside" role="tab" aria-selected="false">Export &amp; Out (03–04)</button>
        </div>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.02fr); align-items: stretch; gap: clamp(0.95rem, 1.9vw, 1.4rem);">
        <!-- Left Column: Live Animated Cell-Cross-Section Stage + Safety-Pin Summary -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem;">
          <article class="card no-hover reveal reveal-d1" style="padding: 0.9rem 1rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 0.6rem; background: var(--bg-surface);">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.65rem;">
              <div>
                <span class="stat-tag" style="display: block; margin-bottom: 0.08rem;">Live Biosynthesis Stage</span>
                <h2 id="s11-stage-heading" class="stat-title" style="font-size: 0.98rem;">Step 01 · Precursor Translation</h2>
              </div>
              <button
                id="s11-play-btn"
                type="button"
                class="opener-pill"
                aria-pressed="true"
                style="cursor: pointer; background: #111111; color: #FFFFFF; border-color: #111111; font-weight: 600; white-space: nowrap;"
              >
                Pause Cycle
              </button>
            </div>

            <div style="position: relative; flex: 1; min-height: 256px; border-radius: 14px; overflow: hidden; border: 1px solid var(--border-hairline); background: #FAF8F5;">
              <canvas
                id="s11-cell-canvas"
                style="width: 100%; height: 100%; display: block;"
                aria-label="Animated cell cross-section showing cytoplasm, phospholipid membrane, NisT transporter, and NisP cleavage"
              ></canvas>
            </div>
          </article>

          <article class="card no-hover reveal reveal-d2" style="padding: 0.85rem 1.15rem; background: var(--bg-subtle); display: flex; flex-direction: column; gap: 0.3rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
              <span class="stat-tag" style="color: #111111;">Why the 23-AA Leader Matters</span>
              <span class="opener-pill" style="background: var(--bg-surface); font-weight: 600;">57 AA → 34 AA</span>
            </div>
            <p style="font-size: 0.82rem; color: var(--ink-secondary); line-height: 1.44;">
              Keeping the 23-AA leader attached acts as a molecular <strong>safety pin</strong>: pre-nisin stays inert inside the host until <strong>NisP</strong> snips it outside the membrane.
            </p>
          </article>
        </div>

        <!-- Right Column: 2x2 Interactive Biosynthetic Pipeline Cards -->
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.85rem;">
          <!-- Step 01 -->
          <button type="button" class="card stat-card s11-step-card reveal reveal-d1" data-step="0" data-group="inside" style="padding: 1rem 1.15rem; gap: 0.5rem; text-align: left; cursor: pointer;">
            <div class="stat-card-top">
              <div class="stat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" stroke-width="1.5" />
                  <path d="M6.5 9H11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
              </div>
              <span class="opener-pill">Step 01 · Cytoplasm</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.02rem;">Precursor Synthesis</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              Ribosome translates <strong>57-AA pre-nisin</strong> from <code>nisA</code>—pairing the 34-AA core with its inert 23-AA leader tag.
            </p>
            <div class="matrix-pills">
              <span class="matrix-pill">Ribosome · nisA</span>
            </div>
          </button>

          <!-- Step 02 -->
          <button type="button" class="card stat-card s11-step-card reveal reveal-d2" data-step="1" data-group="inside" style="padding: 1rem 1.15rem; gap: 0.5rem; text-align: left; cursor: pointer;">
            <div class="stat-card-top">
              <div class="stat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3.5 11.5C3.5 7.5 8 7.5 8 11.5M10 11.5C10 7.5 14.5 7.5 14.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                </svg>
              </div>
              <span class="opener-pill">Step 02 · Cytoplasm</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.02rem;">Ring Sculpting</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              <strong>NisB</strong> dehydrates Ser/Thr and <strong>NisC</strong> cyclizes the five protective thioether loops before export.
            </p>
            <div class="matrix-pills">
              <span class="matrix-pill">NisB + NisC</span>
            </div>
          </button>

          <!-- Step 03 -->
          <button type="button" class="card stat-card s11-step-card reveal reveal-d3" data-step="2" data-group="outside" style="padding: 1rem 1.15rem; gap: 0.5rem; text-align: left; cursor: pointer;">
            <div class="stat-card-top">
              <div class="stat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 13.5V4.5M5.5 8L9 4.5L12.5 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
              <span class="opener-pill">Step 03 · Membrane</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.02rem;">ABC Membrane Export</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              <strong>NisT</strong> recognizes the 23-AA leader sequence and pumps the still-inactive pre-nisin across the bilayer.
            </p>
            <div class="matrix-pills">
              <span class="matrix-pill">NisT Transporter</span>
            </div>
          </button>

          <!-- Step 04 -->
          <button type="button" class="card stat-card s11-step-card reveal reveal-d4" data-step="3" data-group="outside" style="padding: 1rem 1.15rem; gap: 0.5rem; text-align: left; cursor: pointer;">
            <div class="stat-card-top">
              <div class="stat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3.5 11H8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  <path d="M10.5 8.5L14.5 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  <path d="M9 4.5V13.5" stroke="#8E8E93" stroke-width="1.2" stroke-dasharray="2 2" />
                </svg>
              </div>
              <span class="opener-pill">Step 04 · Extracellular</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.02rem;">Leader Cleavage</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              Surface protease <strong>NisP</strong> snips the 23-AA safety tag outside the cell—releasing mature, active 34-AA Nisin.
            </p>
            <div class="matrix-pills">
              <span class="matrix-pill">NisP Protease</span>
            </div>
          </button>
        </div>
      </section>

      <p class="slide-source reveal reveal-d5">
        Sources: Lubelski et al. (2008) Cell. Mol. Life Sci.; Koponen et al. (2002) Microbiology (NisBTC biosynthesis &amp; NisP extracellular maturation).
      </p>
    </div>
  `,
  onMount: (container) => {
    const btns = Array.from(container.querySelectorAll(".s11-phase-btn"));
    const cards = Array.from(container.querySelectorAll(".s11-step-card"));
    const headingEl = container.querySelector("#s11-stage-heading");
    const playBtn = container.querySelector("#s11-play-btn");
    const canvas = container.querySelector("#s11-cell-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const HEADINGS = [
      "Step 01 · Precursor Translation (Cytoplasm)",
      "Step 02 · NisB / NisC Ring Sculpting",
      "Step 03 · NisT ABC Membrane Export",
      "Step 04 · NisP Extracellular Activation",
    ];

    let activeStep = 0;
    let activePhase = "all";
    let autoPlay = true;
    let stepStartMs = performance.now();
    let rafId = null;
    let cw = 520;
    let ch = 260;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.round(rect.width * dpr);
      const th = Math.round(rect.height * dpr);
      cw = rect.width;
      ch = rect.height;
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    function syncUI() {
      if (headingEl) headingEl.textContent = HEADINGS[activeStep];
      if (playBtn) {
        playBtn.textContent = autoPlay ? "Pause Cycle" : "Play Cycle";
        playBtn.setAttribute("aria-pressed", String(autoPlay));
        playBtn.style.background = autoPlay ? "#111111" : "#FFFFFF";
        playBtn.style.color = autoPlay ? "#FFFFFF" : "#111111";
      }

      cards.forEach((c, idx) => {
        const groupMatch = activePhase === "all" || c.dataset.group === activePhase;
        const isCurrent = idx === activeStep;
        c.style.opacity = groupMatch ? "1" : "0.38";
        c.style.borderColor = isCurrent ? "#111111" : "var(--border-hairline)";
        c.style.boxShadow = isCurrent ? "0 8px 22px rgba(17, 17, 17, 0.08)" : "var(--shadow-card)";
        c.style.transform = isCurrent ? "translateY(-2px)" : "";
      });

      btns.forEach((b) => {
        const active = b.dataset.phase === activePhase;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-selected", String(active));
      });
    }

    function drawTag(text, x, y, dark = false) {
      ctx.save();
      ctx.font = "600 9.5px 'JetBrains Mono', monospace";
      const padX = 7;
      const w = ctx.measureText(text).width + padX * 2;
      const h = 18;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 9);
      ctx.fillStyle = dark ? "#111111" : "rgba(255, 255, 255, 0.94)";
      ctx.fill();
      ctx.strokeStyle = dark ? "#111111" : "#D8D2C8";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = dark ? "#FFFFFF" : "#57575A";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    }

    function drawPeptide(cx, cy, angle, options = {}) {
      const {
        leaderProgress = 1,
        coreProgress = 1,
        ringsFormed = 5,
        splitGap = 0,
        leaderAlpha = 1,
        glow = 0,
      } = options;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      const coreLen = 58 * coreProgress;
      const leaderLen = 36 * leaderProgress;

      // 23-AA Leader (Stone dashed safety pin)
      if (leaderProgress > 0.05 && leaderAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = leaderAlpha;
        ctx.beginPath();
        ctx.setLineDash([4, 3]);
        ctx.moveTo(-leaderLen - splitGap, 0);
        ctx.lineTo(-splitGap, 0);
        ctx.strokeStyle = "#8E8E93";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.setLineDash([]);

        // Leader N-term cap
        ctx.beginPath();
        ctx.arc(-leaderLen - splitGap, 0, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#DCD6CC";
        ctx.fill();
        ctx.strokeStyle = "#57575A";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      // 34-AA Core (Deep charcoal backbone + 5 sculpted thioether loops)
      if (coreProgress > 0.05) {
        if (glow > 0.01) {
          ctx.save();
          ctx.globalAlpha = glow * 0.25;
          ctx.beginPath();
          ctx.arc(coreLen * 0.5, 0, 26 + glow * 16, 0, Math.PI * 2);
          ctx.strokeStyle = "#1E6F50";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }

        ctx.beginPath();
        ctx.moveTo(splitGap, 0);
        ctx.lineTo(splitGap + coreLen, 0);
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.stroke();

        // 5 Rings A-E along core
        const ringPositions = [0.16, 0.34, 0.54, 0.75, 0.88];
        ringPositions.forEach((frac, idx) => {
          const activeAmt = Math.max(0, Math.min(1, ringsFormed - idx));
          if (activeAmt <= 0.02) return;
          const rx = splitGap + frac * coreLen;
          const h = (idx >= 3 ? 11.5 : 10) * activeAmt;
          ctx.beginPath();
          ctx.ellipse(rx, -h * 0.55, 5.2, h * 0.65, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 1.7;
          ctx.fillStyle = "rgba(250, 248, 245, 0.9)";
          ctx.fill();
          ctx.stroke();
        });

        // C-terminal anchor dot
        ctx.beginPath();
        ctx.arc(splitGap + coreLen, 0, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = "#111111";
        ctx.fill();
      }

      ctx.restore();
    }

    function render(now) {
      const elapsed = (now - stepStartMs) / 1000;
      const stepDur = 3.3;

      if (autoPlay && elapsed >= stepDur) {
        activeStep = (activeStep + 1) % 4;
        stepStartMs = now;
        syncUI();
      }

      const p = Math.min(1, ((now - stepStartMs) / 1000) / stepDur);

      ctx.clearRect(0, 0, cw, ch);

      const memTop = ch * 0.37;
      const memBot = ch * 0.60;
      const memMid = (memTop + memBot) / 2;

      // 1. Compartments background
      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(0, 0, cw, memTop);

      ctx.fillStyle = "#F2EDE4";
      ctx.fillRect(0, memBot, cw, ch - memBot);

      // Subtle membrane slab
      ctx.fillStyle = "rgba(229, 224, 216, 0.42)";
      ctx.fillRect(0, memTop, cw, memBot - memTop);

      // Compartment labels
      ctx.save();
      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#8E8E93";
      ctx.textAlign = "left";
      ctx.fillText("EXTRACELLULAR BROTH", 14, 17);
      ctx.fillText("CYTOPLASM", 14, ch - 11);
      ctx.restore();

      // 2. Phospholipid Bilayer with gap for NisT transporter
      const nistX = cw * 0.50;
      const gapHalf = activeStep === 2 ? 22 + Math.sin(p * Math.PI) * 9 : 21;
      const stepW = 14;
      for (let x = 12; x < cw - 10; x += stepW) {
        if (Math.abs(x - nistX) < gapHalf + 8) continue;
        // Tails
        ctx.beginPath();
        ctx.moveTo(x - 2, memTop + 5);
        ctx.lineTo(x - 2, memMid - 2);
        ctx.moveTo(x + 2, memTop + 5);
        ctx.lineTo(x + 2, memMid - 2);
        ctx.moveTo(x - 2, memBot - 5);
        ctx.lineTo(x - 2, memMid + 2);
        ctx.moveTo(x + 2, memBot - 5);
        ctx.lineTo(x + 2, memMid + 2);
        ctx.strokeStyle = "#CFC8BC";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Outer & inner heads
        ctx.fillStyle = "#FAF8F5";
        ctx.strokeStyle = "#8E8E93";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(x, memTop + 3, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, memBot - 3, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // 3. Membrane Machinery: NisT ABC Transporter + NisP Surface Protease
      const doorShift = activeStep === 2 ? Math.sin(p * Math.PI) * 9 : 0;
      const nistLit = activeStep === 2;
      ctx.save();
      ctx.fillStyle = nistLit ? "#111111" : "#DCD6CC";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.4;
      // Left NisT subunit
      ctx.beginPath();
      ctx.roundRect(nistX - 24 - doorShift, memTop - 5, 16, memBot - memTop + 10, 6);
      ctx.fill();
      ctx.stroke();
      // Right NisT subunit
      ctx.beginPath();
      ctx.roundRect(nistX + 8 + doorShift, memTop - 5, 16, memBot - memTop + 10, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawTag("NisT", nistX, memBot + 15, nistLit);

      // NisP surface protease docked at outer leaflet right of NisT
      const nispX = cw * 0.73;
      const nispY = memTop - 4;
      const nispLit = activeStep === 3;
      const snipAngle = nispLit ? Math.abs(Math.sin(p * Math.PI * 2)) * 0.35 : 0.25;
      ctx.save();
      ctx.translate(nispX, nispY);
      ctx.fillStyle = nispLit ? "#111111" : "#E5E0D8";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.4;
      // Stalk
      ctx.fillRect(-4, 0, 8, 12);
      // Protease jaws
      ctx.beginPath();
      ctx.arc(0, -10, 14, snipAngle, Math.PI * 2 - snipAngle);
      ctx.lineTo(0, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawTag("NisP", nispX, memTop + 18, nispLit);

      // 4. Step-Specific Cytoplasmic Enzymes & Active Peptide Animation
      if (activeStep === 0) {
        // STEP 01: Ribosome translating 57-AA chain in cytoplasm
        const ribX = cw * 0.27;
        const ribY = ch * 0.78;

        // mRNA strand
        ctx.beginPath();
        ctx.moveTo(ribX - 65, ribY + 6);
        ctx.lineTo(ribX + 75, ribY + 6);
        ctx.strokeStyle = "#8E8E93";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Nascent pre-nisin extruding linearly
        const grow = Math.min(1, p * 1.25);
        drawPeptide(ribX + 18, ribY - 22 - grow * 8, -0.35, {
          leaderProgress: Math.min(1, grow * 1.4),
          coreProgress: Math.max(0, (grow - 0.25) / 0.75),
          ringsFormed: 0,
        });

        // Ribosome 30S/50S clamp
        ctx.fillStyle = "#111111";
        ctx.beginPath();
        ctx.ellipse(ribX, ribY - 4, 22, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#57575A";
        ctx.beginPath();
        ctx.ellipse(ribX, ribY + 11, 16, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        drawTag("Ribosome · nisA", ribX, ribY + 30, true);
        drawTag("23-AA Leader + 34-AA Core", cw * 0.56, ch * 0.67, false);
      } else if (activeStep === 1) {
        // STEP 02: NisB + NisC sculpting 5 thioether rings
        const workX = cw * 0.44;
        const workY = ch * 0.76;
        const ringProg = Math.min(5, p * 6.2);

        // NisB + NisC enzyme scaffold halo
        ctx.save();
        ctx.fillStyle = "rgba(17, 17, 17, 0.08)";
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(workX - 18, workY + 10, 26, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(workX + 26, workY + 10, 26, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawPeptide(workX - 8, workY - 12, 0, {
          leaderProgress: 1,
          coreProgress: 1,
          ringsFormed: ringProg,
        });

        drawTag("NisB", workX - 24, workY + 33, true);
        drawTag("NisC", workX + 30, workY + 33, true);
        drawTag("5 Thioether Rings Formed", workX + 12, workY - 38, false);
      } else if (activeStep === 2) {
        // STEP 03: NisT exports intact 57-AA pre-nisin upward through membrane
        const travel = p;
        const py = ch * 0.74 - travel * (ch * 0.52);
        drawPeptide(nistX, py, -Math.PI / 2, {
          leaderProgress: 1,
          coreProgress: 1,
          ringsFormed: 5,
        });

        // Subtle upward transport arrows
        ctx.save();
        ctx.strokeStyle = "#1E6F50";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(nistX - 36, memMid + 16);
        ctx.lineTo(nistX - 36, memMid - 16);
        ctx.lineTo(nistX - 40, memMid - 11);
        ctx.moveTo(nistX - 36, memMid - 16);
        ctx.lineTo(nistX - 32, memMid - 11);
        ctx.stroke();
        ctx.restore();

        drawTag("Leader Guides Export", nistX, ch * 0.14, true);
      } else {
        // STEP 04: NisP snips leader -> mature 34-AA Nisin floats free
        const cleaveMoment = 0.35;
        const isCut = p >= cleaveMoment;
        const post = isCut ? (p - cleaveMoment) / (1 - cleaveMoment) : 0;

        const baseX = nispX - 28;
        const baseY = memTop - 22;

        drawPeptide(baseX + post * 20, baseY - post * 38, -0.25 * (1 - post), {
          leaderProgress: 1,
          coreProgress: 1,
          ringsFormed: 5,
          splitGap: isCut ? 12 + post * 22 : 0,
          leaderAlpha: isCut ? Math.max(0.15, 1 - post * 0.9) : 1,
          glow: isCut ? Math.sin(post * Math.PI) : 0,
        });

        drawTag(
          isCut ? "Active 34-AA Nisin Released!" : "NisP Cleaving 23-AA Safety Pin",
          cw * 0.42,
          ch * 0.14,
          isCut
        );
      }

      rafId = requestAnimationFrame(render);
    }

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        activeStep = idx;
        autoPlay = false;
        stepStartMs = performance.now();
        syncUI();
      });
    });

    btns.forEach((b) => {
      b.addEventListener("click", () => {
        activePhase = b.dataset.phase;
        if (activePhase === "inside" && activeStep > 1) {
          activeStep = 0;
          stepStartMs = performance.now();
        } else if (activePhase === "outside" && activeStep < 2) {
          activeStep = 2;
          stepStartMs = performance.now();
        }
        syncUI();
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        autoPlay = !autoPlay;
        stepStartMs = performance.now();
        syncUI();
      });
    }

    syncUI();
    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  },
});
