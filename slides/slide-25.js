/* ==========================================================================
   Slide 25: Future Frontier 2 — Smart Delivery, Hurdle Tech & AI (3-Mode 3D)
   ========================================================================== */

window.registerSlide({
  id: 25,
  act: "Act V — Applications, Challenges & The Future",
  title: "Future Frontier 2 — Smart Delivery, Hurdle Tech & AI",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.85rem, 1.8vh, 1.25rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act V · Future Frontier 02 · Interactive Showcase</span>
        <h1 class="slide-title">Smart Delivery, Hurdle Tech &amp; AI Bioprocessing</h1>
        <p class="slide-subtitle">
          Select each pillar on the right to see how nanocarriers, chelation hurdles, and digital twins overcome native Nisin limits.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr); align-items: stretch; gap: clamp(0.95rem, 1.9vw, 1.4rem);">
        <!-- Left Card: Multi-Mode Interactive 3D Cutaway & Animated Stage -->
        <article class="card no-hover reveal reveal-d1" style="padding: 1.05rem 1.2rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;">
            <div>
              <span id="s25-stage-tag" class="stat-tag" style="display: block; margin-bottom: 0.08rem;">Interactive 3D Cutaway · Pillar 01</span>
              <h2 id="s25-stage-title" class="stat-title" style="font-size: 1.04rem;">Phospholipid Bilayer Nanoliposome</h2>
            </div>
            <span id="s25-stage-pill" class="opener-pill" style="background: #111111; color: #FFFFFF; border-color: #111111; font-weight: 600;">Controlled Release</span>
          </div>

          <div class="mini3d-stage" style="min-height: 295px; flex: 1;">
            <canvas id="s25-canvas-3d" class="mini3d-canvas" aria-label="Interactive multi-mode 3D nanoliposome cutaway, Gram-negative EDTA breach, and AI digital twin stage"></canvas>
            <div id="s25-stage-caption" class="mini3d-caption">Drag to rotate 3D Cutaway · Bilayer &amp; Deflection</div>
          </div>

          <div id="s25-stage-legend" style="display: flex; align-items: center; justify-content: space-between; gap: 0.65rem; font-family: var(--font-mono); font-size: 0.69rem; color: var(--ink-secondary); padding-top: 0.1rem;">
            <span>● Core: Encapsulated Nisin</span>
            <span>◐ Cutaway: Lipid Bilayer Wall</span>
            <span>○ Deflected Proteases</span>
          </div>
        </article>

        <!-- Right Column: 3 Tactile Interactive Future Pillar Cards -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.72rem;">
          <article class="card s25-pillar-card reveal reveal-d2" data-pillar="nano" style="padding: 0.95rem 1.2rem; display: flex; flex-direction: column; gap: 0.32rem; cursor: pointer; border-color: #111111; box-shadow: 0 8px 22px rgba(17, 17, 17, 0.07);">
            <div class="stat-card-top">
              <span class="stat-tag">01 · Nanodelivery &amp; Packaging</span>
              <span class="opener-pill">Bottleneck 03 Fix</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.01rem;">Nano-Encapsulation &amp; Active Packaging</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              Liposomes, chitosan/pectin nanoparticles, and biodegradable antimicrobial films shield Nisin from food proteases, glutathione, and fat partitioning while sustaining surface release.
            </p>
            <p class="s25-extra" style="font-family: var(--font-mono); font-size: 0.71rem; color: #1E6F50; margin-top: 0.08rem;">
              → Active Visual: 3D bilayer cutaway shielding core Nisin while deflecting external proteases.
            </p>
          </article>

          <article class="card s25-pillar-card reveal reveal-d3" data-pillar="hurdle" style="padding: 0.95rem 1.2rem; display: flex; flex-direction: column; gap: 0.32rem; cursor: pointer;">
            <div class="stat-card-top">
              <span class="stat-tag">02 · Immediate Regulatory Win</span>
              <span class="opener-pill">Bottleneck 01 Fix</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.01rem;">Hurdle Technology (E234 + EDTA / HPP)</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              Pairing native E234 with <strong>EDTA</strong> (chelates LPS-stabilizing Mg²⁺/Ca²⁺ to unlock Gram-negatives), High-Pressure Processing (HPP), or essential oils delivers broad-spectrum control without waiting for new approvals.
            </p>
            <p class="s25-extra" style="display: none; font-family: var(--font-mono); font-size: 0.71rem; color: #1E6F50; margin-top: 0.08rem;">
              → Active Visual: EDTA plucking Mg²⁺/Ca²⁺ bridges so Nisin breaches LPS to reach Lipid II.
            </p>
          </article>

          <article class="card s25-pillar-card reveal reveal-d4" data-pillar="ai" style="padding: 0.95rem 1.2rem; display: flex; flex-direction: column; gap: 0.32rem; cursor: pointer;">
            <div class="stat-card-top">
              <span class="stat-tag">03 · Industry 4.0</span>
              <span class="opener-pill">Digital Twin &amp; ML</span>
            </div>
            <h2 class="stat-title" style="font-size: 1.01rem;">AI-Guided Bioprocessing &amp; Peptide Design</h2>
            <p class="stat-desc" style="font-size: 0.82rem; line-height: 1.42;">
              Machine learning optimizes complex agro-waste media ratios, powers real-time bioreactor soft sensors / digital twins, and accelerates de novo antimicrobial peptide design.
            </p>
            <p class="s25-extra" style="display: none; font-family: var(--font-mono); font-size: 0.71rem; color: #1E6F50; margin-top: 0.08rem;">
              → Active Visual: Live digital twin predicting agro-waste feed blends &amp; peptide fitness.
            </p>
          </article>
        </div>
      </section>

      <p class="slide-source reveal reveal-d5">
        Sources: Imran et al. (2015) LWT Food Sci. Technol. (Nanoliposomes); Stevens et al. (1991) Appl. Environ. Microbiol. (Nisin + EDTA); Active-learning CFPS &amp; bioprocess ML optimization literature.
      </p>
    </div>
  `,
  onMount: (container) => {
    const cards = Array.from(container.querySelectorAll(".s25-pillar-card"));
    const canvas = container.querySelector("#s25-canvas-3d");
    const tagEl = container.querySelector("#s25-stage-tag");
    const titleEl = container.querySelector("#s25-stage-title");
    const pillEl = container.querySelector("#s25-stage-pill");
    const capEl = container.querySelector("#s25-stage-caption");
    const legendEl = container.querySelector("#s25-stage-legend");

    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const STAGE_META = {
      nano: {
        tag: "Interactive 3D Cutaway · Pillar 01",
        title: "Phospholipid Bilayer Nanoliposome",
        pill: "Controlled Release",
        cap: "Drag to rotate 3D Cutaway · Bilayer & Deflection",
        legend: [
          "● Core: Encapsulated Nisin",
          "◐ Cutaway: Lipid Bilayer Wall",
          "○ Deflected Proteases",
        ],
      },
      hurdle: {
        tag: "Animated Membrane Breach · Pillar 02",
        title: "EDTA Chelates LPS Mg²⁺/Ca²⁺ Bridges",
        pill: "Gram-Negative Access",
        cap: "EDTA opens LPS outer wall → Nisin docks inner Lipid II",
        legend: [
          "◡ EDTA Chelator",
          "▪ Stripped Mg²⁺/Ca²⁺",
          "● Nisin Reaching Lipid II",
        ],
      },
      ai: {
        tag: "Digital Twin Architecture · Pillar 03",
        title: "ML Telemetry & Peptide Optimization",
        pill: "Closed-Loop AI",
        cap: "Live sensor state → Neural Surrogate → Optimal Yield",
        legend: [
          "▮ Agro-Waste Sensors",
          "◈ Surrogate Model",
          "↗ Titer & Variant Fitness",
        ],
      },
    };

    let activeMode = "nano";
    let rotY = -0.38;
    let rotX = 0.24;
    let vy = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let cw = 480;
    let ch = 295;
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

    function project3D(pt) {
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const x1 = pt[0] * cy + pt[2] * sy;
      const z1 = -pt[0] * sy + pt[2] * cy;
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const y2 = pt[1] * cx - z1 * sx;
      const z2 = pt[1] * sx + z1 * cx;

      const scale = Math.min(cw, ch) * 0.39;
      const fov = 4.6;
      const p = fov / (fov + z2);
      return { x: cw / 2 + x1 * scale * p, y: ch / 2 + y2 * scale * p, z: z2, p, s: scale * p };
    }

    // Back hemisphere lipid shell nodes (open front hemisphere cutaway so core & wall thickness shine)
    const shellLipids = [];
    const rings = 7;
    for (let rIdx = 0; rIdx < rings; rIdx += 1) {
      const phi = (0.14 + (rIdx / (rings - 1)) * 0.72) * Math.PI;
      const count = Math.max(6, Math.round(Math.sin(phi) * 14));
      for (let c = 0; c < count; c += 1) {
        const theta = (c / count) * Math.PI * 2;
        const dir = [Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)];
        // Cutaway removes front quadrant (z > 0.28 && x > -0.25) so cross-section & core are unobstructed
        if (dir[2] > 0.25) continue;
        shellLipids.push(dir);
      }
    }

    // Cutaway cross-section face lipid pairs around the open rim (z ≈ 0.25)
    const rimPairs = 26;
    const outerR = 1.0;
    const innerR = 0.76;
    const corePeptides = [
      [-0.24, -0.18, -0.05], [0.22, -0.2, -0.12],
      [-0.14, 0.22, -0.1], [0.24, 0.18, -0.06],
      [0.0, 0.0, -0.18], [-0.32, 0.04, -0.18],
      [0.04, -0.32, -0.02], [0.08, 0.3, -0.16],
    ];
    const deflectors = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      const y = (i % 2 === 0 ? 1 : -1) * 0.42;
      const len = Math.hypot(Math.cos(a), y, Math.sin(a));
      return { dir: [Math.cos(a) / len, y / len, Math.sin(a) / len], phase: i / 7 };
    });

    function drawNanoMode(t) {
      if (!isDragging) {
        rotY += vy;
        vy *= 0.92;
        if (Math.abs(vy) < 0.002) rotY = -0.35 + Math.sin(t * 0.45) * 0.26;
      }

      const items = [];
      const centerP = project3D([0, 0, 0]);
      const domeR = outerR * centerP.s;

      // Soft ambient porcelain cavity backdrop
      ctx.save();
      const cavG = ctx.createRadialGradient(centerP.x - domeR * 0.15, centerP.y - domeR * 0.15, 6, centerP.x, centerP.y, domeR);
      cavG.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      cavG.addColorStop(0.75, "rgba(235, 229, 219, 0.72)");
      cavG.addColorStop(1, "rgba(198, 190, 178, 0.48)");
      ctx.beginPath();
      ctx.arc(centerP.x, centerP.y, domeR * 0.92, 0, Math.PI * 2);
      ctx.fillStyle = cavG;
      ctx.fill();
      ctx.restore();

      // Back shell lipid heads + hydrophobic tails pointing inward
      shellLipids.forEach((u) => {
        const pOut = project3D([u[0] * outerR, u[1] * outerR, u[2] * outerR]);
        const pIn = project3D([u[0] * innerR, u[1] * innerR, u[2] * innerR]);
        items.push({
          z: pOut.z,
          draw: () => {
            ctx.save();
            // Hydrophobic acyl tails
            ctx.beginPath();
            ctx.moveTo(pOut.x, pOut.y);
            ctx.lineTo(pIn.x, pIn.y);
            ctx.strokeStyle = "rgba(142, 142, 147, 0.45)";
            ctx.lineWidth = 1.6 * pOut.p;
            ctx.stroke();

            // Inner leaflet head
            ctx.beginPath();
            ctx.arc(pIn.x, pIn.y, 4.2 * pIn.p, 0, Math.PI * 2);
            ctx.fillStyle = "#E5DFD3";
            ctx.fill();
            ctx.strokeStyle = "#8E8E93";
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Outer leaflet head
            ctx.beginPath();
            ctx.arc(pOut.x, pOut.y, 5.2 * pOut.p, 0, Math.PI * 2);
            ctx.fillStyle = "#FAF8F5";
            ctx.fill();
            ctx.strokeStyle = "#57575A";
            ctx.lineWidth = 1.0;
            ctx.stroke();
            ctx.restore();
          },
        });
      });

      // Cutaway Bilayer Cross-Section Rim (High-contrast radial lipid heads + double tails)
      const zCut = 0.25;
      const xyRimScale = Math.sqrt(1 - zCut * zCut);
      for (let i = 0; i < rimPairs; i += 1) {
        const a = (i / rimPairs) * Math.PI * 2;
        const ux = Math.cos(a) * xyRimScale;
        const uy = Math.sin(a) * xyRimScale;
        const pOut = project3D([ux * outerR, uy * outerR, zCut]);
        const pIn = project3D([ux * innerR, uy * innerR, zCut]);
        items.push({
          z: pOut.z - 0.08,
          draw: () => {
            ctx.save();
            // Paired hydrophobic tails bridging outer & inner heads
            ctx.beginPath();
            ctx.moveTo(pOut.x - 1.4, pOut.y - 1.4);
            ctx.lineTo(pIn.x - 1.4, pIn.y - 1.4);
            ctx.moveTo(pOut.x + 1.4, pOut.y + 1.4);
            ctx.lineTo(pIn.x + 1.4, pIn.y + 1.4);
            ctx.strokeStyle = "#8E8E93";
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Inner charcoal-rimmed head
            ctx.beginPath();
            ctx.arc(pIn.x, pIn.y, 4.6 * pIn.p, 0, Math.PI * 2);
            ctx.fillStyle = "#D8D2C8";
            ctx.fill();
            ctx.strokeStyle = "#111111";
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Outer sharp porcelain head
            ctx.beginPath();
            ctx.arc(pOut.x, pOut.y, 5.4 * pOut.p, 0, Math.PI * 2);
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.strokeStyle = "#111111";
            ctx.lineWidth = 1.3;
            ctx.stroke();
            ctx.restore();
          },
        });
      }

      // Encapsulated Nisin Peptides floating inside the sheltered core
      corePeptides.forEach((pos, idx) => {
        const bob = Math.sin(t * 1.6 + idx * 1.1) * 0.04;
        const p = project3D([pos[0], pos[1] + bob, pos[2]]);
        items.push({
          z: p.z,
          draw: () => {
            const rad = 7.8 * p.p;
            const g = ctx.createRadialGradient(p.x - rad * 0.3, p.y - rad * 0.3, rad * 0.1, p.x, p.y, rad);
            g.addColorStop(0, "#57575A");
            g.addColorStop(0.65, "#1E1E20");
            g.addColorStop(1, "#0B0B0C");
            ctx.save();
            ctx.beginPath();
            ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
            ctx.restore();
          },
        });
      });

      // External Proteases / Fats approaching & bouncing cleanly off outer shell
      deflectors.forEach((d) => {
        const bouncePhase = (t * 0.42 + d.phase) % 1;
        // Approaches from 1.52 -> impacts 1.07 at 0.5 -> rebounds back to 1.52
        const dist = 1.07 + 0.45 * Math.abs(bouncePhase - 0.5) * 2;
        const p = project3D([d.dir[0] * dist, d.dir[1] * dist, d.dir[2] * dist]);
        items.push({
          z: p.z,
          draw: () => {
            ctx.save();
            ctx.globalAlpha = bouncePhase < 0.1 || bouncePhase > 0.9 ? 0.4 : 0.92;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4.8 * p.p, 0, Math.PI * 2);
            ctx.fillStyle = "#EAE4D9";
            ctx.fill();
            ctx.strokeStyle = "#8E8E93";
            ctx.lineWidth = 1.2;
            ctx.stroke();
            if (Math.abs(bouncePhase - 0.5) < 0.12) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, 8.5 * p.p, 0, Math.PI * 2);
              ctx.strokeStyle = "#111111";
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            ctx.restore();
          },
        });
      });

      items.sort((a, b) => b.z - a.z);
      items.forEach((it) => it.draw());
    }

    function drawHurdleMode(t) {
      ctx.clearRect(0, 0, cw, ch);
      const lpsY = ch * 0.34;
      const memY = ch * 0.72;
      const cycle = (t * 0.28) % 1;
      const chelated = Math.min(1, Math.max(0, (cycle - 0.15) / 0.35));

      // Labels (clear of bottom-right caption pill)
      ctx.save();
      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#8E8E93";
      ctx.textAlign = "left";
      ctx.fillText("OUTER LPS WALL (GRAM-NEGATIVE)", 16, 18);
      ctx.fillText("CYTOPLASMIC MEMBRANE + LIPID II", 22, memY - 12);

      // Left & Right LPS Leaflets parting in center when EDTA chelates Mg2+
      const breachGap = chelated * 44;
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.roundRect(22, lpsY, cw / 2 - 22 - breachGap, 18, 5);
      ctx.roundRect(cw / 2 + breachGap, lpsY, cw / 2 - 22 - breachGap, 18, 5);
      ctx.fill();

      // Inner Cytoplasmic Membrane + Lipid II Docks
      ctx.fillStyle = "#E5E0D8";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(22, memY, cw - 44, 18, 5);
      ctx.fill();
      ctx.stroke();

      // Lipid II targets
      [cw * 0.42, cw * 0.5, cw * 0.58].forEach((lx) => {
        ctx.beginPath();
        ctx.arc(lx, memY - 2, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#1E6F50";
        ctx.fill();
      });

      // Plucking EDTA Chelator + Stripped Mg2+ Ions
      const edtaY = lpsY - 10 - chelated * 34;
      ctx.beginPath();
      ctx.arc(cw * 0.5, edtaY, 10, 0.25 * Math.PI, 1.75 * Math.PI);
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Mg2+ Bridge Ion trapped inside EDTA jaw
      ctx.beginPath();
      ctx.arc(cw * 0.5, edtaY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#B45309";
      ctx.fill();

      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#111111";
      ctx.textAlign = "left";
      ctx.fillText(chelated > 0.5 ? "EDTA Plucks Mg²⁺ → Pore Opens" : "LPS Crosslinked by Mg²⁺", cw * 0.5 + 18, edtaY + 3);

      // Streaming Nisin molecules breaching through opened gap toward Lipid II
      [0, 1, 2].forEach((i) => {
        const pStream = Math.max(0, Math.min(1, (cycle - 0.35 - i * 0.08) / 0.45));
        const nx = cw * (0.44 + i * 0.06);
        const ny = lpsY - 24 + pStream * (memY - lpsY + 14);
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#111111";
        ctx.fill();
      });
      ctx.restore();
    }

    function drawAiMode(t) {
      ctx.clearRect(0, 0, cw, ch);
      const cols = [cw * 0.16, cw * 0.42, cw * 0.64, cw * 0.86];
      const rows = [
        [0.24, 0.42, 0.60, 0.78],
        [0.32, 0.52, 0.72],
        [0.36, 0.62],
        [0.36, 0.64],
      ];

      ctx.save();
      ctx.font = "600 8.5px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#8E8E93";
      ctx.textAlign = "center";
      ctx.fillText("TELEMETRY", cols[0], 20);
      ctx.fillText("DIGITAL TWIN", (cols[1] + cols[2]) / 2, 20);
      ctx.fillText("OPT. OUTPUT", cols[3], 20);

      // Synaptic Mesh Edges + Animated Signal Pulses
      for (let l = 0; l < 3; l += 1) {
        rows[l].forEach((y0f, i0) => {
          rows[l + 1].forEach((y1f, i1) => {
            const x0 = cols[l];
            const y0 = ch * y0f;
            const x1 = cols[l + 1];
            const y1 = ch * y1f;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.strokeStyle = "rgba(17, 17, 17, 0.14)";
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Pulse traveling cleanly across layer
            const sig = ((t * 0.65 - l * 0.25 + (i0 + i1) * 0.13) % 1 + 1) % 1;
            const px = x0 + (x1 - x0) * sig;
            const py = y0 + (y1 - y0) * sig;
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = "#111111";
            ctx.fill();
          });
        });
      }

      // Layer Nodes
      const inLabels = ["Whey %", "pH 5.8", "Temp", "OD₆₀₀"];
      const outLabels = ["+42% Titer", "M5 Hit"];
      rows.forEach((layer, lIdx) => {
        layer.forEach((yf, nIdx) => {
          const x = cols[lIdx];
          const y = ch * yf;
          const active = Math.sin(t * 2.5 - lIdx + nIdx) > 0;
          ctx.beginPath();
          ctx.arc(x, y, lIdx === 3 ? 9 : 7, 0, Math.PI * 2);
          ctx.fillStyle = lIdx === 3 ? "#111111" : active ? "#FFFFFF" : "#F2EFE9";
          ctx.fill();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 1.4;
          ctx.stroke();

          if (lIdx === 0) {
            ctx.font = "500 8px 'JetBrains Mono', monospace";
            ctx.fillStyle = "#57575A";
            ctx.textAlign = "right";
            ctx.fillText(inLabels[nIdx], x - 12, y + 3);
          } else if (lIdx === 3) {
            ctx.font = "700 8.5px 'JetBrains Mono', monospace";
            ctx.fillStyle = "#111111";
            ctx.textAlign = "center";
            ctx.fillText(outLabels[nIdx], x, y + 21);
          }
        });
      });
      ctx.restore();
    }

    function drawFrame(now) {
      const t = now / 1000;
      if (activeMode === "nano") {
        ctx.clearRect(0, 0, cw, ch);
        drawNanoMode(t);
      } else if (activeMode === "hurdle") {
        drawHurdleMode(t);
      } else {
        drawAiMode(t);
      }
    }

    function loop(now) {
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function selectPillar(targetCard) {
      const pillar = targetCard.dataset.pillar || "nano";
      activeMode = pillar;
      const meta = STAGE_META[pillar] || STAGE_META.nano;

      if (tagEl) tagEl.textContent = meta.tag;
      if (titleEl) titleEl.textContent = meta.title;
      if (pillEl) pillEl.textContent = meta.pill;
      if (capEl) capEl.textContent = meta.cap;
      if (legendEl) {
        legendEl.innerHTML = meta.legend.map((txt) => `<span>${txt}</span>`).join("");
      }

      cards.forEach((card) => {
        const active = card === targetCard;
        card.style.borderColor = active ? "#111111" : "var(--border-hairline)";
        card.style.boxShadow = active ? "0 8px 22px rgba(17, 17, 17, 0.07)" : "var(--shadow-card)";
        const extra = card.querySelector(".s25-extra");
        if (extra) extra.style.display = active ? "block" : "none";
      });

      drawFrame(performance.now());
    }

    const onDown = (e) => {
      if (activeMode !== "nano") return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      vy = 0;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!isDragging || activeMode !== "nano") return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      vy = dx * 0.009;
      rotY += vy;
      rotX = Math.max(-0.85, Math.min(0.85, rotX + dy * 0.008));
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

    const cardListeners = cards.map((card) => {
      const fn = () => selectPillar(card);
      card.addEventListener("click", fn);
      return { card, fn };
    });

    selectPillar(cards[0]);
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      cardListeners.forEach(({ card, fn }) => card.removeEventListener("click", fn));
    };
  },
});
