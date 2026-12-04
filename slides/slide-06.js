/* ==========================================================================
   Slide 06: Chemical & Structural Architecture (Interactive 3D Model)
   ========================================================================== */

window.registerSlide({
  id: 6,
  act: "Act I — The Problem & The Molecule",
  title: "Chemical & Structural Architecture",
  speaker: "Speaker 1",
  render: () => `
    <div class="slide-inner slide-standard" style="gap: clamp(0.95rem, 2vh, 1.4rem);">
      <header class="slide-header reveal">
        <span class="eyebrow">Act I · 3D Molecular Blueprint</span>
        <h1 class="slide-title">Chemical &amp; Structural Architecture</h1>
        <p class="slide-subtitle">
          A compact <strong>34-amino-acid (~3.35 kDa)</strong> cationic, amphipathic peptide locked into five rigid thioether rings flanking a flexible central hinge.
        </p>
      </header>

      <section class="grid-2" style="grid-template-columns: minmax(0, 1.24fr) minmax(0, 0.76fr); align-items: stretch; gap: clamp(1rem, 2vw, 1.5rem);">
        <!-- Left Column: Interactive 3D Molecular Backbone & Exact 5-Ring Model -->
        <article class="card no-hover schematic-card reveal reveal-d1" style="justify-content: space-between; gap: 0.75rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">
            <div>
              <span class="stat-tag" style="display: block; margin-bottom: 0.15rem;">Interactive 3D Peptide · Exact Anchor Topology</span>
              <h2 class="stat-title" style="font-size: 1.05rem;">34-AA Backbone &amp; Interlocked Rings A–E</h2>
            </div>

            <!-- Spotlight Zone Pills -->
            <div class="segmented-control" role="tablist" aria-label="Spotlight 3D peptide zone">
              <button type="button" class="segmented-btn is-selected s6-zone-pill" data-zone="all" style="padding: 0.32rem 0.7rem; font-size: 0.74rem;">All</button>
              <button type="button" class="segmented-btn s6-zone-pill" data-zone="anchor" style="padding: 0.32rem 0.7rem; font-size: 0.74rem;">Anchor</button>
              <button type="button" class="segmented-btn s6-zone-pill" data-zone="hinge" style="padding: 0.32rem 0.7rem; font-size: 0.74rem;">Hinge</button>
              <button type="button" class="segmented-btn s6-zone-pill" data-zone="pore" style="padding: 0.32rem 0.7rem; font-size: 0.74rem;">Pore-Former</button>
            </div>
          </div>

          <div class="mini3d-stage" style="height: 290px;">
            <canvas id="s6-canvas-3d" class="mini3d-canvas" aria-label="Interactive rotatable 3D model of Nisin's five thioether rings cleanly anchored to the peptide backbone"></canvas>
            <span class="mini3d-caption">Drag to rotate 3D · Rings A–E</span>
          </div>

          <!-- Richer Biochemical Property Strip -->
          <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.5rem;">
            <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.5rem 0.65rem;">
              <span class="meta-label" style="display: block; font-size: 0.6rem;">Mass / Length</span>
              <span style="font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; color: #111111;">3.35 kDa · 34 AA</span>
            </div>
            <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.5rem 0.65rem;">
              <span class="meta-label" style="display: block; font-size: 0.6rem;">Net Charge</span>
              <span style="font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; color: #111111;">Cationic (+3/+4)</span>
            </div>
            <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.5rem 0.65rem;">
              <span class="meta-label" style="display: block; font-size: 0.6rem;">Polarity</span>
              <span style="font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; color: #111111;">Amphipathic</span>
            </div>
            <div style="background: var(--bg-canvas); border: 1px solid var(--border-hairline); border-radius: 10px; padding: 0.5rem 0.65rem;">
              <span class="meta-label" style="display: block; font-size: 0.6rem;">Thioether Crosslinks</span>
              <span style="font-family: var(--font-mono); font-size: 0.74rem; font-weight: 600; color: #111111;">1 Lan + 4 MeLan</span>
            </div>
          </div>
        </article>

        <!-- Right Column: 3 Enriched Functional Zone Cards -->
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem;">
          <article class="card s6-zone-card reveal reveal-d2" data-zone="anchor" style="padding: 1.05rem 1.25rem; cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;">
              <span class="stat-tag" style="white-space: nowrap;">Zone 01 · Rings A–C (3–19)</span>
              <span class="opener-pill" style="white-space: nowrap;">Anchor</span>
            </div>
            <h2 class="stat-title" style="margin-bottom: 0.25rem;">Lipid II Cage &amp; Thioether Rigidity</h2>
            <p class="stat-desc" style="font-size: 0.84rem; line-height: 1.46;">
              Covalent Lan/MeLan crosslinks lock Rings A–B into a heat- and protease-resistant pyrophosphate cage, while amphipathic residues embed into the lipid interface.
            </p>
          </article>

          <article class="card s6-zone-card reveal reveal-d3" data-zone="hinge" style="padding: 1.05rem 1.25rem; cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;">
              <span class="stat-tag" style="white-space: nowrap;">Zone 02 · Asn20–Met21–Lys22</span>
              <span class="opener-pill" style="white-space: nowrap;">Pivot</span>
            </div>
            <h2 class="stat-title" style="margin-bottom: 0.25rem;">Flexible Central Hinge</h2>
            <p class="stat-desc" style="font-size: 0.84rem; line-height: 1.46;">
              Three unbridged residues act as an elbow connecting the N-terminal Lipid II anchor to the C-terminal pore module—enabling membrane reorientation.
            </p>
          </article>

          <article class="card s6-zone-card reveal reveal-d4" data-zone="pore" style="padding: 1.05rem 1.25rem; cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;">
              <span class="stat-tag" style="white-space: nowrap;">Zone 03 · Rings D &amp; E (23–28)</span>
              <span class="opener-pill" style="white-space: nowrap;">Tail (+)</span>
            </div>
            <h2 class="stat-title" style="margin-bottom: 0.25rem;">Interlocked Pore-Former</h2>
            <p class="stat-desc" style="font-size: 0.84rem; line-height: 1.46;">
              Positively charged Lys/His side chains drive electrostatic attraction to anionic bacterial membranes, letting interlocked Rings D/E insert and form pores.
            </p>
          </article>
        </div>
      </section>

      <p class="slide-source reveal reveal-d5">
        Sources: Gross &amp; Morell (1971) J. Am. Chem. Soc. (~3,354 Da; Lan/MeLan positions); Hsu et al. (2004) Nat. Struct. Mol. Biol.
      </p>
    </div>
  `,
  onMount: (container) => {
    const canvas = container.querySelector("#s6-canvas-3d");
    const pills = container.querySelectorAll(".s6-zone-pill");
    const zoneCards = container.querySelectorAll(".s6-zone-card");

    if (!canvas || !window.Mini3D) return;

    const scene = window.Mini3D.createScene(canvas, {
      initialRotX: 0.22,
      initialRotY: -0.3,
      scale: 128,
      autoSpeed: 0.0036,
    });

    const objs = [];

    // Exact ordered peptide residue anchor nodes so every ring arch starts/ends seamlessly on its exact residue spheres
    const residues = [
      { id: "Ile1",  pos: [-1.54, 0.14,  0.18], group: "anchor", r: 7.5, tone: "dark" },      // 0: N-terminus
      { id: "Ala3",  pos: [-1.32, 0.08,  0.10], group: "anchor", r: 5.5, tone: "stone" },     // 1: Ring A start
      { id: "Ala7",  pos: [-1.02, 0.01, -0.04], group: "anchor", r: 5.5, tone: "stone" },     // 2: Ring A end
      { id: "Abu8",  pos: [-0.88, -0.01, -0.10], group: "anchor", r: 5.5, tone: "stone" },    // 3: Ring B start
      { id: "Ala11", pos: [-0.62, 0.07, -0.16], group: "anchor", r: 5.5, tone: "stone" },     // 4: Ring B end
      { id: "Abu13", pos: [-0.46, 0.10, -0.06], group: "anchor", r: 5.5, tone: "stone" },     // 5: Ring C start
      { id: "Ala19", pos: [-0.14, 0.03,  0.14], group: "anchor", r: 5.5, tone: "stone" },     // 6: Ring C end
      { id: "Asn20", pos: [ 0.06, -0.12, 0.22], group: "hinge",  r: 5.8, tone: "alabaster" }, // 7: Hinge start
      { id: "Met21", pos: [ 0.22, -0.20, 0.04], group: "hinge",  r: 6.5, tone: "dark" },      // 8: Hinge pivot
      { id: "Lys22", pos: [ 0.38, -0.11, -0.14], group: "hinge", r: 5.8, tone: "alabaster" }, // 9: Hinge end (+)
      { id: "Abu23", pos: [ 0.56, 0.04, -0.12], group: "pore",   r: 5.5, tone: "stone" },     // 10: Ring D start (23)
      { id: "Ala25", pos: [ 0.80, 0.12,  0.04], group: "pore",   r: 5.5, tone: "stone" },     // 11: Ring E start (25, inside D)
      { id: "Ala26", pos: [ 0.98, 0.14,  0.14], group: "pore",   r: 5.5, tone: "stone" },     // 12: Ring D end (26)
      { id: "Ala28", pos: [ 1.24, 0.06,  0.22], group: "pore",   r: 5.5, tone: "stone" },     // 13: Ring E end (28)
      { id: "Lys34", pos: [ 1.52, -0.04, 0.08], group: "pore",   r: 7.5, tone: "dark" },      // 14: C-terminus (+)
    ];

    // 1. Connect consecutive residue nodes with continuous backbone segments
    for (let i = 0; i < residues.length - 1; i += 1) {
      const a = residues[i];
      const b = residues[i + 1];
      objs.push({
        type: "segment",
        a: a.pos,
        b: b.pos,
        width: 3.1,
        color: "#111111",
        group: b.group === "hinge" || a.group === "hinge" ? "hinge" : a.group,
      });
    }

    // 2. Helper building exact rounded organic 3D thioether loops anchored directly onto startNode.pos and endNode.pos
    function addRingArch(startIdx, endIdx, apexOffset, label, group, tone = "dark") {
      const startPt = residues[startIdx].pos;
      const endPt = residues[endIdx].pos;
      const pts = [];
      const steps = 24;
      const spreadX = Math.max(0.06, Math.abs(endPt[0] - startPt[0]) * 0.22);
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const arch = Math.pow(Math.sin(t * Math.PI), 0.7);
        const shoulderX = -Math.sin(t * Math.PI * 2) * spreadX;
        pts.push([
          startPt[0] + (endPt[0] - startPt[0]) * t + shoulderX + apexOffset[0] * arch,
          startPt[1] + (endPt[1] - startPt[1]) * t + apexOffset[1] * arch,
          startPt[2] + (endPt[2] - startPt[2]) * t + apexOffset[2] * arch,
        ]);
      }
      objs.push({
        type: "curve",
        points: pts,
        width: 2.3,
        color: "#57575A",
        group,
      });
      objs.push({
        type: "sphere",
        pos: pts[steps / 2],
        r: 12,
        tone,
        label,
        group,
      });
    }

    // Exact Nisin Ring Topology:
    // Ring A: Ala3–Ala7 (indices 1 -> 2)
    addRingArch(1, 2, [0, -0.42, 0.22], "A", "anchor", "dark");
    // Ring B: Abu8–Ala11 (indices 3 -> 4)
    addRingArch(3, 4, [0, -0.35, -0.22], "B", "anchor", "dark");
    // Ring C: Abu13–Ala19 (indices 5 -> 6)
    addRingArch(5, 6, [0, -0.45, 0.2], "C", "anchor", "dark");

    // Interlocked Rings D & E:
    // Ring D: Abu23–Ala26 (indices 10 -> 12)
    addRingArch(10, 12, [-0.03, -0.42, 0.25], "D", "pore", "dark");
    // Ring E: Ala25–Ala28 (indices 11 -> 13), darkened charcoal sphere for crisp white 'E' contrast
    addRingArch(11, 13, [0.05, -0.44, -0.25], "E", "pore", "charcoal");

    // 3. Draw residue spheres on top of joints so attachments look flush
    residues.forEach((node) => {
      objs.push({
        type: "sphere",
        pos: node.pos,
        r: node.r,
        tone: node.tone,
        group: node.group,
      });
    });

    scene.setObjects(objs);

    function setZone(zone) {
      scene.setFocusGroup(zone);
      pills.forEach((p) => {
        const active = p.dataset.zone === zone;
        p.classList.toggle("is-selected", active);
        p.setAttribute("aria-selected", String(active));
      });
      zoneCards.forEach((c) => {
        const active = zone !== "all" && c.dataset.zone === zone;
        c.style.borderColor = active ? "var(--ink-primary)" : "var(--border-hairline)";
      });
    }

    const listeners = [];
    pills.forEach((p) => {
      const fn = () => setZone(p.dataset.zone);
      p.addEventListener("click", fn);
      listeners.push({ el: p, fn });
    });
    zoneCards.forEach((c) => {
      const fn = () => setZone(c.dataset.zone);
      c.addEventListener("click", fn);
      listeners.push({ el: c, fn });
    });

    return () => {
      listeners.forEach(({ el, fn }) => el.removeEventListener("click", fn));
      scene.destroy();
    };
  },
});
