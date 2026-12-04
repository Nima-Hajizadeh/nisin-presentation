/* ==========================================================================
   Slide 19: Global Strategy 2 — Immobilized-Cell Continuous Reactors (3D)
   ========================================================================== */

window.registerSlide({
  id: 19,
  act: "Act IV — Real-World Industry & Global Production",
  title: "Global Strategy 2 — Immobilized Continuous Reactors",
  speaker: "Speaker 2",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.85vh, 1.3rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act IV · Global Strategy 02</span>
        <h1 class="slide-title">Immobilized-Cell Continuous Reactors</h1>
        <p class="slide-subtitle">
          Eliminating batch turnaround downtime and dilution washout limits by anchoring <em>L. lactis</em> inside a physical support matrix.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr); align-items: stretch; gap: clamp(0.95rem, 1.9vw, 1.4rem);">
        <!-- Left Column: Purpose-Built Interactive 3D Continuous Bioreactor Column -->
        <article class="card no-hover reveal reveal-d1" style="padding: 1rem 1.15rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <div>
              <span id="s19-stage-tag" class="stat-tag" style="display: block; margin-bottom: 0.08rem;">3D Continuous Bioreactor · Packed-Bed</span>
              <h2 id="s19-stage-title" class="stat-title" style="font-size: 1.02rem;">Trapped Hydrogel Beads · Zero Washout</h2>
            </div>
            <span class="opener-pill" style="background: #111111; color: #FFFFFF; border-color: #111111; font-weight: 600;">Continuous</span>
          </div>

          <div class="mini3d-stage" style="min-height: 248px; flex: 1;">
            <canvas id="s19-canvas-3d" class="mini3d-canvas" aria-label="Interactive 3D continuous bioreactor column switching between packed Ca-alginate beads with trapped L. lactis and a spiral fibrous-bed matrix"></canvas>
            <span class="mini3d-caption">Drag to rotate 3D Column · Substrate In ↑ Nisin Out</span>
          </div>

          <!-- Interactive Dilution / Flow Rate Controller -->
          <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 12px; padding: 0.6rem 0.85rem; display: flex; flex-direction: column; gap: 0.35rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
              <label for="s19-flow-slider" style="font-family: var(--font-mono); font-size: 0.69rem; font-weight: 600; color: var(--ink-primary); letter-spacing: 0.04em;">
                DILUTION / FLOW RATE (D)
              </label>
              <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span id="s19-flow-val" style="font-family: var(--font-mono); font-size: 0.72rem; font-weight: 700; color: #111111;">0.35 h⁻¹</span>
                <span id="s19-prod-pill" class="opener-pill" style="background: var(--bg-surface); font-weight: 600;">2.8× Output · 0% Washout</span>
              </div>
            </div>
            <input id="s19-flow-slider" type="range" min="0.10" max="0.60" step="0.05" value="0.35" style="width: 100%; accent-color: #111111; cursor: pointer;" />
            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.64rem; color: var(--ink-muted);">
              <span>0.10 h⁻¹ (Low Flow)</span>
              <span id="s19-washout-note">Planktonic batch washes out above ~0.25 h⁻¹</span>
              <span>0.60 h⁻¹ (High Continuous)</span>
            </div>
          </div>
        </article>

        <!-- Right Column: Reactor Comparison Toggle + 3 Scannable Advantage Cards -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.85rem;">
          <article class="card no-hover reveal reveal-d2" style="padding: 1.15rem 1.35rem; display: flex; flex-direction: column; gap: 0.78rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">
              <span class="stat-tag">Reactor Architecture</span>
              <div class="segmented-control" role="tablist" aria-label="Immobilized reactor type">
                <button id="s19-btn-alg" class="segmented-btn is-selected" type="button" role="tab" aria-selected="true" style="padding: 0.34rem 0.75rem; font-size: 0.76rem;">
                  Ca-Alginate Beads
                </button>
                <button id="s19-btn-fbb" class="segmented-btn" type="button" role="tab" aria-selected="false" style="padding: 0.34rem 0.75rem; font-size: 0.76rem;">
                  Fibrous-Bed (FBB)
                </button>
              </div>
            </div>

            <h2 id="s19-rx-title" class="stat-title" style="font-size: 1.12rem;">Ca-Alginate Gel Beads (Packed / Fluidized Bed)</h2>

            <div>
              <div class="spec-row">
                <span class="spec-key">Immobilization</span>
                <span id="s19-rx-mech" class="spec-val">Cross-linked hydrogel entrapment</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Operational Lifespan</span>
                <span id="s19-rx-long" class="spec-val">Days–Weeks (Shear &amp; phosphate sensitive)</span>
              </div>
              <div class="spec-row" style="border-bottom: none;">
                <span class="spec-key">Scale-Up Bottleneck</span>
                <span id="s19-rx-trade" class="spec-val">Bead swelling, rupture &amp; diffusion lag</span>
              </div>
            </div>
          </article>

          <!-- 3 Crisp Advantage Cards -->
          <div class="grid-3 reveal reveal-d3" style="gap: 0.75rem;">
            <div class="card" style="padding: 0.92rem 0.98rem;">
              <span class="stat-tag" style="display: block; margin-bottom: 0.25rem;">01 · Biomass</span>
              <h3 class="stat-title" style="font-size: 0.94rem; margin-bottom: 0.2rem;">High Cell Density</h3>
              <p class="stat-desc" style="font-size: 0.78rem;">Retains dense active <em>L. lactis</em> biomass locked inside the matrix.</p>
            </div>
            <div class="card" style="padding: 0.92rem 0.98rem;">
              <span class="stat-tag" style="display: block; margin-bottom: 0.25rem;">02 · Dilution</span>
              <h3 class="stat-title" style="font-size: 0.94rem; margin-bottom: 0.2rem;">Zero Washout</h3>
              <p class="stat-desc" style="font-size: 0.78rem;">Runs past planktonic dilution limits without losing cells.</p>
            </div>
            <div class="card" style="padding: 0.92rem 0.98rem;">
              <span class="stat-tag" style="display: block; margin-bottom: 0.25rem;">03 · Output</span>
              <h3 class="stat-title" style="font-size: 0.94rem; margin-bottom: 0.2rem;">Multi-Fold Yield</h3>
              <p class="stat-desc" style="font-size: 0.78rem;">Sustains higher volumetric productivity without turnaround lag.</p>
            </div>
          </div>
        </div>
      </section>

      <p class="slide-source reveal reveal-d4">
        Sources: Pongtharangkul &amp; Demirci (2006) Appl. Microbiol. Biotechnol.; Liu et al. (2005) Biotechnol. Bioeng. (FBB &amp; alginate continuous Nisin systems).
      </p>
    </div>
  `,
  onMount: (container) => {
    const canvas = container.querySelector("#s19-canvas-3d");
    const btnAlg = container.querySelector("#s19-btn-alg");
    const btnFbb = container.querySelector("#s19-btn-fbb");
    const flowSlider = container.querySelector("#s19-flow-slider");
    const flowVal = container.querySelector("#s19-flow-val");
    const prodPill = container.querySelector("#s19-prod-pill");
    const washNote = container.querySelector("#s19-washout-note");
    const stageTag = container.querySelector("#s19-stage-tag");
    const stageTitle = container.querySelector("#s19-stage-title");
    const rxTitle = container.querySelector("#s19-rx-title");
    const rxMech = container.querySelector("#s19-rx-mech");
    const rxLong = container.querySelector("#s19-rx-long");
    const rxTrade = container.querySelector("#s19-rx-trade");

    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let mode = "alg";
    let flowRate = 0.35;
    let rotY = -0.35;
    let rotX = 0.26;
    let vy = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let cw = 480;
    let ch = 250;
    let rafId = null;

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

    // Generate 16 packed hydrogel beads inside cylindrical column
    const beads = [
      { x: -0.22, y: -0.45, z: 0.14, r: 0.17 },
      { x: 0.2, y: -0.42, z: -0.1, r: 0.17 },
      { x: -0.02, y: -0.36, z: -0.22, r: 0.16 },
      { x: 0.04, y: -0.24, z: 0.22, r: 0.18 },
      { x: -0.25, y: -0.14, z: -0.12, r: 0.17 },
      { x: 0.24, y: -0.12, z: 0.1, r: 0.17 },
      { x: -0.04, y: -0.04, z: -0.06, r: 0.18 },
      { x: -0.22, y: 0.14, z: 0.16, r: 0.17 },
      { x: 0.22, y: 0.16, z: -0.14, r: 0.17 },
      { x: 0.02, y: 0.22, z: 0.22, r: 0.17 },
      { x: -0.02, y: 0.34, z: -0.18, r: 0.17 },
      { x: -0.21, y: 0.42, z: -0.04, r: 0.16 },
      { x: 0.2, y: 0.43, z: 0.12, r: 0.17 },
      { x: 0.01, y: 0.48, z: 0.02, r: 0.16 },
    ];

    // Upward fluid & product tracer particles
    const tracers = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2 * 2.3,
      rad: 0.14 + (i % 4) * 0.085,
      phase: i / 24,
      isProduct: i % 2 === 0,
    }));

    function proj(x, y, z) {
      // Y-axis spin + gentle X tilt
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      const scale = Math.min(cw, ch) * 0.62;
      const fov = 4.2;
      const p = fov / (fov + z2);
      return {
        x: cw / 2 + x1 * scale * p,
        y: ch / 2 + y2 * scale * p,
        z: z2,
        p,
        scale: scale * p,
      };
    }

    function drawFrame(now) {
      if (!isDragging) {
        rotY += vy;
        vy *= 0.92;
        if (Math.abs(vy) < 0.002) rotY += mode === "fbb" ? 0.0055 : 0.0038;
      }

      ctx.clearRect(0, 0, cw, ch);

      const t = now / 1000;
      const colR = 0.48;
      const colTopY = -0.68;
      const colBotY = 0.68;

      const topC = proj(0, colTopY, 0);
      const botC = proj(0, colBotY, 0);
      const rxTop = colR * topC.scale;
      const ryTop = rxTop * Math.max(0.18, Math.abs(Math.sin(rotX)) * 0.65);
      const rxBot = colR * botC.scale;
      const ryBot = rxBot * Math.max(0.18, Math.abs(Math.sin(rotX)) * 0.65);

      // Inlet & Outlet Pipes (bottom center -> top center)
      ctx.save();
      ctx.strokeStyle = "#8E8E93";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(botC.x, botC.y + ryBot);
      ctx.lineTo(botC.x, ch - 4);
      ctx.moveTo(topC.x, topC.y);
      ctx.lineTo(topC.x, 4);
      ctx.stroke();

      // Column Back Glass Wall Fill
      const glassGrad = ctx.createLinearGradient(topC.x - rxTop, 0, topC.x + rxTop, 0);
      glassGrad.addColorStop(0, "rgba(232, 226, 216, 0.45)");
      glassGrad.addColorStop(0.25, "rgba(255, 255, 255, 0.72)");
      glassGrad.addColorStop(0.75, "rgba(250, 248, 245, 0.48)");
      glassGrad.addColorStop(1, "rgba(220, 214, 204, 0.45)");
      ctx.beginPath();
      ctx.moveTo(topC.x - rxTop, topC.y);
      ctx.lineTo(botC.x - rxBot, botC.y);
      ctx.ellipse(botC.x, botC.y, rxBot, ryBot, 0, Math.PI, 0, true);
      ctx.lineTo(topC.x + rxTop, topC.y);
      ctx.ellipse(topC.x, topC.y, rxTop, ryTop, 0, 0, Math.PI, true);
      ctx.closePath();
      ctx.fillStyle = glassGrad;
      ctx.fill();
      ctx.restore();

      // Draw Interior Matrix + Animated Flow Particles depth-sorted
      const drawItems = [];

      if (mode === "alg") {
        beads.forEach((b) => {
          const p = proj(b.x, b.y, b.z);
          drawItems.push({
            z: p.z,
            draw: () => {
              const rad = Math.max(8, b.r * p.scale);
              // Translucent Hydrogel Bead
              const g = ctx.createRadialGradient(p.x - rad * 0.3, p.y - rad * 0.3, rad * 0.1, p.x, p.y, rad);
              g.addColorStop(0, "rgba(255, 255, 255, 0.94)");
              g.addColorStop(0.68, "rgba(232, 226, 214, 0.88)");
              g.addColorStop(1, "rgba(182, 175, 163, 0.92)");
              ctx.save();
              ctx.beginPath();
              ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
              ctx.fillStyle = g;
              ctx.fill();
              ctx.strokeStyle = "rgba(87, 87, 90, 0.55)";
              ctx.lineWidth = 1.1;
              ctx.stroke();

              // Trapped L. lactis micro-colonies inside bead (never wash out)
              [[-0.3, -0.2], [0.28, -0.14], [0.04, 0.28]].forEach(([ox, oy]) => {
                ctx.beginPath();
                ctx.arc(p.x + ox * rad, p.y + oy * rad, Math.max(1.8, rad * 0.15), 0, Math.PI * 2);
                ctx.fillStyle = "#111111";
                ctx.fill();
              });
              ctx.restore();
            },
          });
        });
      } else {
        // Fibrous-Bed Bioreactor: 3D Helical Spiral-Wound Fibrous Matrix Channels + Biofilm
        const turns = 4.5;
        const steps = 84;
        for (let i = 0; i < steps; i += 1) {
          const f0 = i / steps;
          const f1 = (i + 1) / steps;
          const y0 = colTopY + 0.12 + f0 * (colBotY - colTopY - 0.24);
          const y1 = colTopY + 0.12 + f1 * (colBotY - colTopY - 0.24);
          const a0 = f0 * Math.PI * 2 * turns;
          const a1 = f1 * Math.PI * 2 * turns;
          const rHelix = 0.34;
          const p0 = proj(Math.cos(a0) * rHelix, y0, Math.sin(a0) * rHelix);
          const p1 = proj(Math.cos(a1) * rHelix, y1, Math.sin(a1) * rHelix);
          const midZ = (p0.z + p1.z) / 2;

          drawItems.push({
            z: midZ,
            draw: () => {
              ctx.save();
              // Woven porous cotton ribbon stroke
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.lineCap = "round";
              ctx.lineWidth = 12 * ((p0.p + p1.p) / 2);
              ctx.strokeStyle = midZ < 0 ? "#EAE3D7" : "#D4CCC0";
              ctx.stroke();

              // Charcoal biofilm edge highlight
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.lineWidth = 2.6 * ((p0.p + p1.p) / 2);
              ctx.strokeStyle = midZ < 0 ? "#2A2A2D" : "#7A7A80";
              ctx.stroke();
              ctx.restore();
            },
          });
        }
      }

      // Upward Continuous Flow Substrate & Nisin Product Particles
      const speedMult = (mode === "fbb" ? 1.35 : 1.0) * (0.45 + flowRate * 2.2);
      tracers.forEach((tr) => {
        const cycle = (t * 0.24 * speedMult + tr.phase) % 1;
        const y = colBotY + 0.16 - cycle * (colBotY - colTopY + 0.34);
        const swirl = tr.angle + cycle * (mode === "fbb" ? 4.2 : 1.4);
        const r = Math.abs(y) > 0.65 ? 0.05 : tr.rad;
        const p = proj(Math.cos(swirl) * r, y, Math.sin(swirl) * r);
        drawItems.push({
          z: p.z - 0.02,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = cycle < 0.1 ? cycle / 0.1 : cycle > 0.88 ? (1 - cycle) / 0.12 : 0.92;
            ctx.beginPath();
            ctx.arc(p.x, p.y, tr.isProduct ? 3.8 * p.p : 2.5 * p.p, 0, Math.PI * 2);
            ctx.fillStyle = tr.isProduct ? "#111111" : "#8E8E93";
            ctx.fill();
            ctx.restore();
          },
        });
      });

      drawItems.sort((a, b) => b.z - a.z);
      drawItems.forEach((item) => item.draw());

      // Foreground Glass Column Rim, Steel End-Caps & Flow Labels
      ctx.save();
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(topC.x - rxTop, topC.y);
      ctx.lineTo(botC.x - rxBot, botC.y);
      ctx.moveTo(topC.x + rxTop, topC.y);
      ctx.lineTo(botC.x + rxBot, botC.y);
      ctx.stroke();

      // Top & Bottom Stainless Flanges
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, rxTop, ryTop, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(botC.x, botC.y, rxBot, ryBot, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(220, 214, 204, 0.55)";
      ctx.fill();
      ctx.stroke();

      // Specular glass streak
      ctx.beginPath();
      ctx.moveTo(topC.x - rxTop * 0.68, topC.y + ryTop * 0.8);
      ctx.lineTo(botC.x - rxBot * 0.68, botC.y - ryBot * 0.4);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();

      // Clear Outlet / Inlet Micro-Labels cleanly away from bottom-right caption pill
      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#111111";
      ctx.textAlign = "left";
      ctx.fillText("↑ Nisin Broth Out", 14, 18);
      ctx.fillStyle = "#57575A";
      ctx.fillText("↑ Fresh Feed In", 14, ch - 12);
      ctx.restore();
    }

    function loop(now) {
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function updateReadout() {
      const mult = mode === "fbb" ? (1.6 + flowRate * 5.2).toFixed(1) : (1.1 + flowRate * 3.8).toFixed(1);
      if (flowVal) flowVal.textContent = `${flowRate.toFixed(2)} h⁻¹`;
      if (prodPill) prodPill.textContent = `${mult}× Output · 0% Washout`;
      if (washNote) {
        washNote.textContent =
          flowRate > 0.25
            ? "Past planktonic washout (>0.25 h⁻¹) — cells retained!"
            : "Planktonic batch washes out above ~0.25 h⁻¹";
      }
    }

    function setReactor(nextMode) {
      mode = nextMode;
      const isFbb = mode === "fbb";
      btnAlg.classList.toggle("is-selected", !isFbb);
      btnFbb.classList.toggle("is-selected", isFbb);
      btnAlg.setAttribute("aria-selected", String(!isFbb));
      btnFbb.setAttribute("aria-selected", String(isFbb));

      if (!isFbb) {
        stageTag.textContent = "3D Continuous Bioreactor · Packed-Bed";
        stageTitle.textContent = "Trapped Hydrogel Beads · Zero Washout";
        rxTitle.textContent = "Ca-Alginate Gel Beads (Packed / Fluidized Bed)";
        rxMech.textContent = "Cross-linked hydrogel entrapment";
        rxLong.textContent = "Days–Weeks (Shear & phosphate sensitive)";
        rxTrade.textContent = "Bead swelling, rupture & diffusion lag";
      } else {
        stageTag.textContent = "3D Continuous Bioreactor · Spiral Matrix";
        stageTitle.textContent = "Fibrous-Bed Biofilm · High Mass Transfer";
        rxTitle.textContent = "Fibrous-Bed Bioreactor (Spiral Cotton/Polyester)";
        rxMech.textContent = "Natural biofilm self-immobilization";
        rxLong.textContent = "Months of stable continuous operation";
        rxTrade.textContent = "Superior mass transfer & multi-fold productivity";
      }
      updateReadout();
      drawFrame(performance.now());
    }

    const onDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      vy = 0;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      vy = dx * 0.009;
      rotY += vy;
      rotX = Math.max(-0.7, Math.min(0.7, rotX + dy * 0.007));
    };
    const onUp = (e) => {
      isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    btnAlg.addEventListener("click", () => setReactor("alg"));
    btnFbb.addEventListener("click", () => setReactor("fbb"));
    if (flowSlider) {
      flowSlider.addEventListener("input", () => {
        flowRate = parseFloat(flowSlider.value);
        updateReadout();
      });
    }

    setReactor("alg");
    drawFrame(performance.now());
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  },
});
